import type { Metadata } from 'next';
import { Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { getBusinessConfig } from '@/lib/storefront';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact SWORD ENTERPRISE LLC for customer support, product questions, and business inquiries.'
};

export const dynamic = 'force-dynamic';

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const sp = await searchParams;
  const business = await getBusinessConfig();

  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="border-b border-silver pb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-royal">
          Get in Touch
        </span>
        <h1 className="mt-2 font-heading text-3xl font-bold text-navy">Contact Us</h1>
        <p className="mt-2 text-sm text-slate-600">
          Reach out to {business.legalName} regarding products, marketplace orders, or business inquiries.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-silver bg-slate-50 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-5 w-5 text-royal shrink-0" />
              <div>
                <h2 className="font-heading text-sm font-semibold text-navy">Legal Business Name</h2>
                <p className="text-sm text-slate-600">{business.legalName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-royal shrink-0" />
              <div>
                <h2 className="font-heading text-sm font-semibold text-navy">Business Address</h2>
                <p className="text-sm text-slate-600">
                  {business.businessAddress || '[Pending Owner Verification — Configurable in Admin Settings]'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-royal shrink-0" />
              <div>
                <h2 className="font-heading text-sm font-semibold text-navy">Email Addresses</h2>
                <p className="text-sm text-slate-600">
                  Business:{' '}
                  <a href={`mailto:${business.businessEmail}`} className="text-royal hover:underline">
                    {business.businessEmail}
                  </a>
                  <br />
                  Support:{' '}
                  <a href={`mailto:${business.supportEmail}`} className="text-royal hover:underline">
                    {business.supportEmail}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-royal shrink-0" />
              <div>
                <h2 className="font-heading text-sm font-semibold text-navy">Phone Number</h2>
                <p className="text-sm text-slate-600">
                  {business.businessPhone || '[Pending Owner Verification — Configurable in Admin Settings]'}
                </p>
              </div>
            </div>

            {business.businessHours && (
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-royal shrink-0" />
                <div>
                  <h2 className="font-heading text-sm font-semibold text-navy">Business Hours</h2>
                  <p className="text-sm text-slate-600">{business.businessHours}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-silver bg-white p-8 lg:col-span-3">
          <h2 className="font-heading text-xl font-bold text-navy mb-2">Send an Inquiry</h2>
          <p className="text-sm text-slate-600 mb-6">
            Your message is validated on the server and delivered to our support mailbox.
          </p>
          <ContactForm initialSubject={sp.subject || ''} />
        </div>
      </div>
    </main>
  );
}
