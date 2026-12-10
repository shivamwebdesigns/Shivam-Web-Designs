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

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfterSec: number;
  response?: NextResponse;
}

/**
 * In-memory sliding window rate limiter returning quota metadata and optional 429 response.
 */
export function evaluateRateLimit(
  request: Request,
  bucket: string,
  maxRequests: number,
  windowMs: number
): RateLimitResult {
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
    const resetAt = now + windowMs;
    store.set(key, { count: 1, resetAt });
    return {
      allowed: true,
      limit: maxRequests,
      remaining: Math.max(0, maxRequests - 1),
      resetAt,
      retryAfterSec: 0,
    };
  }

  if (existing.count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    const waitLabel =
      retryAfterSec >= 3600
        ? `${Math.floor(retryAfterSec / 3600)}h ${Math.ceil((retryAfterSec % 3600) / 60)}m`
        : retryAfterSec >= 60
        ? `${Math.ceil(retryAfterSec / 60)}m`
        : `${retryAfterSec}s`;
    const response = NextResponse.json(
      {
        error: `Rate limit reached (${maxRequests} requests per 5 hours). Refreshes in ${waitLabel}.`,
        retryAfterSec,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(retryAfterSec),
          'X-RateLimit-Limit': String(maxRequests),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(Math.ceil(existing.resetAt / 1000)),
        },
      }
    );
    return {
      allowed: false,
      limit: maxRequests,
      remaining: 0,
      resetAt: existing.resetAt,
      retryAfterSec,
      response,
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    limit: maxRequests,
    remaining: Math.max(0, maxRequests - existing.count),
    resetAt: existing.resetAt,
    retryAfterSec: 0,
  };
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
  const result = evaluateRateLimit(request, bucket, maxRequests, windowMs);
  return result.allowed ? null : (result.response ?? null);
}
