import { prisma } from '@/lib/db';
import { BusinessConfig, DEFAULT_BUSINESS_CONFIG } from '@/config/business';
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from '@/lib/fallback-catalog';

export interface PublicProduct {
  id: string;
  slug: string;
  name: string;
  sku: string | null;
  shortDescription: string;
  description: string;
  priceCents: number;
  currency: string;
  status: string;
  availability: string;
  stockQuantity: number | null;
  isFeatured: boolean;
  images: string[];
  features: string[];
  specifications: Record<string, string>;
  ebayUrl: string | null;
  shippingNotes: string | null;
  returnNotes: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  createdAt: Date;
}

export async function getBusinessConfig(): Promise<BusinessConfig> {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: 'business' } });
    if (!row || typeof row.value !== 'object' || row.value === null) {
      return DEFAULT_BUSINESS_CONFIG;
    }
    const v = row.value as Partial<BusinessConfig>;
    return {
      ...DEFAULT_BUSINESS_CONFIG,
      ...v,
      siteUrl: DEFAULT_BUSINESS_CONFIG.siteUrl,
      directCheckoutEnabled: DEFAULT_BUSINESS_CONFIG.directCheckoutEnabled,
      customerAccountsEnabled: DEFAULT_BUSINESS_CONFIG.customerAccountsEnabled
    };
  } catch {
    return DEFAULT_BUSINESS_CONFIG;
  }
}

export async function getActiveCategoriesWithProducts() {
  try {
    const categories = await prisma.category.findMany({
      where: {
        isActive: true,
        products: {
          some: { status: 'PUBLISHED' }
        }
      },
      orderBy: { sortOrder: 'asc' },
      include: {
        _count: {
          select: {
            products: { where: { status: 'PUBLISHED' } }
          }
        }
      }
    });
    if (categories.length > 0) return categories;
  } catch {
    // Fallback when DB is not connected yet
  }

  return FALLBACK_CATEGORIES.map((cat) => ({
    ...cat,
    _count: {
      products: FALLBACK_PRODUCTS.filter((p) => p.category.slug === cat.slug).length
    }
  })).filter((c) => c._count.products > 0);
}

function normalizeProduct(row: {
  id: string;
  slug: string;
  name: string;
  sku: string | null;
  shortDescription: string;
  description: string;
  priceCents: number;
  currency: string;
  status: string;
  availability: string;
  stockQuantity: number | null;
  isFeatured: boolean;
  images: unknown;
  features: unknown;
  specifications: unknown;
  ebayUrl: string | null;
  shippingNotes: string | null;
  returnNotes: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  createdAt: Date;
  category: { id: string; name: string; slug: string };
}): PublicProduct {
  return {
    ...row,
    images: Array.isArray(row.images) ? (row.images as string[]) : [],
    features: Array.isArray(row.features) ? (row.features as string[]) : [],
    specifications:
      row.specifications && typeof row.specifications === 'object' && !Array.isArray(row.specifications)
        ? (row.specifications as Record<string, string>)
        : {}
  };
}

export async function getFeaturedProducts(): Promise<PublicProduct[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { status: 'PUBLISHED', isFeatured: true },
      include: { category: { select: { id: true, name: true, slug: true } } },
      orderBy: { createdAt: 'desc' },
      take: 6
    });
    if (rows.length > 0) return rows.map(normalizeProduct);
  } catch {
    // Fallback below when DB is not connected yet
  }
  return FALLBACK_PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);
}

