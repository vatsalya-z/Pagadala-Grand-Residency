"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent as ReactTouchEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryImage } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface RoomsGallerySectionProps {
  images: GalleryImage[];
}

export function RoomsGallerySection({ images }: RoomsGallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) >= 40) {
      if (delta < 0) showNext();
      else showPrev();
    }
  };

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
    activeIndex !== null ? images[activeIndex] ?? null : null;

  return (
    <section
      aria-label="Room Gallery"
      className="border-t border-[#E8E1D5] bg-[#F5F0E5]/70 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Room Gallery"
          title="Explore Every Detail"
          description="Take a closer look at our rooms, interiors and ambience through our gallery."
          align="center"
        />

        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4 lg:gap-4 xl:grid-cols-5">
          {images.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.38,
                delay: Math.min((idx % 5) * 0.05, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setActiveIndex(idx)}
              aria-label={`View larger photo: ${item.caption}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071F1B]/80 via-[#071F1B]/10 to-transparent opacity-100 sm:opacity-0 transition-opacity duration-300 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5 opacity-100 sm:opacity-0 transition-opacity duration-300 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                <span className="truncate text-[11px] font-medium text-[#FAF8F2] drop-shadow">
                  {item.caption}
                </span>
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FAF8F2]/90 text-[#092E27]">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Animated Accessible Lightbox */}
      <AnimatePresence>
        {activeImage && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${activeImage.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071F1B]/92 p-3 sm:p-5 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#C6A15B]/35 bg-[#092E27] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="flex items-center justify-between border-b border-[#123D34] px-4 py-3 text-[#FAF8F2] sm:px-6">
                <div className="min-w-0 pr-3">
                  <p className="truncate font-serif text-lg font-semibold sm:text-xl">
                    {activeImage.caption}
                  </p>
                  <p className="text-xs text-[#F5F0E5]/75">
                    {activeImage.category} &middot; {activeIndex + 1} of{" "}
                    {images.length}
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

                {images.length > 1 && (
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
