import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { CartProvider } from '@/components/CartContext';
import { SiteHeader } from '@/components/Header';
import { SiteFooter } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { JsonLd } from '@/components/JsonLd';
import {
  getActiveCategoriesWithProducts,
  getBusinessConfig,
  getPublicMarketplaces
} from '@/lib/storefront';
import { DEFAULT_BUSINESS_CONFIG } from '@/config/business';

export const metadata: Metadata = {
  metadataBase: new URL(DEFAULT_BUSINESS_CONFIG.siteUrl),
  title: {
    default: 'SWORD ENTERPRISE LLC | Consumer Electronics & Connectivity Accessories',
    template: '%s | SWORD ENTERPRISE LLC'
  },
  description:
    'SWORD ENTERPRISE LLC — US-registered online retailer of practical consumer electronics, audio-video cables, adapters, and connectivity accessories.',
  keywords: [
    'Consumer electronics accessories',
    'Audio video cables',
    'AUX to RCA cable',
    'Electronic connectors',
    'Online electronics accessories store',
    'SWORD ENTERPRISE LLC'
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: DEFAULT_BUSINESS_CONFIG.siteUrl,
    siteName: 'SWORD ENTERPRISE LLC',
    title: 'SWORD ENTERPRISE LLC | Reliable Electronics. Smarter Connections.',
    description:
      'Discover practical electronic accessories and connectivity solutions designed for everyday use.'
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined
};

export const dynamic = 'force-dynamic';

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [business, categories, marketplaces] = await Promise.all([
    getBusinessConfig(),
    getActiveCategoriesWithProducts(),
    getPublicMarketplaces()
  ]);

  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-charcoal">
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: business.legalName,
            alternateName: business.brandName,
            url: business.siteUrl,
            email: business.businessEmail,
            sameAs: marketplaces.map((m) => m.storeUrl).filter(Boolean)
          }}
        />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        <CartProvider>
          <SiteHeader categories={categories} tagline={business.tagline} />
          <div className="flex-1">{children}</div>
          <SiteFooter business={business} marketplaces={marketplaces} />
          <CookieConsent />
        </CartProvider>
      </body>
    </html>
  );
}
