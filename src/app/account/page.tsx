import type { Metadata } from 'next';
import { CustomerAccountModules } from '@/components/AccountModules';
import { getBusinessConfig } from '@/lib/storefront';

export const metadata: Metadata = {
  title: 'Customer Account',
  robots: { index: false, follow: false }
};

export const dynamic = 'force-dynamic';

export default async function AccountPage() {
  const business = await getBusinessConfig();

  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-heading text-3xl font-bold text-navy mb-6">Customer Account</h1>
      <CustomerAccountModules enabled={business.customerAccountsEnabled} />
    </main>
  );
}
