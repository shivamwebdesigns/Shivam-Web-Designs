import { NextResponse } from 'next/server';
import {
  checkDiscountByEmail,
  getApprovedReviews,
  saveClientReview,
} from '@/lib/review-store';
import { checkRateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const emailParam = searchParams.get('email');

    // If checking reviewer 10% discount eligibility by email
    if (emailParam) {
      const discountStatus = await checkDiscountByEmail(emailParam);
      return NextResponse.json(discountStatus);
    }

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
  const limited = checkRateLimit(request, 'reviews', 5, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();
    const { name, email, rating, comment, company, role, packageName } = body || {};

    if (!name || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json({ error: 'Name is required.' }, { status: 400 });
    }

    if (
      !email ||
      typeof email !== 'string' ||
      email.trim().length > 254 ||
      !/^\S+@\S+\.\S+$/.test(email.trim())
    ) {
      return NextResponse.json(
        { error: 'A valid Email ID is required to unlock your 10% review discount.' },
        { status: 400 }
      );
    }

    if (!comment || typeof comment !== 'string' || !comment.trim()) {
      return NextResponse.json({ error: 'Review comment is required.' }, { status: 400 });
    }

    const numericRating = Number(rating);
    if (isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      return NextResponse.json({ error: 'Rating must be between 1 and 5 stars.' }, { status: 400 });
    }

    const normalizedEmail = email.trim().toLowerCase().slice(0, 254);
    const saved = await saveClientReview({
      name: name.slice(0, 80),
      email: normalizedEmail,
      rating: numericRating,
      comment: comment.slice(0, 1000),
      company: typeof company === 'string' ? company.slice(0, 80) : '',
      role: typeof role === 'string' ? role.slice(0, 80) : '',
      packageName: typeof packageName === 'string' ? packageName.slice(0, 80) : 'Bespoke Web Design',
    });

    const { email: _omitEmail, ...publicReview } = saved;

    return NextResponse.json({
      success: true,
      review: publicReview,
      discount: {
        code: saved.discountCode || 'REVIEW10',
        percent: saved.discountPercent || 10,
        email: normalizedEmail,
        name: saved.name,
      },
      message: 'Thank you! Your review is live and your 10% cart discount (REVIEW10) is unlocked.',
    });
  } catch (error) {
    console.error('[SWD_REVIEWS_POST_ERROR]', error);
    return NextResponse.json({ error: 'Failed to submit review.' }, { status: 500 });
  }
}
