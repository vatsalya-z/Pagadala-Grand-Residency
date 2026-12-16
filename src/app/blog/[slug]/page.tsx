import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Phone,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { businessConfig } from "@/config/business";
import {
  blogPosts,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/data/blog";
import { getBlogCategoryFaqs } from "@/data/faqs";
import { BlogCard } from "@/components/blog/BlogCard";
import { FinalCTA } from "@/components/home/FinalCTA";
import { FaqSection } from "@/components/ui/FaqSection";
import { createPageMetadata } from "@/lib/metadata";
import { getBlogPostJsonLd } from "@/lib/structured-data";
import { formatReadableDate } from "@/lib/utils";
import {
  buildEnquiryMessage,
  buildPhoneHref,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return createPageMetadata({
      title: "Article Not Found | Pagadala Grand Residency",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    ogImage: post.image,
    ogImageAlt: post.imageAlt,
    type: "article",
    publishedTime: post.publishedAt,
    section: post.category,
    tags: post.tags,
    keywords: post.tags,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = getBlogPostJsonLd(post);
  const relatedPosts = getRelatedBlogPosts(post.slug, post.category, 3);
  const phoneHref = buildPhoneHref();
  const whatsappHref = buildWhatsAppUrl(buildEnquiryMessage({}));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Editorial Article Header */}
      <article className="bg-[#FAF8F2]">
        <header className="bg-[#092E27] py-10 text-[#FAF8F2] sm:py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-[#F5F0E5]/75">
                <li>
                  <Link href="/" className="transition-colors hover:text-[#C6A15B]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#C6A15B]">
                  /
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="transition-colors hover:text-[#C6A15B]"
                  >
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#C6A15B]">
                  /
                </li>
                <li aria-current="page" className="font-medium text-[#FAF8F2]">
                  {post.category}
                </li>
              </ol>
            </nav>

            <span className="inline-flex items-center rounded-full border border-[#C6A15B]/50 bg-[#071F1B] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C6A15B]">
              {post.category}
            </span>

            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#FAF8F2] sm:text-4xl lg:text-[44px]">
              {post.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#F5F0E5]/80 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                <time dateTime={post.publishedAt}>
                  {formatReadableDate(post.publishedAt)}
                </time>
              </span>
              <span aria-hidden="true" className="text-[#C6A15B]/50">
                &bull;
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                <span>{post.readingTime}</span>
              </span>
            </div>
          </div>
        </header>

        {/* Cover Image + Article Body */}
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#F5F0E5] shadow-[0_12px_32px_rgba(9,46,39,0.08)]">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Key Takeaways Box */}
          <div className="mt-8 rounded-2xl border border-[#C6A15B]/45 bg-[#F5F0E5] p-5 sm:p-7">
            <h2 className="font-serif text-xl font-semibold text-[#092E27] sm:text-2xl">
              Quick Takeaways
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#20231F]">
              {post.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7E6028]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial Body Sections */}
          <div className="mt-8 space-y-8 text-base leading-relaxed text-[#20231F]">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="font-serif text-2xl font-semibold text-[#092E27] sm:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-sm leading-relaxed text-[#5E5C54] sm:text-base">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-3 space-y-2 rounded-xl border border-[#E8E1D5] bg-white p-4 sm:p-5">
                    {section.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#20231F]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A15B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Inline Stay Enquiry Callout */}
          <div className="mt-10 rounded-2xl border border-[#092E27]/20 bg-[#092E27] p-6 text-[#FAF8F2] sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              Stay in Bapatla
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#FAF8F2] sm:text-3xl">
              Book Your Room at {businessConfig.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#F5F0E5]/85">
              Conveniently located at {businessConfig.address.short}. Explore
              our Executive Rooms, Deluxe King Rooms, and spacious Suites or
              enquire directly with our 24-hour front desk.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/rooms"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#C6A15B] px-5 py-2.5 text-sm font-semibold text-[#071F1B] transition-colors hover:bg-[#b59049]"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#FAF8F2]/35 px-4 py-2.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              )}
              {phoneHref && (
                <a
                  href={phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#FAF8F2]/35 px-4 py-2.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
                >
                  <Phone className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>{businessConfig.contact.phoneDisplay}</span>
                </a>
              )}
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#092E27] transition-colors hover:text-[#7E6028]"
            >
              <ArrowLeft className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
              <span>Back to All Travel Guides</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section
          aria-label="Related Bapatla Travel Guides"
          className="border-t border-[#E8E1D5] bg-[#F5F0E5]/70 py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-semibold text-[#20231F] sm:text-3xl">
              More Guides for Your Stay
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection
        faqs={getBlogCategoryFaqs(post.category)}
        label={`${post.category} FAQs`}
        title="Common Questions on This Topic"
        description="Practical answers for travellers planning their trip and stay at Pagadala Grand Residency."
        surface="cream"
      />

      <FinalCTA />
    </>
  );
}
