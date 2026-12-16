import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { blogFaqs } from "@/data/faqs";
import { BlogDirectory } from "@/components/blog/BlogDirectory";
import { BlogNewsletter } from "@/components/blog/BlogNewsletter";
import { FaqSection } from "@/components/ui/FaqSection";
import { createPageMetadata } from "@/lib/metadata";
import { getBlogListJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Travel Journal & Bapatla Guides | Pagadala Grand Residency",
  description:
    "Explore 18 Bapatla travel guides covering Suryalanka Beach, Bhava Narayana Swamy Temple, Coastal Andhra dining, family rooms, and stays at Pagadala Grand.",
  path: "/blog",
  ogImage: "/images/suryalanka-beach-bapatla.jpg",
  ogImageAlt:
    "Sunrise waves at Suryalanka Beach featured in the Pagadala Grand Residency travel journal",
  keywords: [
    "Bapatla travel guide",
    "Suryalanka Beach travel tips",
    "Bhava Narayana Swamy Temple Bapatla",
    "Coastal Andhra food Bapatla",
    "things to do in Bapatla",
  ],
});

export default function BlogPage() {
  const jsonLd = getBlogListJsonLd(blogPosts);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <BlogDirectory posts={blogPosts} />

      <FaqSection
        faqs={blogFaqs}
        label="Bapatla Travel FAQs"
        title="Planning Your Visit to Bapatla"
        description="Common questions about beaches, temples, local seasons, rail connectivity, and dining in Bapatla."
        surface="ivory"
      />

      <section
        aria-labelledby="all-guides-directory-heading"
        className="border-t border-[#E8E1D5] bg-[#FAF8F2] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A98542]">
                Complete Guide Index
              </p>
              <h2
                id="all-guides-directory-heading"
                className="mt-1 font-serif text-2xl font-semibold text-[#092E27] sm:text-3xl"
              >
                All Bapatla &amp; Residency Articles ({blogPosts.length})
              </h2>
            </div>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#092E27] transition-colors hover:text-[#A98542]"
            >
              <span>Explore Rooms &amp; Suites</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full items-center justify-between gap-3 rounded-xl border border-[#E8E1D5] bg-white px-4 py-3 transition-colors hover:border-[#C6A15B] hover:bg-[#F5F0E5]/50"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A98542]">
                      {post.category}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-sm font-medium text-[#20231F] transition-colors group-hover:text-[#092E27]">
                      {post.title}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#C6A15B] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BlogNewsletter />
    </>
  );
}
