import { after, NextResponse } from 'next/server';
import { db } from '@/db';
import { appointments, clients, services, staff, workspaces } from '@/db/schema';
import { eq, and, or, sql } from 'drizzle-orm';
import { getActiveWorkspaceId } from '@/lib/workspace';
import { notifyConfirmedBookings } from '@/lib/booking-notifications';
import { Pool } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import { randomUUID } from 'crypto';

function addMinutesToTime(hhmm: string, minutes: number): string {
  const [h, m] = hhmm.split(':').map(Number);
  const total = h * 60 + m + minutes;
  const eh = Math.floor(total / 60) % 24;
  const em = total % 60;
  return `${eh.toString().padStart(2, '0')}:${em.toString().padStart(2, '0')}`;
}

interface GuestInput {
  guestName?: string;
  staffId: string;
  serviceId: string;
  durationMinutes?: number;
  priceCents?: number;
  price?: number;
  startTime?: string;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // Anti-bot honeypot check: If hidden trap is filled by automated scrapers/bots, reject immediately
    if (body._airbook_hp_check || body.website_url_hp) {
      console.warn('[Security] Bot booking attempt blocked via honeypot trap.');
      return NextResponse.json({ error: 'Automated submission rejected.' }, { status: 403 });
    }

    const {
      workspaceId: providedWorkspaceId,
      clientId,
      clientName,
      clientEmail,
      clientPhone,
      dateStr,
      startTime,
      notes,
    } = body;

    // Accept either a multi-guest `guests[]` array (party booking) or single-guest shape
    const rawGuests: GuestInput[] = Array.isArray(body.guests) && body.guests.length > 0
      ? body.guests
      : [
          {
            guestName: clientName,
            staffId: body.staffId,
            serviceId: body.serviceId,
            durationMinutes: body.durationMinutes,
            priceCents: body.priceCents,
            price: body.price,
            startTime: body.startTime,
          },
        ];

    if (!clientName || !dateStr || !startTime || rawGuests.length === 0) {
      return NextResponse.json({ error: 'Missing required booking fields.' }, { status: 400 });
    }

    const workspaceId = await getActiveWorkspaceId(providedWorkspaceId);
    const isStorefront = body.source === 'storefront';
    const [workspace] = await db.select({
      depositPercent: workspaces.depositRequiredPercent,
      stripeAccountId: workspaces.stripeAccountId,
    })
      .from(workspaces).where(eq(workspaces.id, workspaceId)).limit(1);
    if (!workspace) return NextResponse.json({ error: 'Workspace not found.' }, { status: 404 });
    const isParty = rawGuests.length > 1;
    const groupId = isParty ? randomUUID() : null;

    // Ensure valid DB services and staff exist for this workspace
    let dbServices = await db.select().from(services).where(eq(services.workspaceId, workspaceId));
    let dbStaff = await db.select().from(staff).where(eq(staff.workspaceId, workspaceId));

    if (dbServices.length === 0) {
      const [newSrv] = await db
        .insert(services)
        .values({
          workspaceId,
          name: 'Haircut & Precision Styling',
          category: 'Hair & Styling',
          durationMinutes: 45,
          priceCents: 7500,
          colorTag: '#FF4D8D',
          depositCents: 1500,
          isActive: true,
        })
        .returning();
      dbServices = [newSrv];
    }

    if (dbStaff.length === 0) {
      const [newStf] = await db
        .insert(staff)
        .values({
          workspaceId,
          name: 'Eduardo Moreno',
          role: 'Master Stylist & Owner',
          commissionPercent: 70,
          isActive: true,
        })
        .returning();
      dbStaff = [newStf];
    }

    const defaultStaffId = dbStaff[0].id;
    const defaultServiceId = dbServices[0].id;

    const guests = rawGuests.map((g) => {
      const guestStart = g.startTime || startTime;

      // Validate that staffId and serviceId exist in DB, else use valid workspace default
      const matchedStaff = dbStaff.find((s) => s.id === g.staffId);
      const validStaffId = matchedStaff ? matchedStaff.id : defaultStaffId;

      const matchedService = dbServices.find((s) => s.id === g.serviceId);
      const validServiceId = matchedService ? matchedService.id : defaultServiceId;
      const service = matchedService || dbServices[0];
      const duration = isStorefront ? service.durationMinutes : g.durationMinutes || 45;
      const priceCents = isStorefront ? service.priceCents : g.priceCents ?? (g.price !== undefined ? Math.round(Number(g.price) * 100) : 7500);

      return {
        guestName: g.guestName?.trim() || clientName,
        staffId: validStaffId,
        serviceId: validServiceId,
        durationMinutes: duration,
        priceCents,
        startTime: guestStart,
        endTime: addMinutesToTime(guestStart, duration),
      };
    });

