import crypto from 'node:crypto';

export type AirwallexEnv = 'sandbox' | 'production';

function getAirwallexBaseUrl(): string {
  const env: AirwallexEnv =
    process.env.AIRWALLEX_ENV === 'production' ? 'production' : 'sandbox';
  return env === 'production'
    ? 'https://api.airwallex.com'
    : 'https://api-demo.airwallex.com';
}

export function isAirwallexConfigured(): boolean {
  return Boolean(process.env.AIRWALLEX_CLIENT_ID && process.env.AIRWALLEX_API_KEY);
}

export async function getAirwallexAccessToken(): Promise<string> {
  const clientId = process.env.AIRWALLEX_CLIENT_ID;
  const apiKey = process.env.AIRWALLEX_API_KEY;
  if (!clientId || !apiKey) {
    throw new Error('Airwallex API credentials are missing.');
  }

  const res = await fetch(`${getAirwallexBaseUrl()}/api/v1/authentication/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-client-id': clientId,
      'x-api-key': apiKey
    }
  });

  if (!res.ok) {
    throw new Error(`Airwallex authentication failed (${res.status}).`);
  }

  const data = (await res.json()) as { token?: string };
  if (!data.token) {
    throw new Error('Airwallex response missing access token.');
  }
  return data.token;
}

export interface CreatePaymentIntentInput {
  amountUsd: number;
  merchantOrderId: string;
  returnUrl: string;
  customerEmail: string;
}

export async function createAirwallexPaymentIntent(input: CreatePaymentIntentInput) {
  const token = await getAirwallexAccessToken();

  const res = await fetch(`${getAirwallexBaseUrl()}/api/v1/pa/payment_intents/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      request_id: crypto.randomUUID(),
      amount: Number(input.amountUsd.toFixed(2)),
      currency: 'USD',
      merchant_order_id: input.merchantOrderId,
      return_url: input.returnUrl,
      metadata: {
        customerEmail: input.customerEmail,
        merchant: 'SWORD ENTERPRISE LLC'
      }
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Airwallex PaymentIntent error (${res.status}): ${errText}`);
  }

  return (await res.json()) as {
    id: string;
    client_secret: string;
    status: string;
    currency: string;
    amount: number;
  };
}

export function verifyAirwallexWebhookSignature(
  rawBody: string,
  timestampHeader: string | null,
  signatureHeader: string | null
): boolean {
  const secret = process.env.AIRWALLEX_WEBHOOK_SECRET;
  if (!secret || !timestampHeader || !signatureHeader) return false;

  const payloadToSign = `${timestampHeader}${rawBody}`;
  const digest = crypto
    .createHmac('sha256', secret)
    .update(payloadToSign, 'utf8')
    .digest('hex');

  const a = Buffer.from(digest, 'hex');
  const b = Buffer.from(signatureHeader, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
