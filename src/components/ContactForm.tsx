'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export function ContactForm({ initialSubject = '' }: { initialSubject?: string }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');
  const [state, setState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    text?: string;
  }>({ status: 'idle' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState({ status: 'submitting' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          subject,
          message,
          privacyConsent,
          websiteHoneypot
        })
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setState({
          status: 'error',
          text: data.error || 'Submission failed. Please email support@swordenterprise.com directly.'
        });
        return;
      }

      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setPrivacyConsent(false);
      setState({
        status: 'success',
        text: data.message || 'Your inquiry has been delivered to our support team.'
      });
    } catch {
      setState({
        status: 'error',
        text: 'Network error while sending your message. Please try again or email support@swordenterprise.com.'
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteHoneypot">Leave blank</label>
        <input
          id="websiteHoneypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-navy mb-1.5">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-lg border border-silver px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-navy mb-1.5">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-silver px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-navy mb-1.5">
            Phone Number (Optional)
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-silver px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="subject" className="block text-xs font-semibold text-navy mb-1.5">
            Subject *
          </label>
          <input
            id="subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-lg border border-silver px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold text-navy mb-1.5">
          Message *
        </label>
        <textarea
          id="message"
          rows={5}
          required
          minLength={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-lg border border-silver px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={privacyConsent}
          onChange={(e) => setPrivacyConsent(e.target.checked)}
          className="mt-0.5 rounded border-silver text-royal focus:ring-royal"
        />
        <span>
          I consent to {`SWORD ENTERPRISE LLC`} processing this inquiry in accordance with the{' '}
          <Link href="/privacy-policy" className="text-royal underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={state.status === 'submitting'}
        className="w-full rounded-lg bg-royal px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {state.status === 'submitting' ? 'Sending Inquiry...' : 'Submit Inquiry'}
      </button>

      {state.status === 'success' && (
        <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
          {state.text}
        </div>
      )}
      {state.status === 'error' && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {state.text}
        </div>
      )}
    </form>
  );
}
