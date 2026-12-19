import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  ogImageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  section?: string;
  tags?: string[];
  keywords?: string[];
  noIndex?: boolean;
}

const DEFAULT_GOOGLE_SITE_VERIFICATION =
  "MKxjk_A9G8aXQegaUevlvn4OX2HWI9qRpu5b0QzEq2c";

export function createPageMetadata({
  title = siteConfig.defaultTitle,
  description = siteConfig.defaultDescription,
  path = "/",
  ogImage = siteConfig.defaultOgImage,
  ogImageAlt,
  type = "website",
  publishedTime,
  section,
  tags,
  keywords,
  noIndex = false,
}: PageMetadataOptions = {}): Metadata {
  const normalizedPath =
    path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl =
    normalizedPath === "/"
      ? `${siteConfig.baseUrl}/`
      : `${siteConfig.baseUrl}${normalizedPath}`;

  const googleVerification =
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
    DEFAULT_GOOGLE_SITE_VERIFICATION;
  const bingVerification =
    process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || undefined;

  const resolvedImageAlt =
    ogImageAlt ?? `${siteConfig.siteName} — Hotel in Bapatla, Andhra Pradesh`;

  const openGraphBase = {
    title,
    description,
    url: canonicalUrl,
    siteName: siteConfig.siteName,
    locale: siteConfig.locale,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 800,
        alt: resolvedImageAlt,
      },
    ],
  };

  const openGraph: Metadata["openGraph"] =
    type === "article"
      ? {
          ...openGraphBase,
          type: "article",
          publishedTime,
          section,
          tags,
        }
      : {
          ...openGraphBase,
          type: "website",
        };

  return {
    title,
    description,
    keywords,
    metadataBase: new URL(siteConfig.baseUrl),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    ...(googleVerification || bingVerification
      ? {
          verification: {
            google: googleVerification,
            ...(bingVerification
              ? { other: { "msvalidate.01": bingVerification } }
              : {}),
          },
        }
      : {}),
  };
}
