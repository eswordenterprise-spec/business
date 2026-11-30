# SWORD ENTERPRISE LLC — E-Commerce Platform

Production Next.js (App Router), TypeScript, Tailwind CSS, and PostgreSQL (Prisma) e-commerce platform for **SWORD ENTERPRISE LLC** (`swordenterprise.com`), specializing in consumer electronics, audio-video cables, and connectivity accessories.

---

## 1. Architecture Summary

- **Framework:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons
- **Database:** PostgreSQL via Prisma ORM (`prisma/schema.prisma`)
- **Initial Storefront Mode:** Marketplace Storefront Mode (`NEXT_PUBLIC_DIRECT_CHECKOUT_ENABLED=false`) directing purchases to the official eBay store (`https://www.ebay.com/usr/sword-enterprise-llc`), with modular Airwallex PaymentIntent + webhook support ready to activate upon approval
- **Security:** HTTP-only HMAC-SHA256 admin session cookies, `scrypt` password hashing, Zod request validation, API rate limiting, origin checks, honeypot spam protection, and security headers in `next.config.ts`

---

## 2. Local Installation Instructions

> Requires **Node.js 20 LTS+** and a **PostgreSQL** database (local PostgreSQL, Neon, Supabase, or Vercel Postgres).

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env

# 3. Generate a strong AUTH_SECRET (64 hex chars) and Admin password hash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
npm run admin:hash -- "YourStrongAdminPassword123!"
```

Paste the generated `AUTH_SECRET` and `ADMIN_PASSWORD_HASH` into `.env`, along with your `DATABASE_URL` and SMTP credentials.

---

## 3. Database Setup & Initial Seed

```bash
# Push schema or run migrations
npm run db:migrate

# Seed the 6 electronics categories, initial DRAFT product, eBay marketplace link, and editable legal policies
npm run db:seed
```

The seed script creates **3.5mm AUX to 2 RCA Audio Video Cable (`$12.99 USD`)** in `DRAFT` status so the business owner can verify cable length, materials, compatibility, stock, and upload an authorized photograph before publishing.

---

## 4. Admin Dashboard Setup

1. Ensure `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, and `AUTH_SECRET` are set in `.env`.
2. Visit `/admin/login` and sign in.
3. In the Admin Console (`/admin`):
   - **Business & SEO:** Enter your verified US business address, phone number, and business hours.
   - **Products:** Upload authorized product images, verify technical specifications, and change product status from `DRAFT` to `PUBLISHED` when ready.
   - **Legal Policies:** Review and customize all 6 policy pages and uncheck `Flagged for Owner Review` once finalized.
   - **Marketplaces:** Enable Temu or other marketplaces only after adding a valid customer-facing storefront URL.

---

## 5. Deployment on Vercel

1. Push this repository to GitHub/GitLab.
2. Import the project into **Vercel**.
3. Configure all environment variables from `.env.example` in **Vercel Project Settings -> Environment Variables**.
4. Set Build Command to `npm run build` (which runs `prisma generate && next build`).
5. Run `npx prisma migrate deploy` and `npm run db:seed` against your production PostgreSQL database.

---

## 6. Domain, DNS & SSL Configuration (`swordenterprise.com`)

1. In **Vercel -> Project Settings -> Domains**, add `swordenterprise.com` and `www.swordenterprise.com`.
2. At your domain registrar, configure DNS records provided by Vercel:
   - `A` record for `@` -> `76.76.21.21` (or current Vercel Apex IP shown in dashboard)
   - `CNAME` record for `www` -> `cname.vercel-dns.com`
3. Wait for DNS propagation; Vercel automatically provisions and renews **Let's Encrypt SSL/TLS certificates** (HTTPS).
4. Set `NEXT_PUBLIC_SITE_URL="https://swordenterprise.com"` in production environment variables.

---

## 7. Business Email Configuration (`info@swordenterprise.com` / `support@swordenterprise.com`)

1. Set up a business email provider (Google Workspace, Microsoft 365, Zoho Mail, or Proton Mail).
2. Add your provider's **MX**, **SPF (`TXT`)**, **DKIM**, and **DMARC** DNS records at your registrar.
3. Enter your SMTP server credentials (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`, `INQUIRY_RECIPIENT_EMAIL`) in `.env` / Vercel so `/contact` inquiries deliver reliably.

---

## 8. Airwallex Payment Integration Guide

1. Keep `NEXT_PUBLIC_DIRECT_CHECKOUT_ENABLED="false"` while operating in eBay Marketplace Mode.
2. Once your Airwallex business account is approved:
   - Test in sandbox (`AIRWALLEX_ENV="sandbox"`) with your sandbox `AIRWALLEX_CLIENT_ID`, `AIRWALLEX_API_KEY`, and `AIRWALLEX_WEBHOOK_SECRET`.
   - Register the webhook endpoint `https://swordenterprise.com/api/webhooks/airwallex` in Airwallex for `payment_intent.succeeded` and `payment_intent.cancelled`.
   - Switch to `AIRWALLEX_ENV="production"` and set `NEXT_PUBLIC_DIRECT_CHECKOUT_ENABLED="true"` only after end-to-end sandbox verification.

---

## 9. Product Management Instructions

- New categories are supported automatically, and public navigation/shop filters display only categories with at least one `PUBLISHED` product.
- Use **Products -> Upload Authorized Image** in `/admin` or attach verified HTTPS URLs.
- Never publish placeholder specs or unverified inventory counts.

---

## 10. Pre-Launch Checklist

- [ ] Verified US business address, phone number, and hours entered in Admin / `.env`
- [ ] `ADMIN_PASSWORD_HASH` and `AUTH_SECRET` generated securely (no defaults)
- [ ] PostgreSQL connected, migrated, and seeded
- [ ] SMTP configured and `/contact` inquiry email delivery tested end-to-end
- [ ] Product details, authorized photos, and specifications verified against live eBay listing before changing status to `PUBLISHED`
- [ ] All 6 legal policy pages reviewed by owner and `needsReview` flags cleared
- [ ] `swordenterprise.com` DNS + HTTPS SSL active
- [ ] Google Search Console (`GOOGLE_SITE_VERIFICATION`) and optional GA4 (`NEXT_PUBLIC_GA_ID`) configured
- [ ] `https://swordenterprise.com/sitemap.xml` and `/robots.txt` verified
# business
