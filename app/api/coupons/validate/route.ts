import { NextResponse } from 'next/server';
import { checkDiscountByEmail } from '@/lib/review-store';
import { hasCouponBeenUsed, markCouponUsed } from '@/lib/coupon-store';
import { checkRateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const limited = checkRateLimit(request, 'coupons', 15, 60_000);
  if (limited) return limited;

  let body: { codes?: unknown; email?: unknown; redeem?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request.' }, { status: 400 });
  }

  const rawCodes = Array.isArray(body.codes) ? body.codes : [];
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const shouldRedeem = body.redeem === true;

  const normalizedCodes = Array.from(
    new Set(
      rawCodes
        .filter((c): c is string => typeof c === 'string')
        .map((c) => c.trim().toUpperCase())
        .filter(Boolean)
    )
  );

  if (normalizedCodes.length === 0) {
    return NextResponse.json({ error: 'Please enter a promo code.' }, { status: 400 });
  }

  if (normalizedCodes.length > 1) {
    return NextResponse.json(
      { error: 'Only one promo code can be applied at a time.' },
      { status: 400 }
    );
  }

  const code = normalizedCodes[0];

  if (email && (await hasCouponBeenUsed(code, email))) {
    return NextResponse.json(
      { error: 'This promo code has already been used.' },
      { status: 409 }
    );
  }

  let percent = 0;
  let label = '';

  if (code === 'NEWDOMAIN') {
    percent = 40;
    label = 'New Domain Launch Offer (40% off)';
  } else if (code === 'WELCOME20') {
    percent = 20;
    label = 'Welcome Offer (20% off)';
  } else if (code === 'REVIEW10') {
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { error: 'Enter the email used for your review to validate this code.' },
        { status: 400 }
      );
    }
    const eligibility = await checkDiscountByEmail(email);
    if (!eligibility.eligible) {
      return NextResponse.json(
        { error: 'No published review found for this email address yet.' },
        { status: 404 }
      );
    }
    percent = 10;
    label = 'Review Reward (10% off)';
  } else {
    return NextResponse.json({ error: 'Invalid promo code.' }, { status: 400 });
  }

  if (shouldRedeem && email) {
    await markCouponUsed(code, email);
  }

  return NextResponse.json({
    valid: true,
    discounts: [{ code, percent, label }],
    totalPercent: percent,
  });
}
