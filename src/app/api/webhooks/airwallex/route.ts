import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyAirwallexWebhookSignature } from '@/lib/airwallex';

export async function POST(request: Request) {
  const rawBody = await request.text();
  const timestamp = request.headers.get('x-timestamp');
  const signature = request.headers.get('x-signature');

  if (!verifyAirwallexWebhookSignature(rawBody, timestamp, signature)) {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 });
  }

  let event: {
    name?: string;
    data?: { object?: { id?: string } };
  };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const intentId = event.data?.object?.id;
  if (!intentId) {
    return NextResponse.json({ received: true });
  }

  if (event.name === 'payment_intent.succeeded') {
    await prisma.order.updateMany({
      where: { airwallexIntentId: intentId },
      data: { status: 'PAID' }
    });
  } else if (event.name === 'payment_intent.cancelled') {
    await prisma.order.updateMany({
      where: { airwallexIntentId: intentId },
      data: { status: 'CANCELLED' }
    });
  }

  return NextResponse.json({ received: true });
}
