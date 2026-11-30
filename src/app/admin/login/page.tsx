'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || 'Authentication failed.');
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setError('Network error during sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-14">
      <div className="w-full rounded-2xl border border-silver bg-white p-8 shadow-sm">
        <div className="flex items-center gap-2 text-royal mb-2">
          <Lock className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">Admin Access</span>
        </div>
        <h1 className="font-heading text-2xl font-bold text-navy">SWORD ENTERPRISE Admin</h1>
        <p className="mt-1 text-xs text-slate-500">
          Sign in with your environment-configured administrator credentials.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="adminEmail" className="block text-xs font-semibold text-navy mb-1">
              Admin Email
            </label>
            <input
              id="adminEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-silver px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="adminPassword" className="block text-xs font-semibold text-navy mb-1">
              Password
            </label>
            <input
              id="adminPassword"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-silver px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none"
            />
          </div>

          {error && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-royal disabled:opacity-60"
          >
            {loading ? 'Verifying...' : 'Sign In'}
          </button>
        </form>
      </div>
    </main>
  );
}
