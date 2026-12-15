"use client";

import { type FormEvent, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Compass,
  Home,
  LayoutGrid,
  MapPin,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { BlogCategory, BlogPost } from "@/types";
import { cn } from "@/lib/utils";
import {
  DesktopHeroCurveStroke,
  HeroBotanicalLattice,
} from "@/components/ui/HeroBotanicalLattice";
import { MobileHeroBotanicalLeaves } from "@/components/ui/MobileHeroBotanicalLeaves";
import { MobileHeroCurveImage } from "@/components/ui/MobileHeroCurveImage";
import { BlogCard } from "./BlogCard";

interface BlogDirectoryProps {
  posts: BlogPost[];
}

type CategoryTab = "All Articles" | BlogCategory;
type SortOption = "latest" | "oldest" | "shortest";

interface CategoryConfig {
  label: CategoryTab;
  mobileLabel: string;
  icon: LucideIcon;
}

const CATEGORIES: CategoryConfig[] = [
  { label: "All Articles", mobileLabel: "All", icon: LayoutGrid },
  { label: "Travel Guides", mobileLabel: "Guides", icon: Compass },
  { label: "Local Attractions", mobileLabel: "Attractions", icon: MapPin },
  { label: "Stay Experience", mobileLabel: "Stays", icon: BedDouble },
  { label: "Food & Dining", mobileLabel: "Dining", icon: UtensilsCrossed },
  { label: "Events & Culture", mobileLabel: "Events", icon: CalendarHeart },
];

const SPOTLIGHT_SLUGS = [
  "suryalanka-beach-complete-travel-guide-bapatla",
  "bhava-narayana-swamy-temple-bapatla-visitor-guide",
  "choosing-right-room-pagadala-grand-residency",
];

const PAGE_SIZE = 6;

function parseReadingMinutes(readingTime: string): number {
  const match = /\d+/.exec(readingTime);
  return match ? Number.parseInt(match[0], 10) : 5;
}

export function BlogDirectory({ posts }: BlogDirectoryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryTab>("All Articles");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("latest");
  const [currentPage, setCurrentPage] = useState(1);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const listingRef = useRef<HTMLDivElement | null>(null);

  const spotlightPosts = useMemo(() => {
    const resolved = SPOTLIGHT_SLUGS.map((slug) =>
      posts.find((post) => post.slug === slug)
    ).filter((post): post is BlogPost => Boolean(post));

    if (resolved.length > 0) return resolved;
    return posts.slice(0, 3);
  }, [posts]);

  const activeSpotlight = spotlightPosts[spotlightIndex % spotlightPosts.length];
  const primaryFeaturedSlug = spotlightPosts[0]?.slug;

  const normalizedQuery = query.trim().toLowerCase();

  const filteredAndSortedPosts = useMemo(() => {
    const filtered = posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All Articles" ||
        post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.category.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "oldest") {
        return a.publishedAt.localeCompare(b.publishedAt);
      }
      if (sortBy === "shortest") {
        return (
          parseReadingMinutes(a.readingTime) -
          parseReadingMinutes(b.readingTime)
        );
      }
      return b.publishedAt.localeCompare(a.publishedAt);
    });

    return sorted;
  }, [posts, selectedCategory, normalizedQuery, sortBy]);

  const showSpotlight =
    selectedCategory === "All Articles" &&
    !normalizedQuery &&
    currentPage === 1 &&
    Boolean(activeSpotlight);

  const gridSourcePosts =
    selectedCategory === "All Articles" && !normalizedQuery && primaryFeaturedSlug
      ? filteredAndSortedPosts.filter(
          (post) => post.slug !== primaryFeaturedSlug
        )
      : filteredAndSortedPosts;

  const totalPages = Math.max(1, Math.ceil(gridSourcePosts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedPosts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return gridSourcePosts.slice(start, start + PAGE_SIZE);
  }, [gridSourcePosts, safePage]);

  function scrollToListing() {
    if (listingRef.current) {
      listingRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleCategoryChange(category: CategoryTab) {
    setSelectedCategory(category);
    setCurrentPage(1);
  }

  function handlePageChange(nextPage: number) {
    const bounded = Math.max(1, Math.min(nextPage, totalPages));
    setCurrentPage(bounded);
    scrollToListing();
  }

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCurrentPage(1);
    scrollToListing();
  }

  function stepSpotlight(direction: -1 | 1) {
    setSpotlightIndex(
      (prev) =>
        (prev + direction + spotlightPosts.length) % spotlightPosts.length
    );
  }

  return (
    <div className="bg-[#FAF8F2]">
      {/* Split-Screen Editorial Hero */}
      <section aria-label="Travel Journal Overview" className="relative">
        <div className="relative overflow-hidden bg-[#092E27] text-[#FAF8F2]">
          {/* Desktop Right Beach Photo with Curved Forest Green Seam */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.85, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[60%] [--hcw:11rem] xl:[--hcw:14rem] lg:block"
          >
            <div
              className="relative h-full w-full"
              style={{
                clipPath:
                  "polygon(100% 0%, 100% 100%, calc(var(--hcw) * 0.0818) 100%, calc(var(--hcw) * 0.1366) 86.96%, calc(var(--hcw) * 0.1990) 73.83%, calc(var(--hcw) * 0.2693) 60.72%, calc(var(--hcw) * 0.3477) 47.77%, calc(var(--hcw) * 0.4347) 35.09%, calc(var(--hcw) * 0.5305) 22.82%, calc(var(--hcw) * 0.6355) 11.08%, calc(var(--hcw) * 0.7500) 0%)",
              }}
            >
              <Image
                src="/images/suryalanka-beach-bapatla.jpg"
                alt="Sunlit waves along Suryalanka Beach in Bapatla, Andhra Pradesh"
                fill
                priority
                sizes="60vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#051B16]/24 via-transparent to-[#071F1B]/14"
              />
            </div>
            {/* Smooth Curved Divider Between Forest Green Panel & Suryalanka Beach */}
            <DesktopHeroCurveStroke heightViewBox={420} />
          </motion.div>

          {/* Classic Indian Botanical-Lattice Pattern + Subtle Champagne-Gold Curved Accents */}
          <HeroBotanicalLattice />

          {/* Mobile Top-Right Botanical Leaves matching Reference */}
          <MobileHeroBotanicalLeaves />

          {/* Hero Foreground Copy */}
          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-7 pb-3 sm:px-6 sm:pt-9 sm:pb-4 lg:px-8 lg:py-14 xl:py-16">
            <div className="max-w-xl">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mb-2.5 flex items-center gap-3"
              >
                <span className="h-px w-7 bg-[#C6A15B]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                  Our Blog
                </span>
                <span
                  className="h-px w-7 bg-[#C6A15B] lg:hidden"
                  aria-hidden="true"
                />
              </motion.div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-serif text-[clamp(2.1rem,9vw,2.85rem)] font-semibold leading-[1.08] tracking-tight text-[#FAF8F2] lg:text-[46px] lg:leading-[1.12]"
              >
                Bapatla Travel &amp; Hospitality Guides
              </motion.h1>

              {/* Short Gold Accent Divider on Mobile Matching Reference */}
              <span
                aria-hidden="true"
                className="mt-3.5 block h-[1.5px] w-8 bg-[#C6A15B] lg:hidden"
              />

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-3 max-w-lg text-sm leading-relaxed text-[#F5F0E5]/90 sm:text-base"
              >
                Curated travel guides to Bapatla&apos;s beaches, temples,
                local attractions, food, events and comfortable stays at
                Pagadala Grand Residency.
              </motion.p>

              <motion.nav
                aria-label="Breadcrumb"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-5 sm:mt-6"
              >
                <ol className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/35 bg-[#071F1B]/85 px-3.5 py-1.5 text-xs text-[#F5F0E5]/85 backdrop-blur-xs">
                  <li>
                    <Link
                      href="/"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A15B]"
                    >
                      <Home className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                      <span>Home</span>
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-[#C6A15B]/75">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </li>
                  <li aria-current="page" className="font-semibold text-[#FAF8F2]">
                    Blog
                  </li>
                </ol>
              </motion.nav>
            </div>
          </div>

          {/* Mobile Suryalanka Beach Photo Stacked Cleanly Below Copy with Curved Gold Seam */}
          <MobileHeroCurveImage
            src="/images/suryalanka-beach-bapatla.jpg"
            alt="Sunlit waves along Suryalanka Beach in Bapatla, Andhra Pradesh"
          />
        </div>

        {/* Floating Search Bar Near Hero Bottom Edge */}
        <div className="relative z-30 mx-auto -mt-7 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              aria-label="Search Bapatla blog articles"
              className="flex w-full items-center gap-2 rounded-2xl border border-[#E8E1D5] bg-[#FFFFFF] p-1.5 shadow-[0_14px_34px_rgba(9,46,39,0.12)] transition-colors focus-within:border-[#C6A15B] lg:w-[440px]"
            >
              <Search
                className="ml-3 h-4 w-4 shrink-0 text-[#5E5C54]"
                aria-hidden="true"
              />
              <label htmlFor="blog-hero-search" className="sr-only">
                Search articles, travel tips, guides
              </label>
              <input
                id="blog-hero-search"
                name="blogSearch"
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search articles, travel tips, guides..."
                className="min-h-[42px] w-full bg-transparent px-1 text-sm text-[#20231F] placeholder:text-[#5E5C54] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCurrentPage(1);
                  }}
                  aria-label="Clear search query"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#5E5C54] transition-colors hover:bg-[#F5F0E5] hover:text-[#092E27]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="submit"
                aria-label="Search guides"
                className="inline-flex h-10 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#C6A15B] text-[#071F1B] transition-colors hover:bg-[#b59049]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <section
        aria-label="Bapatla Travel Guides Directory"
        className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-16 lg:px-8"
      >
        {/* Interactive Category Pills */}
        <div
          role="tablist"
          aria-label="Filter blog articles by category"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:mx-auto sm:w-fit sm:max-w-full sm:flex-wrap sm:justify-center sm:rounded-full sm:border sm:border-[#E8E1D5] sm:bg-[#FFFFFF] sm:p-1.5 sm:shadow-[0_6px_22px_rgba(9,46,39,0.05)]"
        >
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isActive = selectedCategory === category.label;

            return (
              <button
                key={category.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category.label)}
                className={cn(
                  "relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:border-0 sm:px-4 sm:py-2 sm:text-sm",
                  isActive
                    ? "border-[#092E27] text-[#FAF8F2]"
                    : "border-[#E8E1D5] bg-[#FFFFFF] text-[#20231F] hover:text-[#092E27] sm:bg-transparent"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="blog-active-category"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-full bg-[#092E27] shadow-xs"
                  />
                )}
                <Icon
                  className={cn(
                    "relative z-10 h-4 w-4 shrink-0",
                    isActive ? "text-[#C6A15B]" : "text-[#7E6028]"
                  )}
                  aria-hidden="true"
                />
                <span className="relative z-10 sm:hidden">
                  {category.mobileLabel}
                </span>
                <span className="relative z-10 hidden sm:inline">
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Article Spotlight */}
        {showSpotlight && activeSpotlight && (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-1 gap-5 overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#FFFFFF] p-3.5 shadow-[0_12px_34px_rgba(9,46,39,0.07)] sm:p-4 lg:mt-10 lg:grid-cols-12 lg:gap-7 lg:p-5"
          >
            {/* Left Large Image Carousel */}
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F5F0E5] lg:col-span-6 lg:min-h-[320px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpotlight.slug}
                  initial={prefersReducedMotion ? false : { opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0.4 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-full w-full"
                >
                  <Link
                    href={`/blog/${activeSpotlight.slug}`}
                    className="relative block h-full w-full"
                  >
                    <Image
                      src={activeSpotlight.image}
                      alt={activeSpotlight.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </Link>
                </motion.div>
              </AnimatePresence>

              {spotlightPosts.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepSpotlight(-1)}
                    aria-label="Previous featured guide"
                    className="absolute top-1/2 left-3 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#092E27] shadow-md transition-colors hover:bg-[#FFFFFF]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSpotlight(1)}
                    aria-label="Next featured guide"
                    className="absolute top-1/2 right-3 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#092E27] shadow-md transition-colors hover:bg-[#FFFFFF]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
                    {spotlightPosts.map((slide, idx) => {
                      const active = idx === spotlightIndex % spotlightPosts.length;
                      return (
                        <button
                          key={slide.slug}
                          type="button"
                          onClick={() => setSpotlightIndex(idx)}
                          aria-label={`View featured article ${idx + 1}: ${slide.title}`}
                          aria-current={active ? "true" : undefined}
                          className={cn(
                            "h-2 cursor-pointer rounded-full transition-all",
                            active
                              ? "w-6 bg-[#C6A15B]"
                              : "w-2 bg-[#FFFFFF]/80 hover:bg-[#FFFFFF]"
                          )}
                        />
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Right Featured Article Content */}
            <div className="flex flex-col justify-center px-1 py-1 sm:px-2 lg:col-span-6 lg:pr-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#092E27] px-3.5 py-1 font-semibold text-[#FAF8F2]">
                  <Sparkles
                    className="h-3.5 w-3.5 text-[#C6A15B]"
                    aria-hidden="true"
                  />
                  <span>Featured Guide</span>
                </span>
                <span className="inline-flex items-center rounded-full border border-[#C6A15B]/45 bg-[#F5F0E5] px-3 py-1 font-semibold text-[#7E6028]">
                  {activeSpotlight.category}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#20231F] sm:text-3xl lg:text-[32px]">
                <Link
                  href={`/blog/${activeSpotlight.slug}`}
                  className="transition-colors hover:text-[#092E27]"
                >
                  {activeSpotlight.title}
                </Link>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#5E5C54] sm:text-base">
                {activeSpotlight.excerpt}
              </p>

              <div className="mt-6">
                <Link
                  href={`/blog/${activeSpotlight.slug}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#092E27] px-6 py-2.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#C6A15B]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </motion.article>
        )}

        {/* Section Header + Sort Control */}
        <div
          id="blog-listing"
          ref={listingRef}
          className="mt-10 flex scroll-mt-24 flex-col gap-4 border-b border-[#E8E1D5]/80 pb-5 sm:mt-12 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#C6A15B]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7E6028]">
                Explore Our Blog
              </span>
            </div>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#20231F] sm:text-3xl lg:text-[34px]">
              {selectedCategory === "All Articles"
                ? "All Bapatla & Residency Guides"
                : selectedCategory}
            </h2>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs font-medium text-[#5E5C54]">
              {filteredAndSortedPosts.length}{" "}
              {filteredAndSortedPosts.length === 1 ? "Article" : "Articles"}
            </span>
            <div className="flex items-center gap-2">
              <label
                htmlFor="blog-sort"
                className="text-xs font-medium text-[#5E5C54]"
              >
                Sort by:
              </label>
              <select
                id="blog-sort"
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value as SortOption);
                  setCurrentPage(1);
                }}
                className="min-h-[40px] cursor-pointer rounded-lg border border-[#E8E1D5] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#20231F] focus:border-[#C6A15B] focus:outline-none sm:text-sm"
              >
                <option value="latest">Latest Posts</option>
                <option value="oldest">Oldest First</option>
                <option value="shortest">Quickest Read</option>
              </select>
            </div>
          </div>
        </div>

        {/* Articles Grid */}
        <AnimatePresence mode="wait">
          {paginatedPosts.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${normalizedQuery}-${sortBy}-${safePage}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
            >
              {paginatedPosts.map((post, idx) => (
                <BlogCard key={post.slug} post={post} index={idx} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty-search"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 rounded-2xl border border-[#E8E1D5] bg-[#FFFFFF] px-6 py-12 text-center shadow-xs"
            >
              <p className="font-serif text-2xl font-semibold text-[#20231F]">
                No Matching Guides Found
              </p>
              <p className="mt-2 text-sm text-[#5E5C54]">
                Try clearing your search term or selecting another category to
                browse all {posts.length} Bapatla travel and stay guides.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All Articles");
                  setQuery("");
                  setCurrentPage(1);
                }}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-[#092E27] px-6 py-2.5 text-xs font-semibold text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
              >
                Show All {posts.length} Guides
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Accessible Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Blog pagination"
            className="mt-10 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              aria-label="Previous page"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E8E1D5] bg-[#FFFFFF] text-[#20231F] transition-colors hover:border-[#092E27] hover:text-[#092E27] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            {Array.from({ length: totalPages }, (_, index) => {
              const pageNum = index + 1;
              const isCurrent = pageNum === safePage;

              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  aria-current={isCurrent ? "page" : undefined}
                  aria-label={`Page ${pageNum}`}
                  className={cn(
                    "inline-flex h-10 min-w-[40px] cursor-pointer items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors",
                    isCurrent
                      ? "border-[#092E27] bg-[#092E27] text-[#FAF8F2]"
                      : "border-[#E8E1D5] bg-[#FFFFFF] text-[#20231F] hover:border-[#C6A15B] hover:text-[#092E27]"
                  )}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              aria-label="Next page"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E8E1D5] bg-[#FFFFFF] text-[#20231F] transition-colors hover:border-[#092E27] hover:text-[#092E27] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </section>
    </div>
  );
}
