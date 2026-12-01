import { NextResponse } from 'next/server';

interface RateEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateEntry>();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown';
}

/**
 * In-memory sliding window rate limiter for API routes.
 * Returns null if allowed, or a 429 NextResponse if limit exceeded.
 */
export function checkRateLimit(
  request: Request,
  bucket: string,
  maxRequests: number,
  windowMs: number
): NextResponse | null {
  const now = Date.now();
  const ip = getClientIp(request);
  const key = `${bucket}:${ip}`;

  // Periodic cleanup to prevent unbounded memory growth
  if (store.size > 2000) {
    for (const [k, v] of store.entries()) {
      if (v.resetAt <= now) store.delete(k);
    }
  }

  const existing = store.get(key);
  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }

  if (existing.count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return NextResponse.json(
      { error: 'Too many requests. Please wait a moment before trying again.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(retryAfterSec),
        },
      }
    );
  }

  existing.count += 1;
  return null;
}
