import { checkRateLimit, rateLimitExceededResponse } from '@/lib/rate-limit';

function readField(value: unknown, maxLength: number) {
  if (typeof value !== 'string') return null;
  const field = value.trim();
  return field.length <= maxLength && !/[\r\n]/.test(field) ? field : null;
}

export async function POST(request: Request) {
  const rateLimit = checkRateLimit(request, { limit: 5, windowSeconds: 600, prefix: 'contact' });
  if (!rateLimit.allowed) return rateLimitExceededResponse(rateLimit);

  const payload = await request.json().catch(() => null);
  const firstName = readField(payload?.firstName, 100);
  const lastName = readField(payload?.lastName, 100);
  const email = readField(payload?.email, 254);
  const company = readField(payload?.company ?? '', 200);
  if (!firstName || !lastName || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || company === null) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const { LARK_OUTREACH_APP_ID, LARK_OUTREACH_APP_SECRET, LARK_OUTREACH_CHAT_ID } = process.env;
  if (!LARK_OUTREACH_APP_ID || !LARK_OUTREACH_APP_SECRET || !LARK_OUTREACH_CHAT_ID) {
    return Response.json({ ok: false }, { status: 503 });
  }

  try {
    const auth = await fetch('https://open.larksuite.com/open-apis/auth/v3/tenant_access_token/internal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ app_id: LARK_OUTREACH_APP_ID, app_secret: LARK_OUTREACH_APP_SECRET }),
      signal: AbortSignal.timeout(5000),
    });
    const token = await auth.json();
    if (!auth.ok || token.code !== 0 || typeof token.tenant_access_token !== 'string') {
      return Response.json({ ok: false }, { status: 502 });
    }

    const subject = payload?.interest === 'medspa' ? 'New AirBook Medspa early-access request' : 'New AirBook contact form submission';
    const text = [subject, `Name: ${firstName} ${lastName}`, `Email: ${email}`];
    if (company) text.push(`Company: ${company}`);
    const delivery = await fetch('https://open.larksuite.com/open-apis/im/v1/messages?receive_id_type=chat_id', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token.tenant_access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        receive_id: LARK_OUTREACH_CHAT_ID,
        msg_type: 'text',
        content: JSON.stringify({ text: text.join('\n') }),
      }),
      signal: AbortSignal.timeout(5000),
    });
    const result = await delivery.json();
    if (!delivery.ok || result.code !== 0 || !result.data?.message_id) {
      return Response.json({ ok: false }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }
}
