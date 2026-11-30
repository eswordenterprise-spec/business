import type { Metadata } from 'next';
import Link from 'next/link';
import { getBusinessConfig } from '@/lib/storefront';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers about ordering from SWORD ENTERPRISE LLC, eBay storefront purchases, USD pricing, shipping, returns, and support.'
};

export const dynamic = 'force-dynamic';

export default async function FaqsPage() {
  const business = await getBusinessConfig();

  const faqs = [
    {
      q: 'How do I purchase products from SWORD ENTERPRISE LLC?',
      a: `We currently operate in Marketplace Storefront Mode. You can browse product specifications on this website and click "Buy on eBay" to complete checkout securely through our official eBay store (${business.ebayStoreUrl}).`
    },
    {
      q: 'What currency are prices listed in?',
      a: 'All product prices on swordenterprise.com are listed in United States Dollars (USD).'
    },
    {
      q: 'Why is a product showing pending verification or limited specifications?',
      a: 'We only publish verified connector types, cable lengths, and stock status once confirmed against our active marketplace listings. Any unconfirmed item remains in draft review in our catalog system.'
    },
    {
      q: 'Which shipping and return policies apply to my purchase?',
      a: 'For orders placed on our official eBay storefront, the shipping handling time, carrier options, and return/refund terms on that eBay listing and eBay Buyer Protection apply. See our Shipping Policy and Return Policy pages for full details.'
    },
    {
      q: 'How can I contact customer support?',
      a: `You can reach our team via our Contact Us page or by emailing ${business.supportEmail}.`
    }
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="border-b border-silver pb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-royal">Support</span>
        <h1 className="mt-2 font-heading text-3xl font-bold text-navy">Frequently Asked Questions</h1>
      </div>

      <div className="mt-8 space-y-4">
        {faqs.map((item) => (
          <div key={item.q} className="rounded-2xl border border-silver bg-white p-6">
            <h2 className="font-heading text-base font-semibold text-navy">{item.q}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-silver bg-slate-50 p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-heading text-base font-semibold text-navy">Need additional help?</h3>
          <p className="text-sm text-slate-600">Submit an inquiry directly to our support team.</p>
        </div>
        <Link
          href="/contact"
          className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-royal"
        >
          Contact Us
        </Link>
      </div>
    </main>
  );
}
