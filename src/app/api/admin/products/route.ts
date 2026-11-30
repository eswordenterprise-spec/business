import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getAdminSession, isAllowedAdminOrigin } from '@/lib/auth';
import { productInputSchema } from '@/lib/validation';

export async function POST(request: Request) {
  if (!isAllowedAdminOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session || session.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const parsed = productInputSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid product.' }, { status: 400 });
  }

  const { id, ...data } = parsed.data;
  const payload = {
    ...data,
    sku: data.sku || null,
    ebayUrl: data.ebayUrl || null,
    shippingNotes: data.shippingNotes || null,
    returnNotes: data.returnNotes || null,
    verificationNote: data.verificationNote || null,
    seoTitle: data.seoTitle || null,
    seoDescription: data.seoDescription || null
  };

  const product = id
    ? await prisma.product.update({ where: { id }, data: payload })
    : await prisma.product.create({ data: payload });

  return NextResponse.json({ product });
}

export async function DELETE(request: Request) {
  if (!isAllowedAdminOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session || session.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Product ID required' }, { status: 400 });

  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
