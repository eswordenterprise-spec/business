import type { Metadata } from 'next';
import { PolicyPageView } from '@/components/PolicyPageView';

export const metadata: Metadata = {
  title: 'Return and Refund Policy',
  description: 'Return eligibility, return period, and refund processing procedures for SWORD ENTERPRISE LLC.'
};

export const dynamic = 'force-dynamic';

export default async function ReturnPolicyPage() {
  return (
    <PolicyPageView
      slug="return-policy"
      fallbackTitle="Return and Refund Policy"
      fallbackContent={`For purchases completed through eBay or another authorized marketplace, returns and refunds are processed in accordance with the specific marketplace listing return policy and platform buyer protection rules.\n\nDirect website return eligibility, return window periods, and refund processing timeframes are configurable in Admin Settings and flagged for owner confirmation prior to enabling direct website checkout.\n\n[Owner Review Required: Confirm return window, eligibility conditions, and refund processing timelines.]`}
    />
  );
}
