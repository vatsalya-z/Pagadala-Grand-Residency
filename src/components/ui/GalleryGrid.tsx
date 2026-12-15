"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryCategory, GalleryImage } from "@/types";
import { cn } from "@/lib/utils";

interface GalleryGridProps {
  images: GalleryImage[];
  variant?: "preview" | "full";
  showFilters?: boolean;
}

const CATEGORIES: Array<"All" | GalleryCategory> = [
  "All",
  "Rooms",
  "Exterior",
  "Interiors",
  "Banquet & Dining",
];

export function GalleryGrid({
  images,
  variant = "preview",
  showFilters = false,
}: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryCategory
  >("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleImages = useMemo(() => {
    if (!showFilters || selectedCategory === "All") return images;
    return images.filter((img) => img.category === selectedCategory);
  }, [images, selectedCategory, showFilters]);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleImages.length) % visibleImages.length
    );
  }, [visibleImages.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleImages.length
    );
  }, [visibleImages.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeImage =
    activeIndex !== null ? visibleImages[activeIndex] ?? null : null;

  return (
    <>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="mb-6 flex flex-wrap items-center gap-2 sm:mb-8"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === "All"
                ? images.length
                : images.filter((img) => img.category === category).length;

            if (count === 0 && category !== "All") return null;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm cursor-pointer",
                  isSelected
                    ? "bg-[#092E27] text-[#FAF8F2] shadow-xs"
                    : "border border-[#E8E1D5] bg-white text-[#20231F] hover:border-[#C6A15B]"
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "text-[11px]",
                    isSelected ? "text-[#C6A15B]" : "text-[#5E5C54]"
                  )}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div
        className={cn(
          variant === "preview"
            ? "grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4"
            : "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5"
        )}
      >
        {visibleImages.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View larger image: ${item.caption}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E8E1D5] bg-[#F5F0E5] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes={
                variant === "preview"
                  ? "(max-width: 640px) 50vw, 22vw"
                  : "(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
              }
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#071F1B]/80 via-[#071F1B]/10 to-transparent opacity-100 sm:opacity-0 transition-opacity duration-300 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5 sm:p-3 opacity-100 sm:opacity-0 transition-opacity duration-300 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
              <span className="truncate text-[11px] sm:text-xs font-medium text-[#FAF8F2] drop-shadow">
                {item.caption}
              </span>
              <span className="inline-flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full bg-[#FAF8F2]/90 text-[#092E27]">
                <Expand className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeImage && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${activeImage.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071F1B]/92 p-3 sm:p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#C6A15B]/30 bg-[#092E27] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#123D34] px-4 py-3 text-[#FAF8F2] sm:px-6">
              <div className="min-w-0 pr-3">
                <p className="truncate font-serif text-lg font-semibold sm:text-xl">
                  {activeImage.caption}
                </p>
                <p className="text-xs text-[#F5F0E5]/75">
                  {activeImage.category} &middot; {activeIndex + 1} of{" "}
                  {visibleImages.length}
                </p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FAF8F2]/20 bg-[#071F1B] text-[#FAF8F2] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full bg-[#071F1B]">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
                priority
              />

              {visibleImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#FAF8F2]/25 bg-[#071F1B]/80 text-[#FAF8F2] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#FAF8F2]/25 bg-[#071F1B]/80 text-[#FAF8F2] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
