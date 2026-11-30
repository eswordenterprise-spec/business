'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, Plus, Save, Trash2, Upload } from 'lucide-react';
import { formatUsd } from '@/config/business';

type AdminTab =
  | 'products'
  | 'categories'
  | 'inquiries'
  | 'orders'
  | 'business'
  | 'marketplaces'
  | 'policies'
  | 'gateway';

interface AdminOverviewData {
  products: Array<{
    id: string;
    name: string;
    slug: string;
    sku: string | null;
    priceCents: number;
    status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
    availability: string;
    stockQuantity: number | null;
    isFeatured: boolean;
    shortDescription: string;
    description: string;
    images: string[];
    features: string[];
    specifications: Record<string, string>;
    ebayUrl: string | null;
    verificationNote: string | null;
    categoryId: string;
    category: { name: string };
  }>;
  categories: Array<{
    id: string;
    name: string;
    slug: string;
    description: string | null;
    sortOrder: number;
    isActive: boolean;
  }>;
  inquiries: Array<{
    id: string;
    fullName: string;
    email: string;
    subject: string;
    message: string;
    status: 'NEW' | 'IN_REVIEW' | 'REPLIED' | 'CLOSED';
    emailDelivered: boolean;
    createdAt: string;
  }>;
  orders: Array<{
    id: string;
    orderNumber: string;
    customerName: string;
    customerEmail: string;
    totalCents: number;
    status: string;
    createdAt: string;
  }>;
  marketplaces: Array<{
    id: string;
    platform: string;
    displayName: string;
    storeUrl: string | null;
    isEnabled: boolean;
    description: string | null;
  }>;
  policies: Array<{
    id: string;
    slug: string;
    title: string;
    summary: string | null;
    content: string;
    needsReview: boolean;
  }>;
  settings: Array<{ key: string; value: Record<string, unknown> }>;
  gatewayStatus: {
    directCheckoutEnabled: boolean;
    customerAccountsEnabled: boolean;
    airwallexConfigured: boolean;
    airwallexEnv: string;
  };
}

