'use client';

import React, { useState } from 'react';

type AccountTab = 'login' | 'register' | 'reset' | 'orders' | 'tracking' | 'addresses';

export function CustomerAccountModules({ enabled }: { enabled: boolean }) {
  const [tab, setTab] = useState<AccountTab>('login');

  if (!enabled) {
    return (
      <div className="rounded-2xl border border-silver bg-slate-50 p-8 text-center">
        <span className="inline-block rounded-full border border-silver bg-white px-3 py-1 text-xs font-semibold text-slate-600">
          Customer Accounts Disabled (Marketplace Mode)
        </span>
        <h2 className="mt-4 font-heading text-xl font-bold text-navy">
          Customer Accounts &amp; Order Tracking
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
          Customer registration, login, order history, order tracking, and saved addresses remain disabled until direct website orders are enabled via <code>NEXT_PUBLIC_CUSTOMER_ACCOUNTS_ENABLED=true</code>. For current eBay orders, please track shipments inside your eBay account.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-silver bg-white p-6">
      <div className="flex flex-wrap gap-2 border-b border-silver pb-4">
        {(
          [
            ['login', 'Login'],
            ['register', 'Register'],
            ['reset', 'Password Reset'],
            ['orders', 'Order History'],
            ['tracking', 'Order Tracking'],
            ['addresses', 'Saved Addresses']
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              tab === id ? 'bg-navy text-white' : 'bg-slate-100 text-charcoal hover:bg-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="pt-6 text-sm text-slate-600">
        {tab === 'login' && <p>Customer Login module ready for direct-order authentication.</p>}
        {tab === 'register' && <p>Customer Registration module ready for direct-order onboarding.</p>}
        {tab === 'reset' && <p>Password Reset flow ready (token-hashed email verification).</p>}
        {tab === 'orders' && <p>Order History will list direct USD orders placed on this storefront.</p>}
        {tab === 'tracking' && <p>Order Tracking will display carrier and tracking status per order.</p>}
        {tab === 'addresses' && <p>Saved Addresses module backed by Prisma SavedAddress model.</p>}
      </div>
    </div>
  );
}
