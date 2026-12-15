"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      aria-label="Welcome to Pagadala Grand Residency"
      className="relative overflow-hidden bg-[#092E27] text-[#FAF8F2]"
    >
      <div className="grid w-full grid-cols-1 lg:min-h-[450px] xl:min-h-[480px] lg:grid-cols-12">
        {/* Left Content Panel (~41.6% on Desktop) */}
        <div className="relative z-10 flex flex-col justify-center px-4 py-12 sm:px-6 sm:py-14 lg:col-span-5 lg:py-16 lg:pr-10 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {/* Subtle architectural botanical gold flourish */}
          <svg
            width="180"
            height="180"
            viewBox="0 0 180 180"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -left-6 text-[#C6A15B]/15"
          >
            <path
              d="M15 165C45 120 85 95 145 85"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M35 170C55 130 95 110 155 115"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="88" cy="112" r="36" stroke="currentColor" strokeWidth="0.9" />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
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

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F5F0E5]/80 sm:text-[15px]">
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

        {/* Right Hero Room Photograph (~58.4% on Desktop) */}
        <motion.div
          initial={{ opacity: 0.85, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:min-h-[450px] xl:min-h-[480px]"
        >
          <Image
            src="/images/hero-luxury-room-bapatla.jpg"
            alt="Sunlit hotel guestroom with crisp white bedding and deep forest green accents at Pagadala Grand Residency, Bapatla"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center"
          />
          {/* Subtle forest green edge blend on desktop & bottom scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092E27]/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#092E27] lg:via-[#092E27]/20 lg:to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
