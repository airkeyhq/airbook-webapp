import { after, NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { db } from '@/db';
import { appointments, workspaces } from '@/db/schema';
import { isPaidPlanTier } from '@/lib/plans';
import { and, eq } from 'drizzle-orm';
import { notifyConfirmedBookings } from '@/lib/booking-notifications';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature');

  let event;
  let signatureVerified = false;

  try {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (webhookSecret && signature && !webhookSecret.includes('mock')) {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
      signatureVerified = true;
    } else if (process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        { error: 'Missing or invalid Stripe webhook signature.' },
        { status: 400 }
      );
    } else {
      // Mock event parsing for local offline dev testing
      event = JSON.parse(body);
    }
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  // Handle Event Types
  try {
    switch (event.type) {
      case 'checkout.session.expired':
      case 'checkout.session.completed': {
        const session = event.data.object;
        const appointmentId = session.metadata?.appointmentId;
        const depositAmount = session.amount_total;

        if (session.metadata?.purpose === 'storefront_deposit') {
          if (!signatureVerified || session.mode !== 'payment' || !appointmentId || !session.metadata.workspaceId) {
            return NextResponse.json({ error: 'Invalid booking deposit event.' }, { status: 400 });
          }
          const workspaceId = session.metadata.workspaceId;
          const groupId = session.metadata.groupId;
          const pendingDeposit = and(
            eq(appointments.workspaceId, workspaceId),
            groupId ? eq(appointments.groupId, groupId) : eq(appointments.id, appointmentId),
            eq(appointments.status, 'pending'),
            eq(appointments.paymentStatus, 'awaiting_deposit'),
          );
          if (event.type === 'checkout.session.expired') {
            await db.update(appointments).set({ status: 'cancelled' }).where(pendingDeposit);
            break;
          }
          if (session.payment_status !== 'paid' || !depositAmount ||
              depositAmount !== Number(session.metadata.depositCents)) break;

          const pending = await db.select({ id: appointments.id, price: appointments.priceCents })
            .from(appointments).where(pendingDeposit).orderBy(appointments.id);
          const [first, ...remaining] = pending;
          if (!first) break;
          const total = pending.reduce((sum, item) => sum + item.price, 0);
          let runningPrice = 0;
          let allocated = 0;
          const settle = (item: typeof first) => {
            runningPrice += item.price;
            const cumulative = Math.round(depositAmount * runningPrice / total);
            const amount = cumulative - allocated;
            allocated = cumulative;
            return db.update(appointments)
              .set({ status: 'confirmed', paymentStatus: 'paid', depositPaidCents: amount })
              .where(and(pendingDeposit, eq(appointments.id, item.id)))
              .returning({ id: appointments.id });
          };
          const settled = await db.batch([settle(first), ...remaining.map(settle)]);
          const settledIds = settled.flat().map((booking) => booking.id);
          if (settledIds.length) {
            after(() => notifyConfirmedBookings(workspaceId, settledIds, {
              email: session.customer_details?.email || session.customer_email || undefined,
              phone: session.metadata?.clientPhone || undefined,
            }).catch((error) => console.warn('Paid booking notification error:', error)));
          }
          break;
        }

        if (event.type === 'checkout.session.expired') break;

        if (appointmentId) {
          await db.update(appointments)
            .set({
              status: 'confirmed',
              paymentStatus: 'paid',
              depositPaidCents: depositAmount || undefined,
            })
            .where(eq(appointments.id, appointmentId));
        }

        const workspaceId = session.metadata?.workspaceId;
        const plan = session.metadata?.plan;
        if (session.mode === 'subscription' && workspaceId && isPaidPlanTier(plan)) {
          if (!signatureVerified || typeof session.subscription !== 'string' || typeof session.customer !== 'string') {
            return NextResponse.json({ error: 'Invalid subscription checkout event.' }, { status: 400 });
          }
          const subscription = await stripe.subscriptions.retrieve(session.subscription);
          const entitled = subscription.status === 'active' || subscription.status === 'trialing';
          await db.update(workspaces)
            .set({
              plan: entitled ? plan : 'free',
              subscriptionStatus: subscription.status,
              stripeCustomerId: session.customer,
              stripeSubscriptionId: subscription.id,
            })
            .where(eq(workspaces.id, workspaceId));
        }
        break;
      }

      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object;
        if (paymentIntent.metadata?.purpose === 'storefront_deposit') break;
        const appointmentId = paymentIntent.metadata?.appointmentId;
        if (appointmentId) {
          await db.update(appointments)
            .set({ status: 'completed', paymentStatus: 'paid' })
            .where(eq(appointments.id, appointmentId));
        }
        break;
      }

      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        if (!signatureVerified) {
          return NextResponse.json({ error: 'Invalid subscription event.' }, { status: 400 });
        }
        const subscription = event.data.object;
        const isActive = subscription.status === 'active' || subscription.status === 'trialing';
        await db.update(workspaces)
          .set({
            subscriptionStatus: subscription.status,
            plan: isActive ? undefined : 'free',
          })
          .where(eq(workspaces.stripeSubscriptionId, subscription.id));
        break;
      }

      case 'account.updated': {
        const account = event.data.object;
        await db.update(workspaces)
          .set({
            stripeChargesEnabled: Boolean(account.charges_enabled),
            stripePayoutsEnabled: Boolean(account.payouts_enabled),
            stripeDetailsSubmitted: Boolean(account.details_submitted),
          })
          .where(eq(workspaces.stripeAccountId, account.id));
        break;
      }

      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error('Error processing webhook event:', err);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
