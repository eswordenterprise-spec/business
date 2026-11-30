import Link from 'next/link';
import type { Metadata } from 'next';
import { ProductCard } from '@/components/ProductCard';
import { ShopFilterForm } from '@/components/ShopFilterForm';
import {
  getActiveCategoriesWithProducts,
  getBusinessConfig,
  getPublishedProducts
} from '@/lib/storefront';

export const metadata: Metadata = {
  title: 'Shop Consumer Electronics & Accessories',
  description:
    'Browse audio-video cables, adapters, connectors, and consumer electronic accessories from SWORD ENTERPRISE LLC.'
};

export const dynamic = 'force-dynamic';

export default async function ShopPage({
  searchParams
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    page?: string;
  }>;
}) {
  const sp = await searchParams;
  const q = sp.q?.trim() || '';
  const categorySlug = sp.category?.trim() || '';
  const minPrice = sp.minPrice ? Number(sp.minPrice) : undefined;
  const maxPrice = sp.maxPrice ? Number(sp.maxPrice) : undefined;
  const sort = sp.sort || 'newest';
  const page = sp.page ? Number(sp.page) : 1;

  const [business, categories, catalog] = await Promise.all([
    getBusinessConfig(),
    getActiveCategoriesWithProducts(),
    getPublishedProducts({
      q: q || undefined,
      categorySlug: categorySlug || undefined,
      minCents: Number.isFinite(minPrice) ? Math.round((minPrice ?? 0) * 100) : undefined,
      maxCents: Number.isFinite(maxPrice) ? Math.round((maxPrice ?? 0) * 100) : undefined,
      sort,
      page,
      pageSize: 12
    })
  ]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-silver pb-6">
        <h1 className="font-heading text-3xl font-bold text-navy">Shop Electronics &amp; Accessories</h1>
        <p className="mt-2 text-sm text-slate-600">
          All prices are listed in USD. Purchases may be completed directly through our official eBay store.
        </p>
      </div>

      {/* Filters Bar */}
      <ShopFilterForm
        q={q}
        categorySlug={categorySlug}
        minPrice={sp.minPrice || ''}
        maxPrice={sp.maxPrice || ''}
        sort={sort}
        categories={categories}
      />

      {/* Product Grid */}
      <div className="mt-8">
        {catalog.items.length > 0 ? (
          <>
            <p className="mb-4 text-xs text-slate-500">
              Showing {catalog.items.length} of {catalog.total} published product(s)
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {catalog.items.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  fallbackEbayUrl={business.ebayStoreUrl}
                />
              ))}
            </div>

            {catalog.totalPages > 1 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                {Array.from({ length: catalog.totalPages }, (_, i) => i + 1).map((p) => {
                  const params = new URLSearchParams();
                  params.set('page', String(p));
                  if (q) params.set('q', q);
                  if (categorySlug) params.set('category', categorySlug);
                  if (sp.minPrice) params.set('minPrice', sp.minPrice);
                  if (sp.maxPrice) params.set('maxPrice', sp.maxPrice);
                  if (sort) params.set('sort', sort);
                  return (
                    <Link
                      key={p}
                      href={`/shop?${params.toString()}`}
                      className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium ${
                        p === catalog.page
                          ? 'border-navy bg-navy text-white'
                          : 'border-silver bg-white text-charcoal hover:border-royal'
                      }`}
                    >
                      {p}
                    </Link>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-silver bg-slate-50 p-12 text-center">
            <h2 className="font-heading text-xl font-semibold text-navy">
              No published products found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              {q || categorySlug || sp.minPrice || sp.maxPrice
                ? 'Try clearing your active filters or search query.'
                : 'Products are currently in draft review until specifications and availability are confirmed by the business owner.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {(q || categorySlug || sp.minPrice || sp.maxPrice) && (
                <Link
                  href="/shop"
                  className="rounded-lg border border-silver bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-slate-100"
                >
                  Clear Filters
                </Link>
              )}
              <a
                href={business.ebayStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-royal px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Visit Official eBay Store
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
