'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error'; text?: string }>({
    type: 'idle'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading' });

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, privacyConsent: consent })
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setStatus({ type: 'error', text: data.error || 'Could not subscribe.' });
        return;
      }
      setEmail('');
      setConsent(false);
      setStatus({ type: 'success', text: data.message || 'Subscribed successfully.' });
    } catch {
      setStatus({ type: 'error', text: 'Network error. Please try again.' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Email address"
          className="flex-1 rounded-lg border border-silver bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-royal focus:outline-none"
        />
        <button
          type="submit"
          disabled={status.type === 'loading'}
          className="rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-royal disabled:opacity-60"
        >
          {status.type === 'loading' ? 'Subscribing...' : 'Subscribe'}
        </button>
      </div>

      <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-0.5 rounded border-silver text-royal focus:ring-royal"
        />
        <span>
          I agree to receive occasional product updates and accept the{' '}
          <Link href="/privacy-policy" className="text-royal underline">
            Privacy Policy
          </Link>
          . You may unsubscribe at any time.
        </span>
      </label>

      {status.type === 'success' && (
        <p className="text-xs font-medium text-emerald-700" role="status">
          {status.text}
        </p>
      )}
      {status.type === 'error' && (
        <p className="text-xs font-medium text-red-600" role="alert">
          {status.text}
        </p>
      )}
    </form>
  );
}
