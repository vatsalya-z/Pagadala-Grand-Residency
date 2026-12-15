"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";
import {
  DesktopHeroCurveStroke,
  HeroBotanicalLattice,
} from "@/components/ui/HeroBotanicalLattice";
import { MobileHeroBotanicalLeaves } from "@/components/ui/MobileHeroBotanicalLeaves";
import {
  MobileHeroCurveDivider,
  MobileHeroCurveImage,
} from "@/components/ui/MobileHeroCurveImage";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  label: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel: string;
  badge?: ReactNode;
}

export function PageHero({
  label,
  title,
  description,
  breadcrumbLabel,
  imageSrc,
  imageAlt = "",
  ariaLabel,
  badge,
}: PageHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasImage = Boolean(imageSrc);

  return (
    <section
      aria-label={ariaLabel}
      className="relative overflow-hidden bg-[#092E27] text-[#FAF8F2]"
    >
      {/* Desktop Right Photograph with Smooth Champagne-Gold Curved Seam */}
      {imageSrc && (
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
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              sizes="60vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#051B16]/22 via-transparent to-[#071F1B]/12"
            />
          </div>
          <DesktopHeroCurveStroke heightViewBox={420} />
        </motion.div>
      )}

      {/* Classic Indian Botanical-Lattice Pattern + Subtle Champagne-Gold Curved Accents */}
      <HeroBotanicalLattice fullWidth={!hasImage} />

      {/* Mobile Top-Right Botanical Leaves matching Reference */}
      <MobileHeroBotanicalLeaves />

      {/* Foreground Content */}
      <div
        className={cn(
          "relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          hasImage
            ? "pt-7 pb-3 sm:pt-9 sm:pb-4 lg:flex lg:min-h-[330px] lg:items-center lg:py-14 xl:min-h-[360px]"
            : "pt-7 pb-4 sm:pt-9 sm:pb-5 lg:py-14"
        )}
      >
        <div
          className={cn(
            hasImage ? "max-w-xl lg:max-w-[490px] xl:max-w-[530px]" : "max-w-2xl"
          )}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2.5 flex items-center gap-3"
          >
            <span className="h-px w-7 bg-[#C6A15B]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
              {label}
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
            className="font-serif text-[clamp(2.1rem,9vw,2.85rem)] font-semibold leading-[1.08] tracking-tight text-[#FAF8F2] lg:text-[46px] lg:leading-[1.1]"
          >
            {title}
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
            {description}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3"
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

      {/* Mobile Image Below Content Panel with Sweeping Champagne-Gold S-Wave */}
      {imageSrc ? (
        <MobileHeroCurveImage src={imageSrc} alt={imageAlt} />
      ) : (
        <MobileHeroCurveDivider />
      )}
    </section>
  );
}
