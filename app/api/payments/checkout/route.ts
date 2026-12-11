import { NextResponse } from 'next/server';
import { stripe, isStripeConfigured } from '@/lib/stripe';
import { sendBookingNotifications } from '@/lib/notifications';
import { getActiveWorkspaceId } from '@/lib/workspace';
import { AIRBOOK_PLAN_DEFINITIONS, getPlanPricing, isPaidPlanTier, PAID_PLAN_TRIAL_DAYS, SUPPORTED_CURRENCIES, type CurrencyCode } from '@/lib/plans';
import { requireAuthSession } from '@/lib/auth-guard';
import { db } from '@/db';
import { members, workspaces } from '@/db/schema';
import { and, eq } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      type, plan, billingCycle, currency = 'USD', workspaceId, fromOnboarding,
      clientName, clientEmail, serviceName, staffName, dateStr, startTime,
      amountCents, appointmentId,
    } = body;

    if (type !== 'subscription' && !isStripeConfigured) {
      return NextResponse.json(
        { error: 'Stripe is not configured yet. Add STRIPE_SECRET_KEY to enable checkout.' },
        { status: 503 }
      );
    }

    const host = req.headers.get('host') || 'localhost:3000';
    const protocol = req.headers.get('x-forwarded-proto') || 'http';
    const origin = `${protocol}://${host}`;
    if (type === 'subscription') {
      const authCheck = await requireAuthSession();
      if (!authCheck.authenticated) return authCheck.response;
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
      if (!isStripeConfigured || !webhookSecret || webhookSecret.includes('mock')) {
        return NextResponse.json({ error: 'Subscription checkout is not configured.' }, { status: 503 });
      }
      if (!isPaidPlanTier(plan) || (billingCycle !== 'monthly' && billingCycle !== 'yearly') ||
        typeof workspaceId !== 'string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(workspaceId) ||
        typeof currency !== 'string' || !Object.prototype.hasOwnProperty.call(SUPPORTED_CURRENCIES, currency.toUpperCase())) {
        return NextResponse.json({ error: 'Invalid subscription selection.' }, { status: 400 });
      }

      const [workspace] = await db.select().from(workspaces).where(eq(workspaces.id, workspaceId)).limit(1);
      const [owner] = workspace?.organizationId ? await db.select({ id: members.id }).from(members)
        .where(and(eq(members.organizationId, workspace.organizationId), eq(members.userId, authCheck.user.id), eq(members.role, 'owner')))
        .limit(1) : [];
      const isOwner = workspace?.organizationId
        ? Boolean(owner)
        : workspace?.email?.trim().toLowerCase() === authCheck.user.email.trim().toLowerCase();
      if (!workspace || !isOwner) {
        return NextResponse.json({ error: 'Only the workspace owner can start billing.' }, { status: 403 });
      }
      if (workspace.stripeSubscriptionId && workspace.subscriptionStatus !== 'canceled' && workspace.subscriptionStatus !== 'incomplete_expired') {
        return NextResponse.json({ error: 'Manage your existing subscription from the billing portal.' }, { status: 409 });
      }

      const cycle = billingCycle;
      const selectedCurrency = currency.toUpperCase() as CurrencyCode;
      const pricing = getPlanPricing(plan, selectedCurrency);
      const amount = cycle === 'monthly' ? pricing.monthly : pricing.yearly * 12;
      const unitAmount = Math.round(amount * 100);
      const stripeCurrency = selectedCurrency.toLowerCase();
      const trialEligible = !workspace.stripeSubscriptionId && !workspace.stripeCustomerId;
      if (fromOnboarding === true && !trialEligible) {
        return NextResponse.json({ error: 'This workspace is no longer eligible for an introductory trial.' }, { status: 409 });
      }
      const returnPath = new URLSearchParams({ plan, cycle, workspaceId });

      const checkoutSession = await stripe.checkout.sessions.create({
        mode: 'subscription',
        payment_method_collection: 'always',
        payment_method_types: ['card'],
        ...(workspace.stripeCustomerId ? { customer: workspace.stripeCustomerId } : { customer_email: authCheck.user.email }),
        line_items: [
          {
            price_data: {
              currency: stripeCurrency,
              product_data: { name: `AirBook ${AIRBOOK_PLAN_DEFINITIONS[plan].name} (${cycle})` },
              unit_amount: unitAmount,
              recurring: { interval: cycle === 'monthly' ? 'month' : 'year' },
            },
            quantity: 1,
          },
        ],
        ...(trialEligible ? { subscription_data: { trial_period_days: PAID_PLAN_TRIAL_DAYS } } : {}),
        success_url: `${origin}/dashboard?tab=settings&subscription=success`,
        cancel_url: fromOnboarding === true
          ? `${origin}/onboarding?${returnPath}`
          : `${origin}/dashboard?tab=settings&subscription=cancelled`,
        metadata: {
          workspaceId,
          plan,
          billingCycle: cycle,
          currency: selectedCurrency,
        },
      }, { idempotencyKey: `subscription-${workspaceId}-${plan}-${cycle}-${selectedCurrency}-${fromOnboarding === true ? 'onboarding' : 'settings'}-${workspace.stripeSubscriptionId ?? 'first'}` });

      return NextResponse.json({ url: checkoutSession.url, success: true });
    }

    // Upfront booking deposit payment
    const activeWorkspaceId = await getActiveWorkspaceId(workspaceId);
    if (clientEmail) {
      await sendBookingNotifications({
        subscriberId: `sub-${Date.now()}`,
        clientName: clientName || 'Client',
        clientEmail,
        serviceName: serviceName || 'Booking',
        staffName: staffName || 'Specialist',
        dateStr: dateStr || 'Today',
        startTime: startTime || '14:00',
        price: (amountCents || 2000) / 100,
      });
    }

    const depositSession = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: { name: `Deposit — ${serviceName || 'Appointment'}` },
            unit_amount: amountCents || 2000,
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/dashboard?tab=calendar&deposit=success`,
      cancel_url: `${origin}/dashboard?tab=calendar&deposit=cancelled`,
      metadata: { workspaceId: activeWorkspaceId, appointmentId: appointmentId || '' },
    });

    return NextResponse.json({ url: depositSession.url, success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Payment initiation failed' }, { status: 500 });
  }
}
