import Link from 'next/link';
import { BusinessConfig } from '@/config/business';
import { BrandLogo } from '@/components/Logo';

interface MarketplaceItem {
  id: string;
  platform: string;
  displayName: string;
  storeUrl: string | null;
}

export function SiteFooter({
  business,
  marketplaces
}: {
  business: BusinessConfig;
  marketplaces: MarketplaceItem[];
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Column 1: Business Information */}
        <div className="space-y-3">
          <BrandLogo light />
          <p className="text-sm text-slate-300 pt-1">
            {business.legalName} &middot; {business.country}
          </p>
          <p className="text-xs leading-relaxed text-slate-400">
            {business.businessAddress
              ? business.businessAddress
              : 'Business Address: [Pending Owner Verification]'}
          </p>
          <p className="text-xs text-slate-400">
            Email:{' '}
            <a href={`mailto:${business.businessEmail}`} className="text-slate-200 hover:underline">
              {business.businessEmail}
            </a>
          </p>
          {business.businessPhone && (
            <p className="text-xs text-slate-400">Phone: {business.businessPhone}</p>
          )}
          <div className="pt-1 flex flex-wrap gap-2">
            {marketplaces.map(
              (mp) =>
                mp.storeUrl && (
                  <a
                    key={mp.id}
                    href={mp.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-blue-500 hover:text-white"
                  >
                    {mp.displayName} &nearr;
                  </a>
                )
            )}
          </div>
        </div>

        {/* Column 2: Company */}
        <div>
          <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-white mb-4">
            Company
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-white transition-colors">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/faqs" className="hover:text-white transition-colors">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Customer Support */}
        <div>
          <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-white mb-4">
            Customer Support
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/shipping-policy" className="hover:text-white transition-colors">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link href="/return-policy" className="hover:text-white transition-colors">
                Return &amp; Refund Policy
              </Link>
            </li>
            <li>
              <Link href="/payment-policy" className="hover:text-white transition-colors">
                Payment Policy
              </Link>
            </li>
            {business.customerAccountsEnabled && (
              <li>
                <Link href="/account" className="hover:text-white transition-colors">
                  Order Tracking
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Column 4: Legal */}
        <div>
          <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-white mb-4">
            Legal
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link href="/cookie-policy" className="hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {currentYear} {business.legalName}. All rights reserved.</p>
          <p>{business.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
