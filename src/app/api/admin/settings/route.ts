import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getAdminSession, isAllowedAdminOrigin } from '@/lib/auth';
import {
  businessSettingsSchema,
  marketplaceSchema,
  policyUpdateSchema
} from '@/lib/validation';

export async function POST(request: Request) {
  if (!isAllowedAdminOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session || session.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    type?: 'business' | 'marketplace' | 'policy' | 'seo';
    data?: unknown;
  } | null;

  if (!body?.type) {
    return NextResponse.json({ error: 'Missing setting type.' }, { status: 400 });
  }

  if (body.type === 'business') {
    const parsed = businessSettingsSchema.safeParse(body.data);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid business settings.' }, { status: 400 });
    }
    await prisma.siteSetting.upsert({
      where: { key: 'business' },
      update: { value: parsed.data },
      create: { key: 'business', value: parsed.data }
    });
    return NextResponse.json({ ok: true });
  }

  if (body.type === 'marketplace') {
    const parsed = marketplaceSchema.safeParse(body.data);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid marketplace data.' }, { status: 400 });
    }
    await prisma.marketplaceLink.upsert({
      where: { platform: parsed.data.platform },
      update: {
        displayName: parsed.data.displayName,
        storeUrl: parsed.data.storeUrl || null,
        isEnabled: parsed.data.isEnabled,
        description: parsed.data.description || null
      },
      create: {
        platform: parsed.data.platform,
        displayName: parsed.data.displayName,
        storeUrl: parsed.data.storeUrl || null,
        isEnabled: parsed.data.isEnabled,
        description: parsed.data.description || null
      }
    });
    return NextResponse.json({ ok: true });
  }

  if (body.type === 'policy') {
    const parsed = policyUpdateSchema.safeParse(body.data);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid policy.' }, { status: 400 });
    }
    await prisma.policyDocument.upsert({
      where: { slug: parsed.data.slug },
      update: {
        title: parsed.data.title,
        summary: parsed.data.summary || null,
        content: parsed.data.content,
        needsReview: parsed.data.needsReview,
        updatedBy: session.email
      },
      create: {
        slug: parsed.data.slug,
        title: parsed.data.title,
        summary: parsed.data.summary || null,
        content: parsed.data.content,
        needsReview: parsed.data.needsReview,
        updatedBy: session.email
      }
    });
    return NextResponse.json({ ok: true });
  }

  if (body.type === 'seo') {
    await prisma.siteSetting.upsert({
      where: { key: 'seo' },
      update: { value: body.data as object },
      create: { key: 'seo', value: body.data as object }
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: 'Unsupported settings type.' }, { status: 400 });
}
