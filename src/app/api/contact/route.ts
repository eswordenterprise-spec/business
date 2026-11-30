import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { contactInquirySchema } from '@/lib/validation';
import { checkRateLimit } from '@/lib/rate-limit';
import { isSmtpConfigured, sendInquiryEmail } from '@/lib/email';

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const rate = checkRateLimit(`contact:${ip}`, 5, 10 * 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  const parsed = contactInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.' },
      { status: 400 }
    );
  }

  if (parsed.data.websiteHoneypot) {
    return NextResponse.json({ error: 'Spam check failed.' }, { status: 400 });
  }

  if (!isSmtpConfigured()) {
    return NextResponse.json(
      {
        error:
          'Email delivery is not configured yet on the server. Please email support@swordenterprise.com directly.'
      },
      { status: 503 }
    );
  }

  try {
    const inquiry = await prisma.customerInquiry.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        subject: parsed.data.subject,
        message: parsed.data.message,
        privacyConsent: parsed.data.privacyConsent,
        emailDelivered: false,
        ipAddress: ip
      }
    });

    await sendInquiryEmail({
      inquiryId: inquiry.id,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone || undefined,
      subject: parsed.data.subject,
      message: parsed.data.message
    });

    await prisma.customerInquiry.update({
      where: { id: inquiry.id },
      data: { emailDelivered: true }
    });

    return NextResponse.json(
      { ok: true, inquiryId: inquiry.id, message: 'Your inquiry has been sent successfully.' },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          'Unable to deliver your inquiry right now. Please contact support@swordenterprise.com directly.'
      },
      { status: 500 }
    );
  }
}
