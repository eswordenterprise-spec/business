import { z } from 'zod';

export const contactInquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  subject: z.string().trim().min(3, 'Please enter a subject.').max(180),
  message: z.string().trim().min(10, 'Please enter at least 10 characters.').max(4000),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the Privacy Policy before submitting.' })
  }),
  websiteHoneypot: z.string().max(0).optional()
});

export const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: 'Consent is required to subscribe.' })
  })
});

export const productInputSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(180),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(180)
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  sku: z.string().trim().max(80).optional().nullable(),
  categoryId: z.string().min(1),
  priceCents: z.number().int().min(1),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']),
  availability: z.enum([
    'PENDING_VERIFICATION',
    'IN_STOCK',
    'LOW_STOCK',
    'OUT_OF_STOCK',
    'MARKETPLACE_ONLY'
  ]),
  stockQuantity: z.number().int().min(0).nullable().optional(),
  isFeatured: z.boolean().default(false),
  shortDescription: z.string().trim().min(10).max(500),
  description: z.string().trim().min(10).max(5000),
  images: z.array(z.string().trim().min(1)).default([]),
  features: z.array(z.string().trim().min(1)).default([]),
  specifications: z.record(z.string(), z.string()).default({}),
  ebayUrl: z.string().trim().url().optional().or(z.literal('')).nullable(),
  shippingNotes: z.string().trim().max(1000).optional().nullable(),
  returnNotes: z.string().trim().max(1000).optional().nullable(),
  verificationNote: z.string().trim().max(1000).optional().nullable(),
  seoTitle: z.string().trim().max(160).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable()
});

export const categoryInputSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(100),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  description: z.string().trim().max(300).optional().nullable(),
  sortOrder: z.number().int().default(0),
  isActive: z.boolean().default(true)
});

export const businessSettingsSchema = z.object({
  legalName: z.string().trim().min(2).max(140),
  brandName: z.string().trim().min(2).max(140),
  tagline: z.string().trim().min(2).max(200),
  domain: z.string().trim().min(3).max(160),
  businessEmail: z.string().trim().email(),
  supportEmail: z.string().trim().email(),
  businessAddress: z.string().trim().max(300),
  businessPhone: z.string().trim().max(60),
  businessHours: z.string().trim().max(160)
});

export const marketplaceSchema = z.object({
  platform: z.string().trim().min(2).max(40),
  displayName: z.string().trim().min(2).max(80),
  storeUrl: z.string().trim().max(300).optional().nullable(),
  isEnabled: z.boolean(),
  description: z.string().trim().max(400).optional().nullable()
});

export const policyUpdateSchema = z.object({
  slug: z.string().trim().min(2).max(80),
  title: z.string().trim().min(2).max(120),
  summary: z.string().trim().max(300).optional().nullable(),
  content: z.string().trim().min(20),
  needsReview: z.boolean()
});
