import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const limit = 20;
const windowMs = 60_000;
const readOnly = new Set(["GET", "HEAD", "OPTIONS"]);
const hits = new Map<string, { count: number; resetAt: number }>();

export function limitWrite(request: NextRequest) {
  if (readOnly.has(request.method)) return;

  const address =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const now = Date.now();

  if (hits.size > 10_000) {
    for (const [client, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(client);
    }
  }

  const entry = hits.get(address);
  if (!entry || entry.resetAt <= now) {
    hits.set(address, { count: 1, resetAt: now + windowMs });
    return;
  }

  entry.count += 1;
  if (entry.count <= limit) return;
  return new NextResponse("Too many requests", {
    status: 429,
    headers: { "Retry-After": String(Math.ceil((entry.resetAt - now) / 1000)) },
  });
}