export function AdminDashboardClient({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>('products');
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);

  // Product editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pName, setPName] = useState('');
  const [pSlug, setPSlug] = useState('');
  const [pPrice, setPPrice] = useState('12.99');
  const [pCatId, setPCatId] = useState('');
  const [pStatus, setPStatus] = useState<'DRAFT' | 'PUBLISHED' | 'ARCHIVED'>('DRAFT');
  const [pFeatured, setPFeatured] = useState(false);
  const [pShort, setPShort] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pImageUrl, setPImageUrl] = useState('/images/aux-to-rca-cable.svg');
  const [pEbayUrl, setPEbayUrl] = useState('https://www.ebay.com/usr/sword-enterprise-llc');

  // Business form state
  const [bizForm, setBizForm] = useState({
    legalName: 'SWORD ENTERPRISE LLC',
    brandName: 'SWORD ENTERPRISE',
    tagline: 'Smart Connections. Reliable Technology.',
    domain: 'swordenterprise.com',
    businessEmail: 'info@swordenterprise.com',
    supportEmail: 'support@swordenterprise.com',
    businessAddress: '',
    businessPhone: '',
    businessHours: ''
  });

  // Category creation state
  const [catName, setCatName] = useState('');
  const [catSlug, setCatSlug] = useState('');

  const loadOverview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview');
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      const json = (await res.json()) as AdminOverviewData;
      setData(json);
      if (json.categories[0] && !pCatId) setPCatId(json.categories[0].id);
      const biz = json.settings.find((s) => s.key === 'business')?.value;
      if (biz) {
        setBizForm((prev) => ({ ...prev, ...(biz as typeof prev) }));
      }
    } finally {
      setLoading(false);
    }
  }, [pCatId, router]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const json = (await res.json()) as { url?: string; error?: string };
    if (res.ok && json.url) {
      setPImageUrl(json.url);
      setNotice(`Uploaded image: ${json.url}`);
    } else {
      setNotice(json.error || 'Upload failed.');
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: editingId || undefined,
        name: pName,
        slug: pSlug,
        categoryId: pCatId,
        priceCents: Math.round(Number(pPrice) * 100),
        status: pStatus,
        availability: pStatus === 'PUBLISHED' ? 'MARKETPLACE_ONLY' : 'PENDING_VERIFICATION',
        isFeatured: pFeatured,
        shortDescription: pShort,
        description: pDesc,
        images: pImageUrl ? [pImageUrl] : [],
        features: [],
        specifications: {},
        ebayUrl: pEbayUrl
      })
    });
    const json = (await res.json()) as { error?: string };
    if (!res.ok) {
      setNotice(json.error || 'Failed to save product.');
      return;
    }
    setNotice('Product saved.');
    setEditingId(null);
    setPName('');
    setPSlug('');
    setPShort('');
    setPDesc('');
    loadOverview();
  };

  const startEditProduct = (p: AdminOverviewData['products'][number]) => {
    setEditingId(p.id);
    setPName(p.name);
    setPSlug(p.slug);
    setPPrice((p.priceCents / 100).toFixed(2));
    setPCatId(p.categoryId);
    setPStatus(p.status);
    setPFeatured(p.isFeatured);
    setPShort(p.shortDescription);
    setPDesc(p.description);
    setPImageUrl(p.images[0] || '');
    setPEbayUrl(p.ebayUrl || '');
  };

  const handleDeleteProduct = async (id: string) => {
    await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    setNotice('Product deleted.');
    loadOverview();
  };

  const handleSaveBusiness = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'business', data: bizForm })
    });
    setNotice(res.ok ? 'Business information saved.' : 'Failed to save business settings.');
    loadOverview();
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: catName, slug: catSlug, isActive: true, sortOrder: 10 })
    });
    if (res.ok) {
      setCatName('');
      setCatSlug('');
      setNotice('Category saved.');
      loadOverview();
    }
  };

  const handleSaveMarketplace = async (mp: AdminOverviewData['marketplaces'][number]) => {
    const res = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'marketplace', data: mp })
    });
    setNotice(res.ok ? `Updated ${mp.displayName}.` : 'Failed to update marketplace.');
    loadOverview();
  };

  const handleSavePolicy = async (policy: AdminOverviewData['policies'][number]) => {
    const res = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'policy', data: policy })
    });
    setNotice(res.ok ? `Saved ${policy.title}.` : 'Failed to save policy.');
    loadOverview();
  };

  const handleInquiryStatus = async (id: string, status: string) => {
    await fetch('/api/admin/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status })
    });
    loadOverview();
  };

  if (loading || !data) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-14 text-sm text-slate-600">
        Loading SWORD ENTERPRISE Admin Dashboard...
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-silver pb-5">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">
            SWORD ENTERPRISE LLC &mdash; Admin Console
          </h1>
          <p className="text-xs text-slate-500">Signed in as {adminEmail}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-silver px-3.5 py-2 text-xs font-semibold text-navy hover:bg-slate-50"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      {notice && (
        <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-medium text-navy">
          {notice}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            ['products', `Products (${data.products.length})`],
            ['categories', `Categories (${data.categories.length})`],
            ['inquiries', `Inquiries (${data.inquiries.length})`],
            ['orders', `Orders (${data.orders.length})`],
            ['business', 'Business & SEO'],
            ['marketplaces', 'Marketplaces'],
            ['policies', 'Legal Policies'],
            ['gateway', 'Payment Gateway']
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              tab === key ? 'bg-navy text-white' : 'border border-silver bg-white text-charcoal hover:border-royal'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {tab === 'products' && (
          <div className="grid gap-8 lg:grid-cols-5">
            <form
              onSubmit={handleSaveProduct}
              className="space-y-3 rounded-2xl border border-silver bg-slate-50 p-5 lg:col-span-2"
            >
              <h2 className="font-heading text-base font-bold text-navy flex items-center gap-1.5">
                <Plus className="h-4 w-4 text-royal" />
                {editingId ? 'Edit Product' : 'Add / Update Product'}
              </h2>
              <input
                type="text"
                required
                placeholder="Product Name"
                value={pName}
                onChange={(e) => setPName(e.target.value)}
                className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="url-slug"
                value={pSlug}
                onChange={(e) => setPSlug(e.target.value)}
                className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="Price USD"
                  value={pPrice}
                  onChange={(e) => setPPrice(e.target.value)}
                  className="rounded-lg border border-silver bg-white px-3 py-2 text-sm"
                />
                <select
                  value={pStatus}
                  onChange={(e) => setPStatus(e.target.value as 'DRAFT' | 'PUBLISHED' | 'ARCHIVED')}
                  className="rounded-lg border border-silver bg-white px-3 py-2 text-sm"
                >
                  <option value="DRAFT">DRAFT</option>
                  <option value="PUBLISHED">PUBLISHED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </div>
              <select
                value={pCatId}
                onChange={(e) => setPCatId(e.target.value)}
                className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
              >
                {data.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Image URL or upload below"
                value={pImageUrl}
                onChange={(e) => setPImageUrl(e.target.value)}
                className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-silver bg-white px-3 py-1.5 text-xs font-medium text-navy hover:bg-slate-100">
                <Upload className="h-3.5 w-3.5 text-royal" />
                Upload Authorized Image (JPEG/PNG/WebP)
                <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleImageUpload} />
              </label>
              <input
                type="url"
                placeholder="Official eBay Listing URL"
                value={pEbayUrl}
                onChange={(e) => setPEbayUrl(e.target.value)}
                className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                required
                placeholder="Short description"
                value={pShort}
                onChange={(e) => setPShort(e.target.value)}
                className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                required
                placeholder="Full product description"
                value={pDesc}
                onChange={(e) => setPDesc(e.target.value)}
                className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
              />
              <label className="flex items-center gap-2 text-xs text-charcoal">
                <input
                  type="checkbox"
                  checked={pFeatured}
                  onChange={(e) => setPFeatured(e.target.checked)}
                />
                Feature on Homepage
              </label>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-royal px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Save className="h-4 w-4" />
                Save Product
              </button>
            </form>

            <div className="space-y-3 lg:col-span-3">
              {data.products.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-silver bg-white p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-sm font-bold text-navy">{p.name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          p.status === 'PUBLISHED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {p.category.name} &middot; {formatUsd(p.priceCents)} USD
                    </p>
                    {p.verificationNote && (
                      <p className="mt-1 text-xs text-amber-700">{p.verificationNote}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => startEditProduct(p)}
                      className="rounded-lg border border-silver px-3 py-1.5 text-xs font-semibold text-navy hover:border-royal"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(p.id)}
                      className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      aria-label="Delete product"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'categories' && (
          <div className="grid gap-6 md:grid-cols-2">
            <form onSubmit={handleSaveCategory} className="space-y-3 rounded-2xl border border-silver bg-slate-50 p-5 h-fit">
              <h2 className="font-heading text-base font-bold text-navy">Add Category</h2>
              <input
                type="text"
                required
                placeholder="Category Name"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="category-slug"
                value={catSlug}
                onChange={(e) => setCatSlug(e.target.value)}
                className="w-full rounded-lg border border-silver bg-white px-3 py-2 text-sm"
              />
              <button type="submit" className="rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white">
                Add Category
              </button>
            </form>
            <div className="space-y-2">
              {data.categories.map((c) => (
                <div key={c.id} className="rounded-xl border border-silver bg-white p-4">
                  <strong className="text-sm text-navy">{c.name}</strong>
                  <p className="text-xs text-slate-500">/{c.slug}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'inquiries' && (
          <div className="space-y-3">
            {data.inquiries.length === 0 ? (
              <p className="text-sm text-slate-600">No customer inquiries yet.</p>
            ) : (
              data.inquiries.map((inq) => (
                <div key={inq.id} className="rounded-xl border border-silver bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <strong className="text-sm text-navy">{inq.subject}</strong>
                      <p className="text-xs text-slate-500">
                        {inq.fullName} &lt;{inq.email}&gt; &middot; Email Delivered:{' '}
                        {inq.emailDelivered ? 'Yes' : 'No'}
                      </p>
                    </div>
                    <select
                      value={inq.status}
                      onChange={(e) => handleInquiryStatus(inq.id, e.target.value)}
                      className="rounded-lg border border-silver px-2.5 py-1 text-xs font-semibold"
                    >
                      <option value="NEW">NEW</option>
                      <option value="IN_REVIEW">IN_REVIEW</option>
                      <option value="REPLIED">REPLIED</option>
                      <option value="CLOSED">CLOSED</option>
                    </select>
                  </div>
                  <p className="mt-3 text-sm text-slate-700">{inq.message}</p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-3">
            {data.orders.length === 0 ? (
              <p className="text-sm text-slate-600">
                No direct website orders yet. Storefront is operating in eBay Marketplace Mode.
              </p>
            ) : (
              data.orders.map((o) => (
                <div key={o.id} className="rounded-xl border border-silver bg-white p-4 flex justify-between">
                  <div>
                    <strong className="text-sm text-navy">{o.orderNumber}</strong>
                    <p className="text-xs text-slate-500">
                      {o.customerName} ({o.customerEmail})
                    </p>
                  </div>
                  <div className="text-right">
                    <strong className="text-sm text-navy">{formatUsd(o.totalCents)}</strong>
                    <p className="text-xs text-royal">{o.status}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'business' && (
          <form onSubmit={handleSaveBusiness} className="max-w-2xl space-y-4 rounded-2xl border border-silver bg-white p-6">
            <h2 className="font-heading text-lg font-bold text-navy">Business &amp; Contact Settings</h2>
            {(
              [
                ['legalName', 'Legal Business Name'],
                ['brandName', 'Brand Name'],
                ['tagline', 'Tagline'],
                ['domain', 'Domain'],
                ['businessEmail', 'Business Email'],
                ['supportEmail', 'Customer Support Email'],
                ['businessAddress', 'Verified US Business Address'],
                ['businessPhone', 'Verified Business Phone'],
                ['businessHours', 'Business Hours']
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-navy mb-1">{label}</label>
                <input
                  type="text"
                  value={bizForm[key]}
                  onChange={(e) => setBizForm((prev) => ({ ...prev, [key]: e.target.value }))}
                  className="w-full rounded-lg border border-silver px-3 py-2 text-sm"
                />
              </div>
            ))}
            <button type="submit" className="rounded-lg bg-royal px-5 py-2.5 text-sm font-semibold text-white">
              Save Business Information
            </button>
          </form>
        )}

        {tab === 'marketplaces' && (
          <div className="space-y-4 max-w-2xl">
            {data.marketplaces.map((mp) => (
              <div key={mp.id} className="rounded-2xl border border-silver bg-white p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <strong className="font-heading text-base text-navy">{mp.displayName}</strong>
                  <label className="flex items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={mp.isEnabled}
                      onChange={(e) => {
                        mp.isEnabled = e.target.checked;
                        setData({ ...data });
                      }}
                    />
                    Display Publicly
                  </label>
                </div>
                <input
                  type="url"
                  placeholder="https://..."
                  value={mp.storeUrl || ''}
                  onChange={(e) => {
                    mp.storeUrl = e.target.value;
                    setData({ ...data });
                  }}
                  className="w-full rounded-lg border border-silver px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => handleSaveMarketplace(mp)}
                  className="rounded-lg bg-navy px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Save Marketplace Link
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'policies' && (
          <div className="space-y-5">
            {data.policies.map((pol) => (
              <div key={pol.id} className="rounded-2xl border border-silver bg-white p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-bold text-navy">{pol.title}</h3>
                  <label className="flex items-center gap-2 text-xs font-medium text-amber-800">
                    <input
                      type="checkbox"
                      checked={pol.needsReview}
                      onChange={(e) => {
                        pol.needsReview = e.target.checked;
                        setData({ ...data });
                      }}
                    />
                    Flagged for Owner Review
                  </label>
                </div>
                <textarea
                  rows={4}
                  value={pol.content}
                  onChange={(e) => {
                    pol.content = e.target.value;
                    setData({ ...data });
                  }}
                  className="w-full rounded-lg border border-silver px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => handleSavePolicy(pol)}
                  className="rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white"
                >
                  Save Policy Document
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'gateway' && (
          <div className="max-w-2xl rounded-2xl border border-silver bg-white p-6 space-y-3 text-sm">
            <h2 className="font-heading text-lg font-bold text-navy">
              Payment Gateway &amp; Feature Flags
            </h2>
            <p>
              <strong>Direct Checkout Enabled:</strong>{' '}
              {data.gatewayStatus.directCheckoutEnabled ? 'Yes' : 'No (Marketplace Mode)'}
            </p>
            <p>
              <strong>Customer Accounts Enabled:</strong>{' '}
              {data.gatewayStatus.customerAccountsEnabled ? 'Yes' : 'No'}
            </p>
            <p>
              <strong>Airwallex Credentials Configured:</strong>{' '}
              {data.gatewayStatus.airwallexConfigured ? 'Configured' : 'Not Configured'}
            </p>
            <p>
              <strong>Airwallex Environment:</strong> {data.gatewayStatus.airwallexEnv}
            </p>
            <p className="text-xs text-slate-500 pt-2">
              Toggle <code>NEXT_PUBLIC_DIRECT_CHECKOUT_ENABLED</code> and Airwallex credentials via environment variables once payment processing approval is completed.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
