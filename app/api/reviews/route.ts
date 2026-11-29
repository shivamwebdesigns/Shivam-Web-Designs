import { NextResponse } from 'next/server';
import { getApprovedReviews, saveClientReview } from '@/lib/review-store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const reviews = await getApprovedReviews();
    const count = reviews.length;
    const averageRating =
      count > 0
        ? Number(
            (
              reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / count
            ).toFixed(1)
          )
        : 5.0;

    return NextResponse.json({
      reviews,
      count,
      averageRating,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('[SWD_REVIEWS_GET_ERROR]', error);
    return NextResponse.json({ error: 'Failed to retrieve reviews.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, rating, comment, company, role, packageName } = body || {};

    if (!name || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json({ error: 'Name is required.' }, { status: 400 });
    }

    if (!comment || typeof comment !== 'string' || !comment.trim()) {
      return NextResponse.json({ error: 'Review comment is required.' }, { status: 400 });
    }

    const numericRating = Number(rating);
    if (isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      return NextResponse.json({ error: 'Rating must be between 1 and 5 stars.' }, { status: 400 });
    }

    const saved = await saveClientReview({
      name: name.slice(0, 80),
      rating: numericRating,
      comment: comment.slice(0, 1000),
      company: typeof company === 'string' ? company.slice(0, 80) : '',
      role: typeof role === 'string' ? role.slice(0, 80) : '',
      packageName: typeof packageName === 'string' ? packageName.slice(0, 80) : 'Bespoke Web Design',
    });

    return NextResponse.json({
      success: true,
      review: saved,
      message: 'Thank you! Your review is now live on our website.',
    });
  } catch (error) {
    console.error('[SWD_REVIEWS_POST_ERROR]', error);
    return NextResponse.json({ error: 'Failed to submit review.' }, { status: 500 });
  }
}
