import type { Metadata } from 'next';
import { PolicyPageView } from '@/components/PolicyPageView';

export const metadata: Metadata = {
  title: 'Shipping and Delivery Policy',
  description: 'Shipping destinations, processing times, and marketplace delivery terms for SWORD ENTERPRISE LLC.'
};

export const dynamic = 'force-dynamic';

export default async function ShippingPolicyPage() {
  return (
    <PolicyPageView
      slug="shipping-policy"
      fallbackTitle="Shipping and Delivery Policy"
      fallbackContent={`For purchases made through our official eBay store, the shipping destinations, handling times, shipping charges, carrier services, and delivery estimates displayed on the active eBay listing govern the order.\n\nDirect website shipping destinations, rates, processing times, and transit windows are configurable in Admin Settings and remain pending owner confirmation before direct checkout is enabled.\n\n[Owner Review Required: Confirm shipping destinations, charges, processing times, and delivery estimates.]`}
    />
  );
}
