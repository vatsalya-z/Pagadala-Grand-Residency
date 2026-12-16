import { businessConfig } from "@/config/business";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_BATCH_SIZE = 10000;
const RECENT_SUBMISSION_TTL_MS = 10 * 60 * 1000;
const recentSubmissions = new Map<string, number>();

export interface IndexNowResult {
  ok: boolean;
  configured: boolean;
  submittedCount: number;
  skippedDuplicateCount: number;
  statusCode?: number;
  attempts: number;
  message: string;
  rejectedUrls: string[];
}

export function getIndexNowConfig() {
  const key = process.env.INDEXNOW_API_KEY?.trim() || null;
  const domainUrl = new URL(businessConfig.domain);
  const host = domainUrl.host;
  const keyLocation = key ? `${domainUrl.origin}/${key}.txt` : null;

  return {
    configured: Boolean(key),
    host,
    key,
    keyLocation,
  };
}

/**
 * Validates and deduplicates candidate URLs against the canonical site origin,
 * blocking /api/* and external hosts before submission to IndexNow.
 */
export function normalizeIndexNowUrls(candidates: string[]): {
  validUrls: string[];
  rejectedUrls: string[];
} {
  const canonicalOrigin = new URL(businessConfig.domain).origin;
  const seen = new Set<string>();
  const validUrls: string[] = [];
  const rejectedUrls: string[] = [];

  for (const raw of candidates) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    try {
      const parsed = trimmed.startsWith("/")
        ? new URL(trimmed, canonicalOrigin)
        : new URL(trimmed);

      if (parsed.origin !== canonicalOrigin) {
        rejectedUrls.push(trimmed);
        continue;
      }

      if (
        parsed.pathname.startsWith("/api/") ||
        parsed.pathname.startsWith("/_next/")
      ) {
        rejectedUrls.push(trimmed);
        continue;
      }

      const cleanPath =
        parsed.pathname === "/"
          ? "/"
          : parsed.pathname.replace(/\/+$/, "");

      const normalized =
        cleanPath === "/"
          ? `${canonicalOrigin}/`
          : `${canonicalOrigin}${cleanPath}`;

      if (!seen.has(normalized)) {
        seen.add(normalized);
        validUrls.push(normalized);
      }
    } catch {
      rejectedUrls.push(trimmed);
    }
  }

  return {
    validUrls: validUrls.slice(0, MAX_BATCH_SIZE),
    rejectedUrls,
  };
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Submits one or more validated canonical URLs to the IndexNow API with bounded retries.
 */
export async function submitToIndexNow(
  rawUrls: string[],
  options?: { force?: boolean }
): Promise<IndexNowResult> {
  const { configured, host, key, keyLocation } = getIndexNowConfig();
  const { validUrls, rejectedUrls } = normalizeIndexNowUrls(rawUrls);

  if (!configured || !key || !keyLocation) {
    return {
      ok: false,
      configured: false,
      submittedCount: 0,
      skippedDuplicateCount: 0,
      attempts: 0,
      message:
        "INDEXNOW_API_KEY is not configured in the server environment.",
      rejectedUrls,
    };
  }

  if (validUrls.length === 0) {
    return {
      ok: false,
      configured: true,
      submittedCount: 0,
      skippedDuplicateCount: 0,
      attempts: 0,
      message: "No valid canonical URLs provided for IndexNow submission.",
      rejectedUrls,
    };
  }

  const now = Date.now();
  for (const [cachedUrl, ts] of recentSubmissions.entries()) {
    if (now - ts >= RECENT_SUBMISSION_TTL_MS) {
      recentSubmissions.delete(cachedUrl);
    }
  }

  const urlsToSubmit = options?.force
    ? validUrls
    : validUrls.filter((url) => {
        const lastSubmitted = recentSubmissions.get(url);
        return !lastSubmitted || now - lastSubmitted >= RECENT_SUBMISSION_TTL_MS;
      });
  const skippedDuplicateCount = validUrls.length - urlsToSubmit.length;

  if (urlsToSubmit.length === 0) {
    console.info(
      `[IndexNow] Skipped duplicate submission for ${skippedDuplicateCount} recently submitted URL(s).`
    );
    return {
      ok: true,
      configured: true,
      submittedCount: 0,
      skippedDuplicateCount,
      attempts: 0,
      message:
        "All candidate URLs were already submitted recently; skipped duplicate IndexNow request.",
      rejectedUrls,
    };
  }

  const payload = {
    host,
    key,
    keyLocation,
    urlList: urlsToSubmit,
  };

  let lastStatus = 0;
  let attempts = 0;
  const maxAttempts = 2;

  while (attempts < maxAttempts) {
    attempts += 1;
    try {
      const response = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      });

      lastStatus = response.status;

      if (response.ok) {
        const submittedAt = Date.now();
        for (const url of urlsToSubmit) {
          recentSubmissions.set(url, submittedAt);
        }
        console.info(
          `[IndexNow] Submitted ${urlsToSubmit.length} URL(s) (HTTP ${response.status}, attempts=${attempts}, skipped=${skippedDuplicateCount}).`
        );
        return {
          ok: true,
          configured: true,
          submittedCount: urlsToSubmit.length,
          skippedDuplicateCount,
          statusCode: response.status,
          attempts,
          message: `Submitted ${urlsToSubmit.length} canonical URL(s) to IndexNow (HTTP ${response.status}).`,
          rejectedUrls,
        };
      }

      const retryable = response.status === 429 || response.status >= 500;
      if (!retryable || attempts >= maxAttempts) {
        console.error(
          `[IndexNow] API error HTTP ${response.status} after ${attempts} attempt(s) for ${urlsToSubmit.length} URL(s).`
        );
        return {
          ok: false,
          configured: true,
          submittedCount: 0,
          skippedDuplicateCount,
          statusCode: response.status,
          attempts,
          message: `IndexNow API responded with HTTP ${response.status}.`,
          rejectedUrls,
        };
      }
    } catch {
      if (attempts >= maxAttempts) {
        console.error(
          `[IndexNow] Network error after ${attempts} attempt(s) for ${urlsToSubmit.length} URL(s).`
        );
        return {
          ok: false,
          configured: true,
          submittedCount: 0,
          skippedDuplicateCount,
          statusCode: lastStatus || undefined,
          attempts,
          message: "Network failure while contacting api.indexnow.org.",
          rejectedUrls,
        };
      }
    }

    await wait(600 * attempts);
  }

  return {
    ok: false,
    configured: true,
    submittedCount: 0,
    skippedDuplicateCount,
    statusCode: lastStatus || undefined,
    attempts,
    message: "IndexNow submission did not complete.",
    rejectedUrls,
  };
}
