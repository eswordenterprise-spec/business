import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { getBusinessConfig, getPolicyBySlug } from '@/lib/storefront';

const POLICY_LINKS = [
  { href: '/privacy-policy', slug: 'privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', slug: 'terms', label: 'Terms & Conditions' },
  { href: '/shipping-policy', slug: 'shipping-policy', label: 'Shipping & Delivery Policy' },
  { href: '/return-policy', slug: 'return-policy', label: 'Return & Refund Policy' },
  { href: '/cookie-policy', slug: 'cookie-policy', label: 'Cookie Policy' },
  { href: '/payment-policy', slug: 'payment-policy', label: 'Payment Policy' }
];

export async function PolicyPageView({
  slug,
  fallbackTitle,
  fallbackContent
}: {
  slug: string;
  fallbackTitle: string;
  fallbackContent: string;
}) {
  const [business, doc] = await Promise.all([
    getBusinessConfig(),
    getPolicyBySlug(slug, fallbackTitle, fallbackContent)
  ]);

  const paragraphs = doc.content.split(/\n\n+/).filter(Boolean);

  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-silver bg-slate-50 p-5">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Legal &amp; Policies
            </h2>
            <nav className="flex flex-col gap-1">
              {POLICY_LINKS.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    item.slug === slug
                      ? 'bg-navy text-white'
                      : 'text-charcoal hover:bg-white hover:text-royal'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        <article className="lg:col-span-3 rounded-2xl border border-silver bg-white p-8 sm:p-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-royal">
            {business.legalName}
          </span>
          <h1 className="mt-1 font-heading text-3xl font-bold text-navy">{doc.title}</h1>
          {doc.summary && <p className="mt-2 text-sm text-slate-600">{doc.summary}</p>}

          {doc.needsReview && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                <strong>Owner Review Flagged:</strong> Please verify and confirm the operational details in this policy via the Admin Dashboard before final publication.
              </span>
            </div>
          )}

          <div className="mt-6 space-y-4 border-t border-silver pt-6 text-sm leading-relaxed text-slate-700">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-silver bg-slate-50 p-4 text-xs text-slate-600">
            <strong>Marketplace Notice:</strong> When purchasing SWORD ENTERPRISE LLC products through our official eBay store or other authorized marketplaces, the applicable marketplace terms, shipping policies, buyer protections, and return/refund rules govern those transactions.
          </div>
        </article>
      </div>
    </main>
  );
}
