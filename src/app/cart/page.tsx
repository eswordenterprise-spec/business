'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Lock, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/components/CartContext';
import { formatUsd } from '@/config/business';

export default function CartPage() {
  const directCheckoutEnabled = process.env.NEXT_PUBLIC_DIRECT_CHECKOUT_ENABLED === 'true';
  const ebayStoreUrl = 'https://www.ebay.com/usr/sword-enterprise-llc';

  const { items, subtotalCents, updateQuantity, removeItem, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [line1, setLine1] = useState('');
  const [city, setCity] = useState('');
  const [stateCode, setStateCode] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [checkoutStatus, setCheckoutStatus] = useState<{
    type: 'idle' | 'loading' | 'ready' | 'error';
    message?: string;
    orderNumber?: string;
  }>({ type: 'idle' });

  const handleAirwallexInit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStatus({ type: 'loading' });

    try {
      const res = await fetch('/api/checkout/airwallex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          shippingAddress: { line1, city, state: stateCode, postalCode, country: 'US' },
          billingAddress: { line1, city, state: stateCode, postalCode, country: 'US' },
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity }))
        })
      });

      const data = (await res.json()) as {
        orderNumber?: string;
        intentId?: string;
        error?: string;
      };
      if (!res.ok) {
        setCheckoutStatus({
          type: 'error',
          message: data.error || 'Could not initialize payment intent.'
        });
        return;
      }

      setCheckoutStatus({
        type: 'ready',
        orderNumber: data.orderNumber,
        message: `Order ${data.orderNumber} initialized (Airwallex PaymentIntent ${data.intentId}).`
      });
    } catch {
      setCheckoutStatus({ type: 'error', message: 'Network error initializing checkout.' });
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-silver pb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-navy">Shopping Cart</h1>
          <p className="mt-1 text-sm text-slate-600">
            {directCheckoutEnabled
              ? 'Review your items and proceed to secure USD checkout.'
              : 'Marketplace Storefront Mode: Review your selections and complete purchase via our official eBay store.'}
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-medium text-slate-500 hover:text-red-600 underline"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-silver bg-slate-50 p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-3 font-heading text-xl font-semibold text-navy">Your cart is empty</h2>
          <p className="mt-2 text-sm text-slate-600">
            Explore our electronics and connectivity accessories in the catalog.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-royal"
            >
              Browse Shop
            </Link>
            <a
              href={ebayStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-silver bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:border-royal"
            >
              Official eBay Store <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex flex-col gap-4 rounded-2xl border border-silver bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-xl border border-silver bg-slate-50 object-contain p-2"
                  />
                  <div>
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-heading text-base font-semibold text-navy hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm text-slate-600">
                      {formatUsd(item.priceCents)} USD each
                    </p>
                    {item.ebayUrl && (
                      <a
                        href={item.ebayUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-royal hover:underline"
                      >
                        View on eBay <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-lg border border-silver">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="p-2 text-charcoal hover:bg-slate-50"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[32px] text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="p-2 text-charcoal hover:bg-slate-50"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <span className="min-w-[80px] text-right font-heading text-base font-bold text-navy">
                    {formatUsd(item.priceCents * item.quantity)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="rounded-2xl border border-silver bg-slate-50 p-6 h-fit space-y-5">
            <h2 className="font-heading text-lg font-bold text-navy">Order Summary</h2>
            <div className="space-y-2 border-b border-silver pb-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal (USD)</span>
                <span className="font-semibold text-navy">{formatUsd(subtotalCents)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span>{directCheckoutEnabled ? 'Calculated at confirmation' : 'Per eBay listing'}</span>
              </div>
            </div>

            {!directCheckoutEnabled ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-3.5 text-xs leading-relaxed text-slate-700">
                  Direct on-site card checkout is disabled while operating in Marketplace Storefront Mode. Complete your purchase securely on our official eBay store.
                </div>
                <a
                  href={ebayStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-royal px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Checkout on eBay Store
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleAirwallexInit} className="space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-navy">
                  <Lock className="h-3.5 w-3.5 text-royal" />
                  Shipping &amp; Billing Information
                </div>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Street Address"
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="rounded-lg border border-silver bg-white px-2.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="State"
                    value={stateCode}
                    onChange={(e) => setStateCode(e.target.value)}
                    className="rounded-lg border border-silver bg-white px-2.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="ZIP"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="rounded-lg border border-silver bg-white px-2.5 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={checkoutStatus.type === 'loading'}
                  className="w-full rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-royal disabled:opacity-60"
                >
                  {checkoutStatus.type === 'loading'
                    ? 'Creating Payment Session...'
                    : `Continue to Payment (${formatUsd(subtotalCents)})`}
                </button>
                {checkoutStatus.type === 'ready' && (
                  <p className="text-xs text-emerald-700">{checkoutStatus.message}</p>
                )}
                {checkoutStatus.type === 'error' && (
                  <p className="text-xs text-red-600">{checkoutStatus.message}</p>
                )}
              </form>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
