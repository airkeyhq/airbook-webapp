import { and, eq, inArray } from 'drizzle-orm';
import { db } from '@/db';
import { appointments, clients, services, staff } from '@/db/schema';
import { createWorkspaceNotification, sendBookingNotifications } from '@/lib/notifications';

export async function notifyConfirmedBookings(
  workspaceId: string,
  appointmentIds: string[],
  contact?: { email?: string; phone?: string },
) {
  if (!appointmentIds.length) return;

  const bookings = await db.select({
    id: appointments.id,
    clientId: appointments.clientId,
    dateStr: appointments.dateStr,
    startTime: appointments.startTime,
    priceCents: appointments.priceCents,
    clientName: clients.name,
    clientEmail: clients.email,
    clientPhone: clients.phone,
    serviceName: services.name,
    staffName: staff.name,
    staffUserId: staff.userId,
  }).from(appointments)
    .innerJoin(clients, eq(clients.id, appointments.clientId))
    .leftJoin(services, eq(services.id, appointments.serviceId))
    .leftJoin(staff, eq(staff.id, appointments.staffId))
    .where(and(eq(appointments.workspaceId, workspaceId), inArray(appointments.id, appointmentIds)));

  await Promise.all(bookings.map(async (booking) => {
    const serviceName = booking.serviceName || 'Appointment';
    const email = contact ? contact.email : booking.clientEmail ?? undefined;
    const phone = contact ? contact.phone : booking.clientPhone ?? undefined;
    await Promise.all([
      sendBookingNotifications({
        workspaceId,
        subscriberId: email || phone || `sub_${booking.clientId}`,
        clientName: booking.clientName,
        clientEmail: email,
        clientPhone: phone,
        serviceName,
        staffName: booking.staffName || 'Specialist',
        dateStr: booking.dateStr,
        startTime: booking.startTime,
        price: booking.priceCents / 100,
      }),
      booking.staffUserId ? createWorkspaceNotification({
        workspaceId,
        type: 'booking',
        title: `New appointment: ${serviceName}`,
        message: `${booking.clientName} is booked with you on ${booking.dateStr} at ${booking.startTime}.`,
        metadata: { recipientUserId: booking.staffUserId, appointmentId: booking.id },
      }) : Promise.resolve(),
    ]);
  }));
}
