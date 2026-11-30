'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const CONSENT_KEY = 'sword_cookie_consent_v1';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) setVisible(true);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const choose = (choice: 'essential' | 'all') => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-xl border border-silver bg-white p-4 shadow-xl sm:flex sm:items-center sm:justify-between sm:gap-4"
    >
      <p className="text-xs leading-relaxed text-charcoal">
        We use strictly necessary cookies for cart and security features. Optional analytics load only with your consent. Read our{' '}
        <Link href="/cookie-policy" className="font-medium text-royal underline">
          Cookie Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">
        <button
          type="button"
          onClick={() => choose('essential')}
          className="rounded-lg border border-silver px-3 py-1.5 text-xs font-medium text-charcoal hover:bg-slate-50"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => choose('all')}
          className="rounded-lg bg-navy px-3 py-1.5 text-xs font-medium text-white hover:bg-royal"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}
