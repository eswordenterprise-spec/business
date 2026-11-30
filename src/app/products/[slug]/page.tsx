import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { ProductCard } from '@/components/ProductCard';
import { ProductDetailActions } from '@/components/ProductDetailActions';
import { formatUsd } from '@/config/business';
import {
  getBusinessConfig,
  getPublishedProductBySlug,
  getRelatedProducts
} from '@/lib/storefront';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublishedProductBySlug(slug);
  if (!product) {
    return { title: 'Product Not Found' };
  }
  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.shortDescription
  };
}

const AVAILABILITY_LABELS: Record<string, string> = {
  PENDING_VERIFICATION: 'Availability Pending Verification',
  IN_STOCK: 'In Stock',
  LOW_STOCK: 'Low Stock',
  OUT_OF_STOCK: 'Out of Stock',
  MARKETPLACE_ONLY: 'Available via Official eBay Store'
};

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [business, product] = await Promise.all([
    getBusinessConfig(),
    getPublishedProductBySlug(slug)
  ]);

  if (!product) {
    notFound();
  }

  const related = await getRelatedProducts(product.category.id, product.id);
  const ebayUrl = product.ebayUrl || business.ebayStoreUrl;
  const specEntries = Object.entries(product.specifications);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.description,
          sku: product.sku || product.id,
          image: product.images.map((img) =>
            img.startsWith('http') ? img : `${business.siteUrl}${img}`
          ),
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: (product.priceCents / 100).toFixed(2),
            url: ebayUrl,
            seller: {
              '@type': 'Organization',
              name: business.legalName
            }
          }
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: business.siteUrl },
            { '@type': 'ListItem', position: 2, name: 'Shop', item: `${business.siteUrl}/shop` },
            {
              '@type': 'ListItem',
              position: 3,
              name: product.name,
              item: `${business.siteUrl}/products/${product.slug}`
            }
          ]
        }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-royal">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-royal">
          Shop
        </Link>
        <span>/</span>
        <Link
          href={`/shop?category=${encodeURIComponent(product.category.slug)}`}
          className="hover:text-royal"
        >
          {product.category.name}
        </Link>
        <span>/</span>
        <span className="text-navy font-medium">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductDetailActions
          productId={product.id}
          slug={product.slug}
          name={product.name}
          priceCents={product.priceCents}
          images={product.images}
          ebayUrl={ebayUrl}
        />

        <div className="space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-royal">
              {product.category.name}
            </span>
            <h1 className="mt-1 font-heading text-3xl font-bold text-navy">{product.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <span className="font-heading text-2xl font-bold text-navy">
                {formatUsd(product.priceCents)} USD
              </span>
              <span className="rounded-full border border-silver bg-slate-50 px-3 py-1 text-xs font-medium text-charcoal">
                {AVAILABILITY_LABELS[product.availability] || 'See Listing'}
                {product.stockQuantity !== null ? ` (${product.stockQuantity} units)` : ''}
              </span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">{product.description}</p>

          {product.features.length > 0 && (
            <div>
              <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-navy mb-3">
                Key Features
              </h2>
              <ul className="space-y-2">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-charcoal">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {specEntries.length > 0 && (
            <div>
              <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-navy mb-3">
                Technical Specifications
              </h2>
              <div className="overflow-hidden rounded-xl border border-silver">
                <table className="w-full text-sm">
                  <tbody>
                    {specEntries.map(([key, val]) => (
                      <tr key={key} className="border-b border-silver/70 last:border-b-0">
                        <th className="w-2/5 bg-slate-50 px-4 py-2.5 text-left font-medium text-navy">
                          {key}
                        </th>
                        <td className="px-4 py-2.5 text-slate-600">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-silver bg-slate-50 p-4">
              <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                Shipping Information
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {product.shippingNotes ||
                  'Shipping rates and transit windows follow our Shipping Policy and active eBay listing.'}
              </p>
              <Link href="/shipping-policy" className="mt-2 inline-block text-xs font-semibold text-royal hover:underline">
                View Shipping Policy
              </Link>
            </div>
            <div className="rounded-xl border border-silver bg-slate-50 p-4">
              <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                Return Information
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {product.returnNotes ||
                  'Returns follow our Return Policy or the applicable eBay marketplace return terms.'}
              </p>
              <Link href="/return-policy" className="mt-2 inline-block text-xs font-semibold text-royal hover:underline">
                View Return Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-silver pt-12">
          <h2 className="font-heading text-2xl font-bold text-navy mb-6">Related Products</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                fallbackEbayUrl={business.ebayStoreUrl}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
