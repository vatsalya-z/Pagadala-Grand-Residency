"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Welcome to Pagadala Grand Residency"
      className="relative overflow-hidden bg-[#092E27] text-[#FAF8F2]"
    >
      {/* Desktop Right Room Photograph with Smooth Champagne-Gold Curved Seam */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0.85, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block"
      >
        <Image
          src="/images/hero-luxury-room-bapatla.jpg"
          alt="Sunlit hotel guestroom with crisp white bedding and deep forest green accents at Pagadala Grand Residency, Bapatla"
          fill
          priority
          sizes="60vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#092E27]/40 via-transparent to-[#071F1B]/20"
        />
        <svg
          viewBox="0 0 220 500"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-y-0 left-0 h-full w-44 xl:w-56"
        >
          <path
            d="M0,0 L165,0 C95,145 48,325 18,500 L0,500 Z"
            fill="#092E27"
          />
          <path
            d="M165,0 C95,145 48,325 18,500"
            fill="none"
            stroke="#C6A15B"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
        </svg>
      </motion.div>

      {/* Subtle Decorative Botanical Motif Top-Left */}
      <svg
        width="180"
        height="180"
        viewBox="0 0 180 180"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -left-6 text-[#C6A15B]/15"
      >
        <path
          d="M18 164C54 114 96 86 160 72"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="92" cy="96" r="42" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Foreground Grid (Stacked on Mobile, Left Panel on Desktop) */}
      <div className="relative z-10 mx-auto max-w-7xl lg:flex lg:min-h-[460px] lg:items-center lg:px-8 xl:min-h-[500px]">
        <div className="px-4 pt-10 pb-9 sm:px-6 sm:pt-12 sm:pb-11 lg:max-w-xl lg:px-0 lg:py-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C6A15B]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C6A15B]">
                Welcome To
              </span>
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF8F2] sm:text-5xl lg:text-[52px]">
              Pagadala Grand Residency
            </h1>

            <p className="mt-3 font-serif text-lg italic text-[#F5F0E5]/95 sm:text-xl">
              A Comfortable &amp; Elegant Stay in Bapatla
            </p>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F5F0E5]/85 sm:text-[15px]">
              Experience warm hospitality, modern comfort and a convenient
              location for your business, family or leisure stay.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/rooms"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#071F1B] shadow-sm transition-colors hover:bg-[#b59049]"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#FAF8F2]/40 bg-transparent px-6 py-3 text-sm font-medium text-[#FAF8F2] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Mobile Room Photograph Stacked Cleanly Below Copy */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.85, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:hidden"
        >
          <Image
            src="/images/hero-luxury-room-bapatla.jpg"
            alt="Sunlit hotel guestroom with crisp white bedding and deep forest green accents at Pagadala Grand Residency, Bapatla"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092E27]/35 via-transparent to-[#092E27]/35"
          />
        </motion.div>
      </div>
    </section>
  );
}
