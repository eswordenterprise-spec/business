import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';
import { DEFAULT_BUSINESS_CONFIG } from '@/config/business';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = DEFAULT_BUSINESS_CONFIG.siteUrl;
  const staticRoutes = [
    '',
    '/shop',
    '/about',
    '/faqs',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/shipping-policy',
    '/return-policy',
    '/cookie-policy',
    '/payment-policy'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.7
  }));

  try {
    const products = await prisma.product.findMany({
      where: { status: 'PUBLISHED' },
      select: { slug: true, updatedAt: true }
    });
    const productRoutes = products.map((p) => ({
      url: `${baseUrl}/products/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8
    }));
    return [...staticRoutes, ...productRoutes];
  } catch {
    return staticRoutes;
  }
}
