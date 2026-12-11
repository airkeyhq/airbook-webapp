import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { db } from '@/db';
import { appointments, clients, workspaces } from '@/db/schema';
import { and, eq } from 'drizzle-orm';

// POST /api/stripe/connect/deposit-checkout - Create checkout session for upfront booking deposit
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      workspaceId,
      appointmentId,
      serviceName,
    } = body;

    if (![workspaceId, appointmentId].every((value) =>
      typeof value === 'string' && /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(value))) {
      return NextResponse.json({ error: 'Valid booking required.' }, { status: 400 });
    }

    const host = req.headers.get('host') || 'localhost:3000';
    const protocol = req.headers.get('x-forwarded-proto') || 'http';
    const origin = `${protocol}://${host}`;

    const [ws] = await db.select().from(workspaces).where(eq(workspaces.id, workspaceId)).limit(1);

    if (!ws) {
      return NextResponse.json({ error: 'Workspace not found.' }, { status: 404 });
    }

    const [booking] = await db.select({
      groupId: appointments.groupId,
      priceCents: appointments.priceCents,
      dateStr: appointments.dateStr,
      startTime: appointments.startTime,
      email: clients.email,
      phone: clients.phone,
    }).from(appointments).innerJoin(clients, eq(appointments.clientId, clients.id)).where(and(
      eq(appointments.id, appointmentId),
      eq(appointments.workspaceId, ws.id),
      eq(appointments.status, 'pending'),
      eq(appointments.paymentStatus, 'awaiting_deposit'),
    )).limit(1);
    if (!booking) return NextResponse.json({ error: 'No pending booking found.' }, { status: 404 });

    const groupId = booking.groupId;
    const party = groupId ? await db.select({ priceCents: appointments.priceCents }).from(appointments).where(and(
      eq(appointments.workspaceId, ws.id), eq(appointments.groupId, groupId),
      eq(appointments.status, 'pending'), eq(appointments.paymentStatus, 'awaiting_deposit'),
    )) : [booking];
    const depositCents = Math.round(party.reduce((sum, item) => sum + item.priceCents, 0) * ws.depositRequiredPercent / 100);
    if (depositCents <= 0) return NextResponse.json({ error: 'Booking deposit is unavailable.' }, { status: 409 });
    const bookingSlug = ws.slug;
    const bookingRef = groupId || appointmentId;
    const metadata = {
      purpose: 'storefront_deposit',
      workspaceId: ws.id,
      appointmentId,
      groupId: groupId || '',
      depositCents: String(depositCents),
      clientPhone: booking.phone || '',
    };

    // Real Stripe Environment with Connected Express Account
    if (process.env.STRIPE_SECRET_KEY && !process.env.STRIPE_SECRET_KEY.includes('mock') &&
      process.env.STRIPE_WEBHOOK_SECRET && !process.env.STRIPE_WEBHOOK_SECRET.includes('mock') &&
      ws.stripeAccountId && !ws.stripeAccountId.startsWith('acct_simulated')) {
      const platformFee = Math.round(depositCents * 0.03); // 3% Platform booking fee

      const sessionParams: any = {
        mode: 'payment',
        payment_method_types: ['card'],
        customer_email: booking.email || undefined,
        line_items: [
          {
            price_data: {
              currency: (ws.currency || 'USD').toLowerCase(),
              product_data: {
                name: `${serviceName || 'Salon Service'} · Deposit`,
                description: `Appointment at ${ws.name} on ${booking.dateStr} at ${booking.startTime}`,
              },
              unit_amount: depositCents,
            },
            quantity: 1,
          },
        ],
        payment_intent_data: {
          application_fee_amount: platformFee,
          transfer_data: {
            destination: ws.stripeAccountId,
          },
          metadata,
        },
        metadata,
        success_url: `${origin}/book/${bookingSlug}?booking=success&ref=${bookingRef}&paid=true`,
        cancel_url: `${origin}/book/${bookingSlug}?booking=cancelled`,
      };

      const checkoutSession = await stripe.checkout.sessions.create(sessionParams, {
        idempotencyKey: `storefront-deposit-${ws.id}-${bookingRef}`,
      });
      return NextResponse.json({ url: checkoutSession.url, success: true });
    }

    return NextResponse.json({ error: 'Deposit checkout is unavailable.' }, { status: 503 });
  } catch (error: any) {
    console.error('Error creating deposit checkout session:', error);
    return NextResponse.json({ error: error.message || 'Deposit checkout failed.' }, { status: 500 });
  }
}
