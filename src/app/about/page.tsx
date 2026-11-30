import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { getBusinessConfig } from '@/lib/storefront';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about SWORD ENTERPRISE LLC — a US-registered online retail business specializing in consumer electronics and connectivity accessories.'
};

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const business = await getBusinessConfig();

  const values = [
    'Integrity',
    'Transparency',
    'Customer Satisfaction',
    'Product Quality',
    'Continuous Improvement'
  ];

  return (
    <main className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="border-b border-silver pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-royal">
          Company Profile
        </span>
        <h1 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
          About SWORD ENTERPRISE LLC
        </h1>
      </div>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-600">
        <p>
          <strong className="text-navy">{business.legalName}</strong> is a United States-registered online retail business specializing in consumer electronics, audio-video accessories, and connectivity products.
        </p>
        <p>
          Our business focuses on offering practical products that meet everyday customer needs through online retail channels.
        </p>
        <p>
          We are committed to transparent product information, responsible business practices, and customer satisfaction.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-silver bg-slate-50 p-7">
          <h2 className="font-heading text-xl font-bold text-navy">Our Mission</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            To provide practical and accessible electronic accessories while maintaining a convenient and reliable online shopping experience.
          </p>
        </section>

        <section className="rounded-2xl border border-silver bg-slate-50 p-7">
          <h2 className="font-heading text-xl font-bold text-navy">Our Vision</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            To develop a trusted online retail brand serving customers through established e-commerce platforms and digital sales channels.
          </p>
        </section>
      </div>

      <section className="mt-12 rounded-2xl border border-silver bg-white p-8">
        <h2 className="font-heading text-xl font-bold text-navy">Our Values</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((val) => (
            <div
              key={val}
              className="flex items-center gap-3 rounded-xl border border-silver/80 bg-slate-50 px-4 py-3"
            >
              <ShieldCheck className="h-5 w-5 shrink-0 text-royal" />
              <span className="font-heading text-sm font-semibold text-navy">{val}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/shop"
          className="rounded-lg bg-royal px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Browse Catalog
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-silver px-5 py-2.5 text-sm font-semibold text-navy hover:border-navy"
        >
          Contact SWORD ENTERPRISE LLC
        </Link>
      </div>
    </main>
  );
}
