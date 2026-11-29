import { NextResponse } from 'next/server';
import { verifyAdminIdToken } from '@/lib/admin-auth';
import { deleteClientReviewAdmin, getApprovedReviews } from '@/lib/review-store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function unauthorized() {
  return NextResponse.json({ error: 'Sign in to manage reviews.' }, { status: 401 });
}

export async function GET(request: Request) {
  const authorization = request.headers.get('authorization');
  const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return unauthorized();

  try {
    const identity = await verifyAdminIdToken(token);
    if (identity.kind !== 'authorized') {
      return unauthorized();
    }

    const reviews = await getApprovedReviews();
    return NextResponse.json({ reviews });
  } catch (error) {
    console.error('[SWD_ADMIN_REVIEWS_GET_ERROR]', error);
    return NextResponse.json({ error: 'Failed to retrieve reviews.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authorization = request.headers.get('authorization');
  const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return unauthorized();

  try {
    const identity = await verifyAdminIdToken(token);
    if (identity.kind !== 'authorized') {
      return unauthorized();
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || typeof id !== 'string') {
      return NextResponse.json({ error: 'Review ID is required.' }, { status: 400 });
    }

    await deleteClientReviewAdmin(id);

    return NextResponse.json({ success: true, message: 'Review deleted successfully.' });
  } catch (error) {
    console.error('[SWD_ADMIN_REVIEWS_DELETE_ERROR]', error);
    return NextResponse.json({ error: 'Failed to delete review.' }, { status: 500 });
  }
}
