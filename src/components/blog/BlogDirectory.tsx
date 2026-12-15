"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Search, Sparkles, X } from "lucide-react";
import type { BlogCategory, BlogPost } from "@/types";
import { cn } from "@/lib/utils";
import { BlogCard } from "./BlogCard";

interface BlogDirectoryProps {
  posts: BlogPost[];
}

const CATEGORIES: Array<"All Guides" | BlogCategory> = [
  "All Guides",
  "Beaches & Nature",
  "Temples & Heritage",
  "Stay & Rooms",
  "Food & Dining",
  "Events & Travel Tips",
];

export function BlogDirectory({ posts }: BlogDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All Guides" | BlogCategory
  >("All Guides");
  const [query, setQuery] = useState("");

  const featuredPost = useMemo(
    () => posts.find((post) => post.featured) ?? posts[0],
    [posts]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All Guides" || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.category.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [posts, selectedCategory, normalizedQuery]);

  const showSpotlight =
    selectedCategory === "All Guides" &&
    !normalizedQuery &&
    Boolean(featuredPost);

  const gridPosts = showSpotlight
    ? filteredPosts.filter((post) => post.slug !== featuredPost.slug)
    : filteredPosts;

  return (
    <section aria-label="Bapatla Travel Guides Directory" className="bg-[#FAF8F2]">
      {/* Sticky Filter Tabs & Search Strip */}
      <div className="sticky top-[72px] lg:top-20 z-30 border-b border-[#E8E1D5] bg-[#FAF8F2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-1 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter travel guides by topic"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto sm:gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === "All Guides"
                  ? posts.length
                  : posts.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "relative inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-2 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm cursor-pointer",
                    isActive
                      ? "font-semibold text-[#092E27]"
                      : "text-[#5E5C54] hover:text-[#092E27]"
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "text-[11px]",
                      isActive ? "text-[#7E6028]" : "text-[#5E5C54]"
                    )}
                  >
                    ({count})
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="blog-filter-underline"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 36,
                      }}
                      className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-[#C6A15B]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-64 shrink-0">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5C54]"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              name="blogSearch"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Bapatla guides..."
              aria-label="Search travel guides"
              className="w-full rounded-full border border-[#E8E1D5] bg-white py-2 pr-9 pl-9 text-xs text-[#20231F] placeholder:text-[#5E5C54] focus:border-[#C6A15B] focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-full text-[#5E5C54] hover:bg-[#F5F0E5] hover:text-[#092E27] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Listing Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        {/* Featured Spotlight Article */}
        {showSpotlight && featuredPost && (
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#C6A15B]/50 bg-white shadow-[0_10px_32px_rgba(9,46,39,0.07)] lg:mb-12 lg:grid-cols-12"
          >
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F0E5] lg:col-span-6 lg:aspect-auto lg:min-h-[320px]"
            >
              <Image
                src={featuredPost.image}
                alt={featuredPost.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out hover:scale-105"
              />
            </Link>

            <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#092E27] px-3 py-1 font-semibold text-[#C6A15B]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>Featured Guide</span>
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#C6A15B]/45 bg-[#F5F0E5] px-2.5 py-0.5 font-semibold text-[#7E6028]">
                    {featuredPost.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#5E5C54]">
                    <Clock className="h-3.5 w-3.5 text-[#7E6028]" aria-hidden="true" />
                    <span>{featuredPost.readingTime}</span>
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#20231F] sm:text-3xl">
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="transition-colors hover:text-[#092E27]"
                  >
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#5E5C54] sm:text-base">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#092E27] px-5 py-2.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.article>
        )}

        {/* Active Result Count */}
        <div className="mb-6 flex items-center justify-between gap-2">
          <h2 className="font-serif text-2xl font-semibold text-[#20231F] sm:text-3xl">
            {selectedCategory === "All Guides"
              ? "All Bapatla & Residency Guides"
              : selectedCategory}
          </h2>
          <span className="text-xs font-medium text-[#5E5C54] sm:text-sm">
            {filteredPosts.length}{" "}
            {filteredPosts.length === 1 ? "Article" : "Articles"}
          </span>
        </div>

        {/* Articles Grid */}
        <AnimatePresence mode="wait">
          {gridPosts.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${normalizedQuery}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
            >
              {gridPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </motion.div>
          ) : (
            <div className="rounded-2xl border border-[#E8E1D5] bg-white px-6 py-12 text-center">
              <p className="font-serif text-2xl font-semibold text-[#20231F]">
                No Matching Guides Found
              </p>
              <p className="mt-2 text-sm text-[#5E5C54]">
                Try clearing your search or selecting another travel topic.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All Guides");
                  setQuery("");
                }}
                className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-[#092E27] px-5 py-2 text-xs font-medium text-[#FAF8F2] transition-colors hover:bg-[#123D34] cursor-pointer"
              >
                Show All {posts.length} Guides
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
