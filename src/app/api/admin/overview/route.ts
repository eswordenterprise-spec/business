import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { DEFAULT_BUSINESS_CONFIG } from '@/config/business';
import { isAirwallexConfigured } from '@/lib/airwallex';

export async function GET() {
  const session = await getAdminSession();
  if (!session || session.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const [products, categories, inquiries, orders, marketplaces, policies, settings] =
    await Promise.all([
      prisma.product.findMany({ include: { category: true }, orderBy: { createdAt: 'desc' } }),
      prisma.category.findMany({ orderBy: { sortOrder: 'asc' } }),
      prisma.customerInquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
      prisma.order.findMany({ include: { items: true }, orderBy: { createdAt: 'desc' }, take: 50 }),
      prisma.marketplaceLink.findMany({ orderBy: { sortOrder: 'asc' } }),
      prisma.policyDocument.findMany({ orderBy: { slug: 'asc' } }),
      prisma.siteSetting.findMany()
    ]);

  return NextResponse.json({
    products,
    categories,
    inquiries,
    orders,
    marketplaces,
    policies,
    settings,
    gatewayStatus: {
      directCheckoutEnabled: DEFAULT_BUSINESS_CONFIG.directCheckoutEnabled,
      customerAccountsEnabled: DEFAULT_BUSINESS_CONFIG.customerAccountsEnabled,
      airwallexConfigured: isAirwallexConfigured(),
      airwallexEnv: process.env.AIRWALLEX_ENV || 'sandbox'
    }
  });
}
