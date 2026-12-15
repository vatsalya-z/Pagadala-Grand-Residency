"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";

interface PageHeroProps {
  label: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  imageSrc: string;
  imageAlt: string;
  ariaLabel: string;
  badge?: ReactNode;
}

export function PageHero({
  label,
  title,
  description,
  breadcrumbLabel,
  imageSrc,
  imageAlt,
  ariaLabel,
  badge,
}: PageHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label={ariaLabel}
      className="relative overflow-hidden bg-[#092E27] text-[#FAF8F2]"
    >
      {/* Mobile Full-Bleed Image + Deep Forest Green Gradient Scrim */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#092E27]/95 via-[#092E27]/82 to-[#092E27]/58"
        />
      </div>

      {/* Desktop Right Photograph with Smooth Champagne-Gold Curved Seam */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0.85, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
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
          viewBox="0 0 220 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-y-0 left-0 h-full w-44 xl:w-56"
        >
          <path
            d="M0,0 L165,0 C95,120 48,275 18,420 L0,420 Z"
            fill="#092E27"
          />
          <path
            d="M165,0 C95,120 48,275 18,420"
            fill="none"
            stroke="#C6A15B"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
        </svg>
      </motion.div>

      {/* Subtle Decorative Botanical Motif Top-Left */}
      <svg
        width="160"
        height="160"
        viewBox="0 0 160 160"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -left-6 text-[#C6A15B]/15"
      >
        <path
          d="M16 144C52 96 84 68 140 52"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="80" cy="84" r="38" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-11 sm:pb-12 lg:flex lg:min-h-[330px] lg:items-center lg:px-8 lg:py-14 xl:min-h-[360px]">
        <div className="max-w-xl lg:max-w-[490px] xl:max-w-[530px]">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-2.5 flex items-center gap-3">
              <span className="h-px w-7 bg-[#C6A15B]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                {label}
              </span>
            </div>

            <h1 className="font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-[#FAF8F2] sm:text-4xl lg:text-[46px]">
              {title}
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F5F0E5]/90 sm:text-base">
              {description}
            </p>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <nav aria-label="Breadcrumb">
              <ol className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/35 bg-[#071F1B]/85 px-3.5 py-1.5 text-xs text-[#F5F0E5]/85 backdrop-blur-xs">
                <li>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A15B]"
                  >
                    <Home
                      className="h-3.5 w-3.5 text-[#C6A15B]"
                      aria-hidden="true"
                    />
                    <span>Home</span>
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#C6A15B]/75">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li aria-current="page" className="font-semibold text-[#FAF8F2]">
                  {breadcrumbLabel}
                </li>
              </ol>
            </nav>

            {badge}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
