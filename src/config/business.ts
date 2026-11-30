export interface BusinessConfig {
  legalName: string;
  brandName: string;
  tagline: string;
  country: string;
  businessModel: string;
  industry: string;
  currency: 'USD';
  language: string;
  domain: string;
  siteUrl: string;
  businessEmail: string;
  supportEmail: string;
  ebayStoreUrl: string;
  businessAddress: string;
  businessPhone: string;
  businessHours: string;
  directCheckoutEnabled: boolean;
  customerAccountsEnabled: boolean;
}

export const DEFAULT_BUSINESS_CONFIG: BusinessConfig = {
  legalName: 'SWORD ENTERPRISE LLC',
  brandName: 'SWORD ENTERPRISE',
  tagline: 'Smart Connections. Reliable Technology.',
  country: 'United States',
  businessModel: 'B2C E-Commerce',
  industry: 'Consumer Electronics and Accessories',
  currency: 'USD',
  language: 'English (US)',
  domain: 'swordenterprise.com',
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://swordenterprise.com').replace(/\/+$/, ''),
  businessEmail: 'info@swordenterprise.com',
  supportEmail: 'support@swordenterprise.com',
  ebayStoreUrl: 'https://www.ebay.com/usr/sword-enterprise-llc',
  businessAddress: process.env.BUSINESS_ADDRESS?.trim() || '',
  businessPhone: process.env.BUSINESS_PHONE?.trim() || '',
  businessHours: process.env.BUSINESS_HOURS?.trim() || '',
  directCheckoutEnabled: process.env.NEXT_PUBLIC_DIRECT_CHECKOUT_ENABLED === 'true',
  customerAccountsEnabled: process.env.NEXT_PUBLIC_CUSTOMER_ACCOUNTS_ENABLED === 'true'
};

export function formatUsd(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(cents / 100);
}
