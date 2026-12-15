import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '@/db';
import { audits } from '@/db/schema';
import { centurionAuthorizationResponse, requireCenturionAction } from '@/lib/auth/centurion';

const idSchema = z.string().uuid();

/**
 * Permanently delete one audit (e.g. a duplicate draft). Root-only:
 * `delete_audits` is granted to `centurion_admin` alone, mirroring
 * prospect/campaign deletion. The prospect and its other audits are
 * untouched; nothing references an audit row, so no cascade is needed.
 */
export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    await requireCenturionAction('delete_audits');
    const { id } = await context.params;
    if (!idSchema.safeParse(id).success) {
      return NextResponse.json({ success: false, error: 'Invalid audit id' }, { status: 400 });
    }
    const [deleted] = await db.delete(audits).where(eq(audits.id, id)).returning({ id: audits.id });
    if (!deleted) return NextResponse.json({ success: false, error: 'Audit not found' }, { status: 404 });
    return NextResponse.json({ success: true, id: deleted.id });
  } catch (error: unknown) {
    const response = centurionAuthorizationResponse(error);
    if (response) return response;
    return NextResponse.json({ success: false, error: 'Unable to delete audit' }, { status: 500 });
  }
}
