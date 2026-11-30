import type { Metadata } from 'next';
import { PolicyPageView } from '@/components/PolicyPageView';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms & Conditions governing website usage and purchases with SWORD ENTERPRISE LLC.'
};

export const dynamic = 'force-dynamic';

export default async function TermsPage() {
  return (
    <PolicyPageView
      slug="terms"
      fallbackTitle="Terms & Conditions"
      fallbackContent={`By accessing swordenterprise.com, you agree to these Terms & Conditions. All product prices are displayed in United States Dollars (USD).\n\nWhen purchasing through our official eBay store or other authorized marketplaces, the respective marketplace terms and buyer protections govern the transaction. Direct website checkout remains disabled until payment processing integration is formally enabled.\n\n[Owner Review Required: Confirm governing state law and commercial terms before final launch.]`}
    />
  );
}
