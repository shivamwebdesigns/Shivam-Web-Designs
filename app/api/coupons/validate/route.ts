import { NextResponse } from 'next/server';
import { checkDiscountByEmail } from '@/lib/review-store';
import { checkRateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';

interface CouponBreakdown {
  code: string;
  percent: number;
  label: string;
}

export async function POST(request: Request) {
  const limited = checkRateLimit(request, 'coupons', 15, 60_000);
  if (limited) return limited;

  let body: { codes?: unknown; email?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request.' }, { status: 400 });
  }

  const rawCodes = Array.isArray(body.codes) ? body.codes : [];
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

  const normalizedCodes = Array.from(
    new Set(
      rawCodes
        .filter((c): c is string => typeof c === 'string')
        .map((c) => c.trim().toUpperCase())
        .filter(Boolean)
    )
  );

  if (normalizedCodes.length === 0) {
    return NextResponse.json({ error: 'Please enter a coupon code.' }, { status: 400 });
  }

  const discounts: CouponBreakdown[] = [];
  const invalidCodes: string[] = [];

  for (const code of normalizedCodes) {
    if (code === 'WELCOME20') {
      discounts.push({
        code: 'WELCOME20',
        percent: 20,
        label: 'Welcome Offer (20% off)',
      });
    } else if (code === 'REVIEW10') {
      if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        return NextResponse.json(
          { error: 'Enter the email used for your review to validate REVIEW10.' },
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
      discounts.push({
        code: 'REVIEW10',
        percent: 10,
        label: 'Verified Review Reward (10% off)',
      });
    } else {
      invalidCodes.push(code);
    }
  }

  if (invalidCodes.length > 0) {
    return NextResponse.json(
      { error: `Invalid coupon code: ${invalidCodes.join(', ')}` },
      { status: 400 }
    );
  }

  // Additive stacking capped at 30%
  const totalPercent = Math.min(
    discounts.reduce((sum, d) => sum + d.percent, 0),
    30
  );

  return NextResponse.json({
    valid: true,
    discounts,
    totalPercent,
  });
}
