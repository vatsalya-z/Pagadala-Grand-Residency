"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeroSlide {
  src: string;
  alt: string;
}

interface MobileHeroCurveImageProps {
  src?: string;
  alt?: string;
  slides?: HeroSlide[];
  objectPosition?: string;
  className?: string;
}

export function MobileHeroCurveImage({
  src,
  alt = "",
  slides,
  objectPosition = "object-center",
  className,
}: MobileHeroCurveImageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const items: HeroSlide[] =
    slides && slides.length > 0 ? slides : src ? [{ src, alt }] : [];
  const activeSlide = items[activeIndex % Math.max(items.length, 1)];

  if (!activeSlide) {
    return null;
  }

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-[#092E27] lg:hidden",
        className
      )}
    >
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0.9, scale: 1.04, clipPath: "inset(0 0 8% 0)" }
        }
        animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[4/3] w-full sm:aspect-[16/10]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.src}
            initial={prefersReducedMotion ? false : { opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0.35 }}
            transition={{ duration: 0.3 }}
            className="relative h-full w-full"
          >
            <Image
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 1px"
              className={cn("object-cover", objectPosition)}
            />
          </motion.div>
        </AnimatePresence>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071F1B]/30 via-transparent to-transparent"
        />
      </motion.div>

      {/* Sweeping asymmetric S-wave transition + animated champagne-gold ribbon */}
      <svg
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-px inset-x-0 z-10 h-[72px] w-full sm:h-24"
      >
        <path
          d="M0,0 L400,0 L400,4 C340,48 275,54 200,50 C115,46 55,46 0,86 Z"
          fill="#092E27"
        />
        <motion.path
          d="M0,86 C55,46 115,46 200,50 C275,54 340,48 400,4"
          fill="none"
          stroke="#C6A15B"
          strokeOpacity="0.92"
          strokeWidth="2.8"
          initial={
            prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }
          }
          animate={{ pathLength: 1, opacity: 0.92 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Optional bottom-center dots for multi-slide mobile hero */}
      {items.length > 1 && (
        <div
          role="tablist"
          aria-label="Featured residency room photos"
          className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-2.5"
        >
          {items.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`View room photo ${idx + 1} of ${items.length}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "h-2.5 w-2.5 cursor-pointer rounded-full transition-transform duration-200",
                  isSelected
                    ? "scale-110 bg-[#C6A15B] ring-2 ring-[#C6A15B]/35"
                    : "bg-[#FFFFFF]/90 hover:bg-[#FFFFFF]"
                )}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

interface MobileHeroCurveDividerProps {
  bottomFill?: string;
}

export function MobileHeroCurveDivider({
  bottomFill = "#FAF8F2",
}: MobileHeroCurveDividerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative h-14 w-full overflow-hidden bg-[#092E27] sm:h-16 lg:hidden">
      <svg
        viewBox="0 0 400 72"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px inset-x-0 h-full w-full"
      >
        <path
          d="M0,72 L400,72 L400,6 C340,36 275,40 200,37 C115,34 55,34 0,62 Z"
          fill={bottomFill}
        />
        <motion.path
          d="M0,62 C55,34 115,34 200,37 C275,40 340,36 400,6"
          fill="none"
          stroke="#C6A15B"
          strokeOpacity="0.9"
          strokeWidth="2.4"
          initial={
            prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }
          }
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
