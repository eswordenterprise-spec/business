import type { Metadata } from 'next';
import { PolicyPageView } from '@/components/PolicyPageView';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Cookie Policy explaining essential session storage and optional analytics cookies on SWORD ENTERPRISE LLC.'
};

export const dynamic = 'force-dynamic';

export default async function CookiePolicyPage() {
  return (
    <PolicyPageView
      slug="cookie-policy"
      fallbackTitle="Cookie Policy"
      fallbackContent={`SWORD ENTERPRISE LLC uses strictly necessary cookies and local browser storage to support shopping cart functionality, admin authentication sessions, and security protections.\n\nOptional analytics cookies (such as Google Analytics, when configured) load only in accordance with user cookie preferences. You can update or clear cookies at any time via your browser settings.`}
    />
  );
}
