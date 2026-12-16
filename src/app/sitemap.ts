import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";
import { blogPosts } from "@/data/blog";

const CORE_SITE_LASTMOD = new Date("2026-12-16T00:00:00Z");
const LEGAL_PAGES_LASTMOD = new Date("2026-12-01T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = businessConfig.domain;

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
    lastModified: Date;
    images?: string[];
  }> = [
    {
      path: "/",
      priority: 1.0,
      changeFrequency: "weekly",
      lastModified: CORE_SITE_LASTMOD,
      images: [
        `${baseUrl}/images/hero-luxury-room-bapatla.jpg`,
        `${baseUrl}/images/pagadala-grand-entrance-bapatla.jpg`,
      ],
    },
    {
      path: "/rooms",
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: CORE_SITE_LASTMOD,
      images: [
        `${baseUrl}/images/executive-room-pagadala-grand.jpg`,
        `${baseUrl}/images/suite-room-pagadala-grand.jpg`,
      ],
    },
    {
      path: "/about",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: CORE_SITE_LASTMOD,
      images: [`${baseUrl}/images/pagadala-grand-entrance-bapatla.jpg`],
    },
    {
      path: "/gallery",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: CORE_SITE_LASTMOD,
      images: [`${baseUrl}/images/gmb/room-luxury-suite-sofa.jpg`],
    },
    {
      path: "/contact",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: CORE_SITE_LASTMOD,
      images: [`${baseUrl}/images/contact-front-desk-bapatla.jpg`],
    },
    {
      path: "/blog",
      priority: 0.8,
      changeFrequency: "weekly",
      lastModified: CORE_SITE_LASTMOD,
      images: [`${baseUrl}/images/suryalanka-beach-bapatla.jpg`],
    },
    {
      path: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly",
      lastModified: LEGAL_PAGES_LASTMOD,
    },
    {
      path: "/terms-and-conditions",
      priority: 0.3,
      changeFrequency: "yearly",
      lastModified: LEGAL_PAGES_LASTMOD,
    },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route.path === "/" ? `${baseUrl}/` : `${baseUrl}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.images ? { images: route.images } : {}),
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(`${post.publishedAt}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [`${baseUrl}${post.image}`],
  }));

  return [...staticEntries, ...blogEntries];
}
