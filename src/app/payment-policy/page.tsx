import type { Metadata } from 'next';
import { PolicyPageView } from '@/components/PolicyPageView';

export const metadata: Metadata = {
  title: 'Payment Policy',
  description: 'Payment methods, marketplace checkout mode, and USD billing policy for SWORD ENTERPRISE LLC.'
};

export const dynamic = 'force-dynamic';

export default async function PaymentPolicyPage() {
  return (
    <PolicyPageView
      slug="payment-policy"
      fallbackTitle="Payment Policy"
      fallbackContent={`SWORD ENTERPRISE LLC currently operates in Marketplace Storefront Mode. Customers complete purchases safely through our official eBay storefront using payment methods supported on eBay.\n\nDirect on-site payment processing (planned via Airwallex) is disabled until formal payment account approval and integration testing are completed. No card details are collected on this website while direct checkout is disabled.`}
    />
  );
}
