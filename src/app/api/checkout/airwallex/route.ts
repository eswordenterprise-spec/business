import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { DEFAULT_BUSINESS_CONFIG } from '@/config/business';
import { createAirwallexPaymentIntent, isAirwallexConfigured } from '@/lib/airwallex';

const checkoutSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.string().trim().email(),
  shippingAddress: z.object({
    line1: z.string().trim().min(3),
    line2: z.string().trim().optional(),
    city: z.string().trim().min(2),
    state: z.string().trim().min(2),
    postalCode: z.string().trim().min(3),
    country: z.string().trim().default('US')
  }),
  billingAddress: z.object({
    line1: z.string().trim().min(3),
    city: z.string().trim().min(2),
    state: z.string().trim().min(2),
    postalCode: z.string().trim().min(3),
    country: z.string().trim().default('US')
  }),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().min(1).max(20)
      })
    )
    .min(1)
});

export async function POST(request: Request) {
  if (!DEFAULT_BUSINESS_CONFIG.directCheckoutEnabled) {
    return NextResponse.json(
      {
        error:
          'Direct website checkout is currently disabled. Please complete purchases through our official eBay store.'
      },
      { status: 403 }
    );
  }

  if (!isAirwallexConfigured()) {
    return NextResponse.json(
      { error: 'Payment gateway credentials are not configured.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid checkout payload.' }, { status: 400 });
  }

  const productIds = parsed.data.items.map((i) => i.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, status: 'PUBLISHED' }
  });

  if (products.length !== parsed.data.items.length) {
    return NextResponse.json({ error: 'One or more products are unavailable.' }, { status: 400 });
  }

  const productMap = new Map(products.map((p) => [p.id, p]));
  let subtotalCents = 0;
  const orderItems = parsed.data.items.map((item) => {
    const prod = productMap.get(item.productId)!;
    subtotalCents += prod.priceCents * item.quantity;
    return {
      productId: prod.id,
      title: prod.name,
      unitCents: prod.priceCents,
      quantity: item.quantity
    };
  });

  const shippingCents = 0;
  const totalCents = subtotalCents + shippingCents;
  const orderNumber = `SWD-${crypto.randomInt(100000, 999999)}`;

  const intent = await createAirwallexPaymentIntent({
    amountUsd: totalCents / 100,
    merchantOrderId: orderNumber,
    returnUrl: `${DEFAULT_BUSINESS_CONFIG.siteUrl}/cart?order=${orderNumber}`,
    customerEmail: parsed.data.customerEmail
  });

  const order = await prisma.order.create({
    data: {
      orderNumber,
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail,
      shippingAddress: parsed.data.shippingAddress,
      billingAddress: parsed.data.billingAddress,
      currency: 'USD',
      subtotalCents,
      shippingCents,
      totalCents,
      status: 'PENDING_PAYMENT',
      paymentProvider: 'airwallex',
      airwallexIntentId: intent.id,
      airwallexClientSecret: intent.client_secret,
      items: { create: orderItems }
    }
  });

  return NextResponse.json({
    orderNumber: order.orderNumber,
    intentId: intent.id,
    clientSecret: intent.client_secret,
    amountUsd: totalCents / 100
  });
}
