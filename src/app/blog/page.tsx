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

      <BlogDirectory posts={blogPosts} />

      <FaqSection
        faqs={blogFaqs}
        label="Bapatla Travel FAQs"
        title="Planning Your Visit to Bapatla"
        description="Common questions about beaches, temples, local seasons, rail connectivity, and dining in Bapatla."
        surface="ivory"
      />

      <BlogNewsletter />
    </>
  );
}