export async function getPublishedProducts(options?: {
  q?: string;
  categorySlug?: string;
  minCents?: number;
  maxCents?: number;
  sort?: string;
  page?: number;
  pageSize?: number;
}) {
  const page = Math.max(1, options?.page ?? 1);
  const pageSize = Math.min(24, Math.max(1, options?.pageSize ?? 12));

  try {
    const where: Record<string, unknown> = { status: 'PUBLISHED' };
    if (options?.categorySlug) {
      where.category = { slug: options.categorySlug };
    }
    if (options?.q) {
      where.OR = [
        { name: { contains: options.q, mode: 'insensitive' } },
        { shortDescription: { contains: options.q, mode: 'insensitive' } },
        { description: { contains: options.q, mode: 'insensitive' } }
      ];
    }
    if (options?.minCents !== undefined || options?.maxCents !== undefined) {
      where.priceCents = {
        ...(options?.minCents !== undefined ? { gte: options.minCents } : {}),
        ...(options?.maxCents !== undefined ? { lte: options.maxCents } : {})
      };
    }

    const orderBy =
      options?.sort === 'price-asc'
        ? { priceCents: 'asc' as const }
        : options?.sort === 'price-desc'
          ? { priceCents: 'desc' as const }
          : { createdAt: 'desc' as const };

    const [total, rows] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({
        where,
        include: { category: { select: { id: true, name: true, slug: true } } },
        orderBy,
        skip: (page - 1) * pageSize,
        take: pageSize
      })
    ]);

    if (total > 0) {
      return {
        items: rows.map(normalizeProduct),
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / pageSize))
      };
    }
  } catch {
    // Fallback below when DB is not connected yet
  }

  let filtered = [...FALLBACK_PRODUCTS];
  if (options?.categorySlug) {
    filtered = filtered.filter((p) => p.category.slug === options.categorySlug);
  }
  if (options?.q) {
    const qLower = options.q.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(qLower) ||
        p.shortDescription.toLowerCase().includes(qLower) ||
        p.description.toLowerCase().includes(qLower)
    );
  }
  if (options?.minCents !== undefined) {
    filtered = filtered.filter((p) => p.priceCents >= (options.minCents ?? 0));
  }
  if (options?.maxCents !== undefined) {
    filtered = filtered.filter((p) => p.priceCents <= (options.maxCents ?? Number.MAX_SAFE_INTEGER));
  }
  if (options?.sort === 'price-asc') {
    filtered.sort((a, b) => a.priceCents - b.priceCents);
  } else if (options?.sort === 'price-desc') {
    filtered.sort((a, b) => b.priceCents - a.priceCents);
  }

  const total = filtered.length;
  const start = (page - 1) * pageSize;
  return {
    items: filtered.slice(start, start + pageSize),
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / pageSize))
  };
}

export async function getPublishedProductBySlug(slug: string): Promise<PublicProduct | null> {
  try {
    const row = await prisma.product.findFirst({
      where: { slug, status: 'PUBLISHED' },
      include: { category: { select: { id: true, name: true, slug: true } } }
    });
    if (row) return normalizeProduct(row);
  } catch {
    // Fallback below
  }
  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedProducts(categoryId: string, excludeId: string): Promise<PublicProduct[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { status: 'PUBLISHED', categoryId, id: { not: excludeId } },
      include: { category: { select: { id: true, name: true, slug: true } } },
      take: 4
    });
    if (rows.length > 0) return rows.map(normalizeProduct);
  } catch {
    // Fallback below
  }
  return FALLBACK_PRODUCTS.filter((p) => p.category.id === categoryId && p.id !== excludeId).slice(0, 4);
}

export async function getPublicMarketplaces() {
  try {
    const rows = await prisma.marketplaceLink.findMany({
      where: {
        isEnabled: true,
        storeUrl: { not: null }
      },
      orderBy: { sortOrder: 'asc' }
    });
    return rows.filter((r) => Boolean(r.storeUrl && r.storeUrl.trim().startsWith('http')));
  } catch {
    return [
      {
        id: 'ebay-fallback',
        platform: 'ebay',
        displayName: 'eBay Official Store',
        storeUrl: DEFAULT_BUSINESS_CONFIG.ebayStoreUrl,
        isEnabled: true,
        description:
          'Purchase verified SWORD ENTERPRISE LLC products directly through our official eBay storefront.',
        sortOrder: 1
      }
    ];
  }
}

export async function getPolicyBySlug(slug: string, fallbackTitle: string, fallbackContent: string) {
  try {
    const doc = await prisma.policyDocument.findUnique({ where: { slug } });
    if (doc) return doc;
  } catch {
    // Fallback below if DB not yet migrated
  }
  return {
    id: slug,
    slug,
    title: fallbackTitle,
    summary: null,
    content: fallbackContent,
    needsReview: true,
    updatedAt: new Date()
  };
}
