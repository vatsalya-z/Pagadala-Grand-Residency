import Link from "next/link";
import { BookOpen } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { BlogDirectory } from "@/components/blog/BlogDirectory";
import { FinalCTA } from "@/components/home/FinalCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/metadata";
import { getBlogListJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Travel Journal & Bapatla Guides | Pagadala Grand Residency",
  description:
    "Explore 18 practical Bapatla travel guides covering Suryalanka Beach, Bhava Narayana Swamy Temple, Coastal Andhra dining, family rooms, and wedding stays at Pagadala Grand Residency.",
  path: "/blog",
});

export default function BlogPage() {
  const jsonLd = getBlogListJsonLd(blogPosts);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section
        aria-label="Travel Journal Overview"
        className="bg-[#092E27] py-10 text-[#FAF8F2] sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex items-center gap-2 text-xs text-[#F5F0E5]/75">
              <li>
                <Link href="/" className="transition-colors hover:text-[#C6A15B]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#C6A15B]">
                /
              </li>
              <li aria-current="page" className="font-medium text-[#FAF8F2]">
                Blog
              </li>
            </ol>
          </nav>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              as="h1"
              label="Travel Journal"
              title="Bapatla Travel & Hospitality Guides"
              description="Curated local guides to Suryalanka Beach, temple heritage, regional Andhra dining, banquet planning, and comfortable stays at Pagadala Grand Residency."
              align="left"
              theme="dark"
              className="max-w-2xl"
            />

            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#C6A15B]/40 bg-[#071F1B]/80 px-4 py-2 text-xs font-medium text-[#F5F0E5] lg:self-auto">
              <BookOpen className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
              <span>{blogPosts.length} Curated Local Guides</span>
            </div>
          </div>
        </div>
      </section>

      <BlogDirectory posts={blogPosts} />

      <FinalCTA />
    </>
  );
}