    const depositCents = isStorefront
      ? Math.round(guests.reduce((total, guest) => total + guest.priceCents, 0) * workspace.depositPercent / 100)
      : 0;
    if (depositCents > 0 && (!workspace.stripeAccountId || workspace.stripeAccountId.startsWith('acct_simulated') ||
      !process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('mock') ||
      !process.env.STRIPE_WEBHOOK_SECRET || process.env.STRIPE_WEBHOOK_SECRET.includes('mock'))) {
      return NextResponse.json({ error: 'Online deposits are unavailable. Please contact the studio to book.' }, { status: 503 });
    }
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    const result = await drizzle(pool).transaction(async (tx) => {
      await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${workspaceId}))`);
      for (const guest of guests) {
        const existingBooking = await tx
          .select()
          .from(appointments)
          .where(
            and(
              eq(appointments.staffId, guest.staffId),
              eq(appointments.dateStr, dateStr),
              eq(appointments.startTime, guest.startTime),
              or(eq(appointments.status, 'confirmed'), and(
                eq(appointments.status, 'pending'), eq(appointments.paymentStatus, 'awaiting_deposit'),
              ))
            )
          );

        if (existingBooking.length > 0) {
          throw new Error('SLOT_ALREADY_BOOKED');
        }
      }

      const createdAppointments = [];
      for (const guest of guests) {
        let activeClientId: string | null = null;

        // Check if explicit clientId was passed from client suggestions
        if (clientId && !isStorefront) {
          const [matchedClient] = await tx
            .select()
            .from(clients)
            .where(and(eq(clients.id, clientId), eq(clients.workspaceId, workspaceId)));

          if (matchedClient) {
            activeClientId = matchedClient.id;
            await tx
              .update(clients)
              .set({
                totalVisits: (matchedClient.totalVisits || 0) + 1,
                totalSpentCents: (matchedClient.totalSpentCents || 0) + (guest.priceCents || 0),
              })
              .where(eq(clients.id, matchedClient.id));
          }
        }

        // If not matched by explicit ID, check by matching name in this workspace
        if (!activeClientId) {
          const [matchedByName] = await tx
            .select()
            .from(clients)
            .where(
              and(
                eq(clients.workspaceId, workspaceId),
                eq(clients.name, guest.guestName),
                isStorefront && clientEmail ? eq(clients.email, clientEmail) : undefined
              )
            );

          if (matchedByName) {
            activeClientId = matchedByName.id;
            await tx
              .update(clients)
              .set({
                totalVisits: (matchedByName.totalVisits || 0) + 1,
                totalSpentCents: (matchedByName.totalSpentCents || 0) + (guest.priceCents || 0),
                email: matchedByName.email || clientEmail || null,
                phone: matchedByName.phone || clientPhone || null,
              })
              .where(eq(clients.id, matchedByName.id));
          }
        }

        // Only insert new client profile if no existing record matched
        if (!activeClientId) {
          const [newClient] = await tx
            .insert(clients)
            .values({
              workspaceId,
              name: guest.guestName,
              email: clientEmail || null,
              phone: clientPhone || null,
              totalVisits: 1,
              totalSpentCents: guest.priceCents || 0,
            })
            .returning();
          activeClientId = newClient.id;
        }

        const [newAppointment] = await tx
          .insert(appointments)
          .values({
            workspaceId,
            clientId: activeClientId,
            staffId: guest.staffId,
            serviceId: guest.serviceId,
            groupId,
            dateStr,
            startTime: guest.startTime,
            endTime: guest.endTime,
            durationMinutes: guest.durationMinutes,
            priceCents: guest.priceCents,
            status: depositCents > 0 ? 'pending' : 'confirmed',
            paymentStatus: depositCents > 0 ? 'awaiting_deposit' : 'pending',
            notes: notes || null,
          })
          .returning();

        createdAppointments.push({ ...newAppointment, guestName: guest.guestName });
      }

      return createdAppointments;
    }).finally(() => pool.end());

    if (depositCents === 0) {
      after(() => notifyConfirmedBookings(workspaceId, result.map((booking) => booking.id), {
        email: clientEmail,
        phone: clientPhone,
      }).catch((error) => console.warn('Booking notification error:', error)));
    }

    return NextResponse.json({
      success: true,
      booking: result[0],
      bookings: result,
      groupId,
      depositCents,
    });
  } catch (err: any) {
    if (err?.message === 'SLOT_ALREADY_BOOKED') {
      return NextResponse.json(
        { error: 'One of the selected time slots was just booked by another client. Please choose another time.' },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: err?.message || 'Failed to process booking.' }, { status: 500 });
  }
}
