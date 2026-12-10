import { NextResponse } from 'next/server';
import { evaluateRateLimit } from '@/lib/rate-limit';
import {
  generateSwdAiReply,
  type AssistantMode,
  type ChatTurn,
} from '@/lib/swd-ai';

export const runtime = 'nodejs';

const MAX_MESSAGE_CHARS = 800;
const MAX_HISTORY_TURNS = 8;
const BURST_LIMIT = 10;
const BURST_WINDOW_MS = 60_000;
const HOURLY_LIMIT = 45;
const HOURLY_WINDOW_MS = 3_600_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  const burst = evaluateRateLimit(request, 'swd-ai-minute', BURST_LIMIT, BURST_WINDOW_MS);
  if (!burst.allowed && burst.response) {
    return burst.response;
  }

  const hourly = evaluateRateLimit(request, 'swd-ai-hour', HOURLY_LIMIT, HOURLY_WINDOW_MS);
  if (!hourly.allowed && hourly.response) {
    return hourly.response;
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Request body must be valid JSON.' },
      { status: 400 }
    );
  }

  if (!isRecord(payload)) {
    return NextResponse.json(
      { error: 'Request body must be a JSON object.' },
      { status: 400 }
    );
  }

  const mode: AssistantMode = payload.mode === 'voice' ? 'voice' : 'chat';
  const rawMessages = payload.messages;

  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return NextResponse.json(
      { error: 'At least one user message is required.' },
      { status: 400 }
    );
  }

  const sanitized: ChatTurn[] = [];
  for (const item of rawMessages.slice(-MAX_HISTORY_TURNS)) {
    if (!isRecord(item)) continue;
    const role = item.role === 'assistant' ? 'assistant' : item.role === 'user' ? 'user' : null;
    const content = typeof item.content === 'string' ? item.content.trim() : '';
    if (!role || !content) continue;
    sanitized.push({
      role,
      content: content.slice(0, role === 'user' ? MAX_MESSAGE_CHARS : 1200),
    });
  }

  const latest = sanitized[sanitized.length - 1];
  if (!latest || latest.role !== 'user') {
    return NextResponse.json(
      { error: 'The latest message must be a non-empty user message.' },
      { status: 400 }
    );
  }

  const result = await generateSwdAiReply(sanitized, mode);
  const remaining = Math.min(burst.remaining, hourly.remaining);

  return NextResponse.json(
    {
      name: 'SWD AI',
      ...result,
      rateLimit: {
        limit: BURST_LIMIT,
        remaining,
        resetAt: burst.resetAt,
      },
    },
    {
      headers: {
        'X-RateLimit-Limit': String(BURST_LIMIT),
        'X-RateLimit-Remaining': String(remaining),
        'X-RateLimit-Reset': String(Math.ceil(burst.resetAt / 1000)),
      },
    }
  );
}
