'use client';

import React, { useRef } from 'react';
import { Search } from 'lucide-react';

interface CategoryOption {
  id: string;
  name: string;
  slug: string;
  _count: { products: number };
}

export function ShopFilterForm({
  q,
  categorySlug,
  minPrice,
  maxPrice,
  sort,
  categories
}: {
  q: string;
  categorySlug: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
  categories: CategoryOption[];
}) {
  const formRef = useRef<HTMLFormElement>(null);

  const submitNow = () => {
    formRef.current?.requestSubmit();
  };

  return (
    <form
      ref={formRef}
      method="GET"
      action="/shop"
      className="mt-6 grid gap-3 rounded-2xl border border-silver bg-slate-50 p-4 md:grid-cols-5"
    >
      <div className="relative md:col-span-2">
        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search products..."
          className="w-full rounded-lg border border-silver bg-white py-2 pl-9 pr-3 text-sm text-navy focus:border-royal focus:outline-none"
        />
      </div>

      <select
        name="category"
        defaultValue={categorySlug}
        onChange={submitNow}
        className="rounded-lg border border-silver bg-white px-3 py-2 text-sm text-navy focus:border-royal focus:outline-none"
        aria-label="Filter by category"
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.slug}>
            {c.name} ({c._count.products})
          </option>
        ))}
      </select>

      <div className="flex gap-2">
        <input
          type="number"
          name="minPrice"
          min="0"
          step="0.01"
          defaultValue={minPrice}
          placeholder="Min $"
          className="w-1/2 rounded-lg border border-silver bg-white px-2.5 py-2 text-sm text-navy focus:border-royal focus:outline-none"
          aria-label="Minimum price USD"
        />
        <input
          type="number"
          name="maxPrice"
          min="0"
          step="0.01"
          defaultValue={maxPrice}
          placeholder="Max $"
          className="w-1/2 rounded-lg border border-silver bg-white px-2.5 py-2 text-sm text-navy focus:border-royal focus:outline-none"
          aria-label="Maximum price USD"
        />
      </div>

      <div className="flex gap-2">
        <select
          name="sort"
          defaultValue={sort}
          onChange={submitNow}
          className="flex-1 rounded-lg border border-silver bg-white px-3 py-2 text-sm text-navy focus:border-royal focus:outline-none"
          aria-label="Sort products"
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
        <button
          type="submit"
          className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-royal"
        >
          Apply
        </button>
      </div>
    </form>
  );
}
