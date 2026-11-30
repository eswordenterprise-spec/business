'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { BrandLogo } from '@/components/Logo';
import { useCart } from '@/components/CartContext';

interface CategoryNavItem {
  id: string;
  name: string;
  slug: string;
}

export function SiteHeader({
  categories,
  tagline
}: {
  categories: CategoryNavItem[];
  tagline: string;
}) {
  const router = useRouter();
  const { totalCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-silver/70 bg-white/95 backdrop-blur-md">
      <div className="bg-navy text-slate-200 text-xs py-2 px-4 text-center">
        <span>{tagline} &nbsp;&middot;&nbsp; Official Storefront for SWORD ENTERPRISE LLC (USD)</span>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-charcoal hover:bg-slate-100 lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <BrandLogo />
        </div>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-charcoal" aria-label="Primary navigation">
          <Link href="/" className="hover:text-royal transition-colors">
            Home
          </Link>
          <Link href="/shop" className="hover:text-royal transition-colors">
            Shop
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setCatOpen(true)}
            onMouseLeave={() => setCatOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 hover:text-royal transition-colors"
              aria-expanded={catOpen}
            >
              Categories
              <ChevronDown className="h-4 w-4" />
            </button>
            {catOpen && (
              <div className="absolute left-0 top-full pt-2 w-64">
                <div className="rounded-xl border border-silver bg-white p-2 shadow-lg">
                  {categories.length > 0 ? (
                    categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                        className="block rounded-lg px-3 py-2 text-sm text-charcoal hover:bg-slate-50 hover:text-royal"
                        onClick={() => setCatOpen(false)}
                      >
                        {cat.name}
                      </Link>
                    ))
                  ) : (
                    <div className="px-3 py-2 text-xs text-slate-500">
                      Categories appear automatically when products are published.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <Link href="/about" className="hover:text-royal transition-colors">
            About Us
          </Link>
          <Link href="/faqs" className="hover:text-royal transition-colors">
            FAQs
          </Link>
          <Link href="/contact" className="hover:text-royal transition-colors">
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-charcoal hover:bg-slate-100"
            aria-label="Toggle product search"
          >
            <Search className="h-5 w-5" />
          </button>

          <Link
            href="/cart"
            className="inline-flex items-center gap-2 rounded-lg border border-silver bg-white px-3 py-1.5 text-sm font-medium text-navy hover:border-royal hover:text-royal transition-colors"
            aria-label="Shopping Cart"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-navy px-1.5 py-0.5 text-[11px] font-semibold text-white">
              {totalCount}
            </span>
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-silver/70 bg-slate-50">
          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8"
          >
            <Search className="h-4 w-4 text-slate-400 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cables, adapters, connectors..."
              className="w-full bg-transparent text-sm text-navy placeholder:text-slate-400 focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="rounded-lg bg-royal px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {mobileOpen && (
        <div className="border-t border-silver bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-charcoal">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <Link href="/shop" onClick={() => setMobileOpen(false)}>
              Shop
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                className="pl-3 text-slate-600"
                onClick={() => setMobileOpen(false)}
              >
                &bull; {cat.name}
              </Link>
            ))}
            <Link href="/about" onClick={() => setMobileOpen(false)}>
              About Us
            </Link>
            <Link href="/faqs" onClick={() => setMobileOpen(false)}>
              FAQs
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
