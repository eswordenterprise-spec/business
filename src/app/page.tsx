import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShoppingBag,
  Store
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { NewsletterForm } from '@/components/NewsletterForm';
import {
  getActiveCategoriesWithProducts,
  getBusinessConfig,
  getFeaturedProducts,
  getPublicMarketplaces
} from '@/lib/storefront';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [business, featuredProducts, activeCategories, marketplaces] = await Promise.all([
    getBusinessConfig(),
    getFeaturedProducts(),
    getActiveCategoriesWithProducts(),
    getPublicMarketplaces()
  ]);

  const commitments = [
    {
      title: 'Practical Product Selection',
      description:
        'Focused catalog of everyday cables, adapters, and connectivity accessories chosen for compatibility.'
    },
    {
      title: 'Competitive Pricing',
      description:
        'Straightforward USD pricing aligned with our active online marketplace listings.'
    },
    {
      title: 'Customer-Focused Service',
      description:
        'Direct email support at support@swordenterprise.com for product and inquiry assistance.'
    },
    {
      title: 'Convenient Online Shopping',
      description:
        'Browse specifications clearly online and purchase directly through our official eBay store.'
    },
    {
      title: 'Clear Product Information',
      description:
        'Honest connector types, compatibility notes, and transparent policy links with zero hype.'
    }
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-silver/70 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20 lg:px-8">
          <div>
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-royal">
              {business.legalName} &middot; {business.country}
            </span>
            <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-navy sm:text-5xl leading-tight">
              Reliable Electronics. Smarter Connections.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover practical electronic accessories and connectivity solutions designed for everyday use.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-royal px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
              >
                Shop Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={business.ebayStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-silver bg-white px-6 py-3 text-sm font-semibold text-navy hover:border-navy transition-colors"
              >
                Visit Our eBay Store
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-silver bg-navy shadow-md">
            <img
              src="/images/hero-electronics.svg"
              alt="Consumer electronics connectivity banner showing audio-video connectors and signal routing"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-royal">
              Catalog
            </span>
            <h2 className="mt-1 font-heading text-2xl font-bold text-navy sm:text-3xl">
              Featured Products
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-sm font-semibold text-royal hover:underline inline-flex items-center gap-1"
          >
            Browse Shop <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                fallbackEbayUrl={business.ebayStoreUrl}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-silver bg-slate-50 p-8 text-center">
            <ShoppingBag className="mx-auto h-8 w-8 text-slate-400" />
            <h3 className="mt-3 font-heading text-lg font-semibold text-navy">
              Catalog Verification In Progress
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
              Our initial product listings are awaiting final specification verification before public release. In the meantime, you can browse active inventory on our official eBay storefront.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <a
                href={business.ebayStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-royal px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Visit eBay Store <ExternalLink className="h-4 w-4" />
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center rounded-lg border border-silver bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-slate-50"
              >
                Admin Review
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Active Product Categories (only displayed when published products exist in them) */}
      {activeCategories.length > 0 && (
        <section className="border-y border-silver/70 bg-slate-50 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center gap-2">
              <Layers className="h-5 w-5 text-royal" />
              <h2 className="font-heading text-2xl font-bold text-navy">Product Categories</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeCategories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                  className="rounded-xl border border-silver bg-white p-5 transition-colors hover:border-royal"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-base font-semibold text-navy">{cat.name}</h3>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-royal">
                      {cat._count.products}
                    </span>
                  </div>
                  {cat.description && (
                    <p className="mt-2 text-xs text-slate-600">{cat.description}</p>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose SWORD ENTERPRISE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-royal">
            Our Commitments
          </span>
          <h2 className="mt-1 font-heading text-2xl font-bold text-navy sm:text-3xl">
            Why Choose SWORD ENTERPRISE
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {commitments.map((item) => (
            <div key={item.title} className="rounded-2xl border border-silver bg-white p-6">
              <CheckCircle2 className="h-5 w-5 text-royal" />
              <h3 className="mt-3 font-heading text-base font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Our Business & Marketplaces */}
      <section className="border-t border-silver/70 bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-silver bg-white p-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-royal">
              Company Overview
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy">About Our Business</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              SWORD ENTERPRISE LLC is a US-registered e-commerce business focused on providing practical consumer electronics and connectivity accessories. Our goal is to make online shopping convenient by offering useful products, clear information, and responsive customer support.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="rounded-lg border border-silver px-4 py-2 text-sm font-semibold text-navy hover:border-royal hover:text-royal"
              >
                Read More About Us
              </Link>
              <Link
                href="/contact"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-royal hover:bg-blue-50"
              >
                Contact Support
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {marketplaces.map((mp) => (
              <div
                key={mp.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-silver bg-white p-8 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-royal">
                    <Store className="h-4 w-4" />
                    Authorized Marketplace
                  </div>
                  <h3 className="mt-2 font-heading text-xl font-bold text-navy">
                    {mp.displayName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {mp.description ||
                      'Shop verified listings directly on our official marketplace storefront.'}
                  </p>
                </div>
                {mp.storeUrl && (
                  <a
                    href={mp.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-royal"
                  >
                    Visit Store <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}

            <div className="rounded-2xl border border-silver bg-white p-8">
              <h3 className="font-heading text-lg font-bold text-navy">Newsletter Updates</h3>
              <p className="mt-1 mb-4 text-sm text-slate-600">
                Optional updates when new electronics accessories are published.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
