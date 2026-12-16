import { timingSafeEqual } from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import sitemap from "@/app/sitemap";
import { submitToIndexNow } from "@/lib/indexnow";

export const dynamic = "force-dynamic";

function isAuthorized(request: NextRequest): boolean {
  const expectedSecret = process.env.INDEXNOW_SUBMIT_SECRET?.trim();
  if (!expectedSecret) return false;

  const authHeader = request.headers.get("authorization") ?? "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";
  if (!token) return false;

  const expectedBuf = Buffer.from(expectedSecret);
  const providedBuf = Buffer.from(token);
  if (expectedBuf.length !== providedBuf.length) return false;

  return timingSafeEqual(expectedBuf, providedBuf);
}

export async function POST(request: NextRequest) {
  if (!process.env.INDEXNOW_SUBMIT_SECRET?.trim()) {
    return NextResponse.json(
      { error: "IndexNow submission endpoint is not configured." },
      { status: 503 }
    );
  }

  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { urls?: unknown; all?: unknown; force?: unknown };
  try {
    body = (await request.json()) as {
      urls?: unknown;
      all?: unknown;
      force?: unknown;
    };
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const candidateUrls: string[] = [];

  if (body.all === true) {
    const entries = sitemap();
    for (const entry of entries) {
      candidateUrls.push(entry.url);
    }
  } else if (Array.isArray(body.urls)) {
    for (const item of body.urls) {
      if (typeof item === "string") {
        candidateUrls.push(item);
      }
    }
  } else {
    return NextResponse.json(
      { error: 'Provide either { "urls": string[] } or { "all": true }.' },
      { status: 400 }
    );
  }

  const result = await submitToIndexNow(candidateUrls, {
    force: body.force === true,
  });
  const status = result.configured ? (result.ok ? 200 : 502) : 503;

  return NextResponse.json(result, { status });
}
