#!/usr/bin/env node
/**
 * Manual/CI post-publish helper to notify Bing & IndexNow search engines via
 * the protected /api/indexnow/submit endpoint.
 *
 * Required env vars:
 *   SITE_URL (defaults to https://pagadalagrand.in)
 *   INDEXNOW_SUBMIT_SECRET
 */

const siteUrl = (process.env.SITE_URL || "https://pagadalagrand.in").replace(/\/+$/, "");
const submitSecret = process.env.INDEXNOW_SUBMIT_SECRET?.trim();

if (!submitSecret) {
  console.error("Missing INDEXNOW_SUBMIT_SECRET environment variable.");
  process.exit(1);
}

const args = process.argv.slice(2);
const payload = args.length > 0 ? { urls: args } : { all: true };

async function run() {
  const response = await fetch(`${siteUrl}/api/indexnow/submit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${submitSecret}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  console.log(`HTTP ${response.status}:`, JSON.stringify(data, null, 2));
  if (!response.ok) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error("IndexNow submission failed:", err);
  process.exit(1);
});
