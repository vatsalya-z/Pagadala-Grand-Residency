"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { businessConfig } from "@/config/business";

export function RoomsHero() {
  return (
    <section
      aria-label="Rooms and Accommodation Overview"
      className="relative overflow-hidden bg-[#092E27] text-[#FAF8F2]"
    >
      <div className="grid w-full grid-cols-1 lg:min-h-[350px] xl:min-h-[375px] lg:grid-cols-12">
        {/* Left Editorial Content Panel */}
        <div className="relative z-10 flex flex-col justify-center px-4 py-7 sm:px-6 sm:py-10 lg:col-span-5 lg:py-12 lg:pr-10 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {/* Subtle decorative botanical flourish */}
          <motion.svg
            width="156"
            height="156"
            viewBox="0 0 156 156"
            fill="none"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -bottom-6 -left-6 text-[#C6A15B]/15"
          >
            <path
              d="M12 144C38 104 72 82 128 74"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="76" cy="96" r="32" stroke="currentColor" strokeWidth="0.9" />
          </motion.svg>

          {/* Breadcrumb Navigation */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-3"
          >
            <ol className="flex items-center gap-2 text-xs text-[#F5F0E5]/75">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#C6A15B]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#C6A15B]">
                /
              </li>
              <li aria-current="page" className="font-medium text-[#FAF8F2]">
                Rooms
              </li>
            </ol>
          </motion.nav>

          {/* Staggered Label, Heading & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="mb-2 flex items-center gap-3">
              <span className="h-px w-7 bg-[#C6A15B]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                Our Rooms
              </span>
            </div>

            <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#FAF8F2] sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
              Stay in Comfort &amp; Style
            </h1>

            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#F5F0E5]/85 sm:text-base">
              Thoughtfully maintained rooms and spacious suites in Bapatla for
              restful business, family, and coastal stays.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/35 bg-[#071F1B]/70 px-3.5 py-1.5 text-xs text-[#F5F0E5]/90">
              <Clock className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
              <span>
                Check-in {businessConfig.checkInTime} &middot; Check-out{" "}
                {businessConfig.checkOutTime}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Hero Photograph */}
        <motion.div
          initial={{ opacity: 0.85, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[16/9] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[350px] xl:min-h-[375px]"
        >
          <Image
            src="/images/hero-luxury-room-bapatla.jpg"
            alt="Sunlit hotel guestroom with crisp white bedding and deep forest green accents at Pagadala Grand Residency, Bapatla"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092E27]/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#092E27] lg:via-[#092E27]/25 lg:to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
