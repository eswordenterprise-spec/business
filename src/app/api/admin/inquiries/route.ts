import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { getAdminSession, isAllowedAdminOrigin } from '@/lib/auth';

const inquiryPatchSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['NEW', 'IN_REVIEW', 'REPLIED', 'CLOSED']),
  adminNotes: z.string().max(2000).optional().nullable()
});

export async function PATCH(request: Request) {
  if (!isAllowedAdminOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session || session.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const parsed = inquiryPatchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid inquiry update.' }, { status: 400 });
  }

  const updated = await prisma.customerInquiry.update({
    where: { id: parsed.data.id },
    data: {
      status: parsed.data.status,
      adminNotes: parsed.data.adminNotes ?? null
    }
  });

  return NextResponse.json({ inquiry: updated });
}
