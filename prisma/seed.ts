import { PrismaClient, ProductStatus, AvailabilityStatus } from '@prisma/client';
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from '../src/lib/fallback-catalog';

const prisma = new PrismaClient();

async function main() {
  for (const cat of FALLBACK_CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, sortOrder: cat.sortOrder },
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        sortOrder: cat.sortOrder,
        isActive: true
      }
    });
  }

  for (const item of FALLBACK_PRODUCTS) {
    const category = await prisma.category.findUniqueOrThrow({
      where: { slug: item.category.slug }
    });

    await prisma.product.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        priceCents: item.priceCents,
        images: item.images,
        features: item.features,
        specifications: item.specifications,
        status: ProductStatus.PUBLISHED,
        availability: AvailabilityStatus.MARKETPLACE_ONLY,
        isFeatured: item.isFeatured
      },
      create: {
        slug: item.slug,
        name: item.name,
        sku: item.sku,
        shortDescription: item.shortDescription,
        description: item.description,
        priceCents: item.priceCents,
        currency: 'USD',
        status: ProductStatus.PUBLISHED,
        availability: AvailabilityStatus.MARKETPLACE_ONLY,
        stockQuantity: null,
        isFeatured: item.isFeatured,
        images: item.images,
        features: item.features,
        specifications: item.specifications,
        ebayUrl: item.ebayUrl,
        marketplaceUrls: { ebay: item.ebayUrl },
        shippingNotes: item.shippingNotes,
        returnNotes: item.returnNotes,
        seoTitle: item.seoTitle,
        seoDescription: item.seoDescription,
        categoryId: category.id
      }
    });
  }

  await prisma.marketplaceLink.upsert({
    where: { platform: 'ebay' },
    update: {
      displayName: 'eBay Official Store',
      storeUrl: 'https://www.ebay.com/usr/sword-enterprise-llc',
      isEnabled: true,
      sortOrder: 1
    },
    create: {
      platform: 'ebay',
      displayName: 'eBay Official Store',
      storeUrl: 'https://www.ebay.com/usr/sword-enterprise-llc',
      isEnabled: true,
      description: 'Purchase verified SWORD ENTERPRISE LLC products directly through our official eBay storefront.',
      sortOrder: 1
    }
  });

  await prisma.marketplaceLink.upsert({
    where: { platform: 'temu' },
    update: {},
    create: {
      platform: 'temu',
      displayName: 'Temu Storefront',
      storeUrl: '',
      isEnabled: false,
      description: 'Hidden publicly until an authorized customer-facing Temu storefront URL is configured.',
      sortOrder: 2
    }
  });

  const defaultPolicies = [
    {
      slug: 'privacy-policy',
      title: 'Privacy Policy',
      summary: 'How SWORD ENTERPRISE LLC collects, processes, and protects customer information.',
      needsReview: true,
      content:
        'SWORD ENTERPRISE LLC respects your privacy. We collect only the information voluntarily submitted through our contact form, newsletter signup, or order processing flows. We do not sell personal customer information to third parties. For orders completed via third-party marketplaces such as eBay, the applicable marketplace privacy policy also governs data handled on that platform. [Owner Review Required: Confirm state-specific privacy disclosures and data retention periods before launch.]'
    },
    {
      slug: 'terms',
      title: 'Terms & Conditions',
      summary: 'Terms governing website usage, USD pricing, and marketplace vs. direct sales.',
      needsReview: true,
      content:
        'By accessing swordenterprise.com, you agree to these Terms & Conditions. All product prices are displayed in United States Dollars (USD). When purchasing through our official eBay store or other authorized marketplaces, the respective marketplace terms and buyer protections apply. Direct website checkout remains disabled until payment processing integration is formally enabled. [Owner Review Required: Confirm governing state law and commercial terms.]'
    },
    {
      slug: 'shipping-policy',
      title: 'Shipping and Delivery Policy',
      summary: 'Configurable shipping destinations, processing windows, and marketplace fulfillment rules.',
      needsReview: true,
      content:
        'For purchases made through our official eBay store, shipping destinations, handling times, carrier services, and delivery estimates displayed on the active eBay listing govern the order. Direct website shipping rates and transit windows are currently pending owner confirmation prior to enabling direct checkout. [Owner Review Required: Set confirmed shipping destinations, rates, handling times, and delivery estimates.]'
    },
    {
      slug: 'return-policy',
      title: 'Return and Refund Policy',
      summary: 'Return eligibility, timeframes, and refund procedures.',
      needsReview: true,
      content:
        'For purchases completed through eBay or another authorized marketplace, returns and refunds are processed in accordance with the specific marketplace listing return policy and platform buyer protection terms. Direct website return windows and RMA procedures must be confirmed by the business owner before direct checkout is enabled. [Owner Review Required: Confirm return window days, condition requirements, restocking rules, and refund timeline.]'
    },
    {
      slug: 'cookie-policy',
      title: 'Cookie Policy',
      summary: 'Essential session cookies, cart storage, and optional analytics consent.',
      needsReview: true,
      content:
        'SWORD ENTERPRISE LLC uses strictly necessary cookies and local browser storage to support shopping cart functionality, admin authentication sessions, and security protections. Optional analytics cookies (such as Google Analytics, when configured) load only in accordance with user cookie preferences.'
    },
    {
      slug: 'payment-policy',
      title: 'Payment Policy',
      summary: 'Current marketplace payment model and planned Airwallex integration status.',
      needsReview: true,
      content:
        'SWORD ENTERPRISE LLC currently operates in Marketplace Storefront Mode. Customers complete purchases safely through our official eBay storefront using payment methods supported on eBay. Direct on-site payment processing (planned via Airwallex) is disabled until formal payment account approval and integration testing are completed. No card details are collected on this website while direct checkout is disabled.'
    }
  ];

  for (const policy of defaultPolicies) {
    await prisma.policyDocument.upsert({
      where: { slug: policy.slug },
      update: {},
      create: policy
    });
  }

  await prisma.siteSetting.upsert({
    where: { key: 'business' },
    update: {},
    create: {
      key: 'business',
      value: {
        legalName: 'SWORD ENTERPRISE LLC',
        brandName: 'SWORD ENTERPRISE',
        tagline: 'Smart Connections. Reliable Technology.',
        country: 'United States',
        industry: 'Consumer Electronics and Accessories',
        currency: 'USD',
        domain: 'swordenterprise.com',
        businessEmail: 'info@swordenterprise.com',
        supportEmail: 'support@swordenterprise.com',
        businessAddress: '',
        businessPhone: '',
        businessHours: ''
      }
    }
  });

  await prisma.siteSetting.upsert({
    where: { key: 'policiesConfig' },
    update: {},
    create: {
      key: 'policiesConfig',
      value: {
        shippingDestinations: '[Pending Owner Confirmation]',
        shippingCharges: '[Pending Owner Confirmation — See active eBay listing]',
        processingTimes: '[Pending Owner Confirmation — See active eBay listing]',
        deliveryEstimates: '[Pending Owner Confirmation — See active eBay listing]',
        returnEligibility: '[Pending Owner Confirmation — See active eBay listing]',
        returnPeriod: '[Pending Owner Confirmation]',
        refundProcessing: '[Pending Owner Confirmation]',
        paymentMethods: 'Purchases currently processed via Official eBay Storefront',
        supportProcedures: 'Contact support@swordenterprise.com with your order or inquiry details.'
      }
    }
  });

  await prisma.siteSetting.upsert({
    where: { key: 'seo' },
    update: {},
    create: {
      key: 'seo',
      value: {
        defaultTitle: 'SWORD ENTERPRISE LLC | Consumer Electronics & Connectivity Accessories',
        defaultDescription:
          'SWORD ENTERPRISE LLC — US-registered retailer of practical consumer electronics, audio-video cables, adapters, and connectivity accessories.',
        keywords: [
          'Consumer electronics accessories',
          'Audio video cables',
          'AUX to RCA cable',
          'Electronic connectors',
          'Online electronics accessories store',
          'SWORD ENTERPRISE LLC'
        ]
      }
    }
  });

  console.log('Seed completed for SWORD ENTERPRISE LLC.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
