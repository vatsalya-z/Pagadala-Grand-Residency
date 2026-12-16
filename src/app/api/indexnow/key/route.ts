import { timingSafeEqual } from "crypto";
import type { NextRequest } from "next/server";
import { getIndexNowConfig } from "@/lib/indexnow";

export const dynamic = "force-dynamic";

function constantTimeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/**
 * Serves the IndexNow ownership verification text file when /:key.txt matches
 * the configured INDEXNOW_API_KEY environment variable.
 */
export function GET(request: NextRequest) {
  const { configured, key } = getIndexNowConfig();
  const requestedKey = request.nextUrl.searchParams.get("key")?.trim() ?? "";

  if (!configured || !key || !requestedKey || !constantTimeMatch(requestedKey, key)) {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
