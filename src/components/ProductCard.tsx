'use client';

import React from 'react';
import Link from 'next/link';
import { ExternalLink, ShoppingCart } from 'lucide-react';
import { PublicProduct } from '@/lib/storefront';
import { formatUsd } from '@/config/business';
import { useCart } from '@/components/CartContext';

export function ProductCard({
  product,
  fallbackEbayUrl
}: {
  product: PublicProduct;
  fallbackEbayUrl: string;
}) {
  const { addItem } = useCart();
  const primaryImage = product.images[0] || '/images/aux-to-rca-cable.svg';
  const ebayHref = product.ebayUrl || fallbackEbayUrl;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-silver bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-slate-50 border-b border-slate-100"
      >
        <img
          src={primaryImage}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-medium text-royal">{product.category.name}</span>
        <Link href={`/products/${product.slug}`} className="mt-1 hover:underline">
          <h3 className="font-heading text-base font-semibold text-navy line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-heading text-lg font-bold text-navy">
            {formatUsd(product.priceCents)} <span className="text-xs font-normal text-slate-500">USD</span>
          </span>
          <button
            type="button"
            onClick={() =>
              addItem({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                priceCents: product.priceCents,
                image: primaryImage,
                ebayUrl: ebayHref
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-silver px-2.5 py-1.5 text-xs font-medium text-charcoal hover:border-royal hover:text-royal"
            title="Add to Cart"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center justify-center rounded-lg border border-silver px-3 py-2 text-xs font-semibold text-navy hover:bg-slate-50"
          >
            View Product
          </Link>
          <a
            href={ebayHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-royal px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Buy on eBay
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </article>
  );
}
