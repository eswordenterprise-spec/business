import type { Metadata } from 'next';
import { PolicyPageView } from '@/components/PolicyPageView';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for SWORD ENTERPRISE LLC explaining customer data collection and protection.'
};

export const dynamic = 'force-dynamic';

export default async function PrivacyPolicyPage() {
  return (
    <PolicyPageView
      slug="privacy-policy"
      fallbackTitle="Privacy Policy"
      fallbackContent={`SWORD ENTERPRISE LLC respects your privacy. We collect only the information voluntarily submitted through our contact form, newsletter signup, or order processing flows. We do not sell personal customer information to third parties.\n\nFor orders completed via third-party marketplaces such as eBay, the applicable marketplace privacy policy also governs data handled on that platform.\n\n[Owner Review Required: Confirm state-specific privacy disclosures and data retention periods before launch.]`}
    />
  );
}
