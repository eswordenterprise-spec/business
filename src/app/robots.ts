import type { MetadataRoute } from 'next';
import { DEFAULT_BUSINESS_CONFIG } from '@/config/business';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/*', '/api/*', '/account']
      }
    ],
    sitemap: `${DEFAULT_BUSINESS_CONFIG.siteUrl}/sitemap.xml`
  };
}
