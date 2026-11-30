'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, MessageSquare, ShoppingCart } from 'lucide-react';
import { useCart } from '@/components/CartContext';

export function ProductDetailActions({
  productId,
  slug,
  name,
  priceCents,
  images,
  ebayUrl
}: {
  productId: string;
  slug: string;
  name: string;
  priceCents: number;
  images: string[];
  ebayUrl: string;
}) {
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(images[0] || '/images/aux-to-rca-cable.svg');
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAdd = () => {
    addItem(
      {
        productId,
        slug,
        name,
        priceCents,
        image: images[0] || '/images/aux-to-rca-cable.svg',
        ebayUrl
      },
      qty
    );
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Gallery */}
      <div className="space-y-3">
        <div className="aspect-square overflow-hidden rounded-2xl border border-silver bg-slate-50">
          <img
            src={activeImage}
            alt={name}
            className="h-full w-full object-cover"
          />
        </div>
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImage(img)}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-slate-50 p-1 ${
                  activeImage === img ? 'border-royal ring-2 ring-royal/20' : 'border-silver'
                }`}
              >
                <img src={img} alt={`${name} view ${idx + 1}`} className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Purchase Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center rounded-lg border border-silver bg-white">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-3 py-2 text-sm font-semibold text-charcoal hover:bg-slate-50"
            aria-label="Decrease quantity"
          >
            &minus;
          </button>
          <span className="min-w-[36px] text-center text-sm font-semibold text-navy">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="px-3 py-2 text-sm font-semibold text-charcoal hover:bg-slate-50"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-2 rounded-lg border border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50"
        >
          <ShoppingCart className="h-4 w-4" />
          {addedFeedback ? 'Added to Cart' : 'Add to Cart'}
        </button>

        <a
          href={ebayUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-royal px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Buy on eBay
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <div>
        <Link
          href={`/contact?subject=${encodeURIComponent(`Product Inquiry: ${name}`)}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal hover:underline"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Ask a question about this product
        </Link>
      </div>
    </div>
  );
}
