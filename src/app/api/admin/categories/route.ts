import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getAdminSession, isAllowedAdminOrigin } from '@/lib/auth';
import { categoryInputSchema } from '@/lib/validation';

export async function POST(request: Request) {
  if (!isAllowedAdminOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session || session.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const parsed = categoryInputSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid category.' }, { status: 400 });
  }

  const { id, ...data } = parsed.data;
  const category = id
    ? await prisma.category.update({ where: { id }, data })
    : await prisma.category.create({ data });

  return NextResponse.json({ category });
}
