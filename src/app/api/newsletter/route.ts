import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { newsletterSchema } from '@/lib/validation';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const rate = checkRateLimit(`newsletter:${ip}`, 8, 10 * 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: 'Too many attempts. Please try again later.' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid email or consent.' },
      { status: 400 }
    );
  }

  try {
    await prisma.newsletterSubscriber.upsert({
      where: { email: parsed.data.email.toLowerCase() },
      update: { isActive: true, privacyConsent: true },
      create: {
        email: parsed.data.email.toLowerCase(),
        privacyConsent: true,
        isActive: true
      }
    });

    return NextResponse.json({ ok: true, message: 'Subscribed successfully.' }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Subscription service is currently unavailable.' },
      { status: 503 }
    );
  }
}
