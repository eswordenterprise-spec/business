import nodemailer from 'nodemailer';

export interface InquiryEmailPayload {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  inquiryId: string;
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
}

export async function sendInquiryEmail(payload: InquiryEmailPayload): Promise<void> {
  if (!isSmtpConfigured()) {
    throw new Error('SMTP email delivery is not configured in environment variables.');
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const from = process.env.EMAIL_FROM || 'SWORD ENTERPRISE LLC <info@swordenterprise.com>';
  const to = process.env.INQUIRY_RECIPIENT_EMAIL || 'support@swordenterprise.com';

  await transporter.sendMail({
    from,
    to,
    replyTo: payload.email,
    subject: `[Website Inquiry #${payload.inquiryId}] ${payload.subject}`,
    text: [
      `Inquiry ID: ${payload.inquiryId}`,
      `From: ${payload.fullName} <${payload.email}>`,
      `Phone: ${payload.phone || 'Not provided'}`,
      `Subject: ${payload.subject}`,
      '',
      'Message:',
      payload.message
    ].join('\n')
  });
}
