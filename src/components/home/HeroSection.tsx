"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  DesktopHeroCurveStroke,
  HeroBotanicalLattice,
} from "@/components/ui/HeroBotanicalLattice";
import { MobileHeroBotanicalLeaves } from "@/components/ui/MobileHeroBotanicalLeaves";
import { MobileHeroCurveImage } from "@/components/ui/MobileHeroCurveImage";

const MOBILE_HOME_SLIDES = [
  {
    src: "/images/hero-luxury-room-bapatla.jpg",
    alt: "Sunlit hotel guestroom with crisp white bedding and deep forest green accents at Pagadala Grand Residency, Bapatla",
  },
  {
    src: "/images/executive-room-pagadala-grand.jpg",
    alt: "Executive Room with walnut headboard, crisp white linens, and work desk at Pagadala Grand Residency, Bapatla",
  },
  {
    src: "/images/suite-room-pagadala-grand.jpg",
    alt: "Spacious Suite Room with separate sofa lounge and bedroom at Pagadala Grand Residency, Bapatla",
  },
];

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
        className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[60%] [--hcw:11rem] xl:[--hcw:14rem] lg:block"
      >
        <div
          className="relative h-full w-full"
          style={{
            clipPath:
              "polygon(100% 0%, 100% 100%, calc(var(--hcw) * 0.0818) 100%, calc(var(--hcw) * 0.1366) 86.84%, calc(var(--hcw) * 0.1990) 73.69%, calc(var(--hcw) * 0.2693) 60.62%, calc(var(--hcw) * 0.3477) 47.75%, calc(var(--hcw) * 0.4347) 35.16%, calc(var(--hcw) * 0.5305) 22.94%, calc(var(--hcw) * 0.6355) 11.19%, calc(var(--hcw) * 0.7500) 0%)",
          }}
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
            className="absolute inset-0 bg-gradient-to-r from-[#051B16]/22 via-transparent to-[#071F1B]/12"
          />
        </div>
        <DesktopHeroCurveStroke heightViewBox={500} />
      </motion.div>

      {/* Classic Indian Botanical-Lattice Pattern + Subtle Champagne-Gold Curved Accents */}
      <HeroBotanicalLattice />

      {/* Mobile Top-Right Botanical Leaves matching Reference */}
      <MobileHeroBotanicalLeaves />

      {/* Foreground Grid */}
      <div className="relative z-10 mx-auto max-w-7xl lg:flex lg:min-h-[460px] lg:items-center lg:px-8 xl:min-h-[500px]">
        <div className="px-4 pt-7 pb-2 sm:px-6 sm:pt-9 sm:pb-3 lg:max-w-xl lg:px-0 lg:py-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#C6A15B]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C6A15B]">
              Welcome To
            </span>
            <span
              className="h-px w-8 bg-[#C6A15B] lg:hidden"
              aria-hidden="true"
            />
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h1 className="font-serif text-[clamp(2.35rem,10.2vw,3.1rem)] font-semibold leading-[1.06] tracking-tight text-[#FAF8F2] lg:text-[52px] lg:leading-[1.08]">
              Pagadala Grand Residency
            </h1>

            <p className="mt-2.5 font-serif text-lg italic text-[#F5F0E5]/95 sm:mt-3 sm:text-xl">
              A Comfortable &amp; Elegant Stay in Bapatla
            </p>
          </motion.div>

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
            className="mt-3 max-w-md text-sm leading-relaxed text-[#F5F0E5]/85 sm:mt-4 sm:text-[15px]"
          >
            Experience warm hospitality, modern comfort and a convenient
            location for your business, family or leisure stay.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.42,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md lg:mt-7 lg:flex lg:max-w-none lg:flex-wrap lg:items-center lg:gap-3.5"
          >
            <Link
              href="/rooms"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#C6A15B] px-3.5 py-3 text-[13px] font-semibold text-[#071F1B] shadow-sm transition-colors hover:bg-[#b59049] min-[390px]:px-4 min-[390px]:text-sm lg:rounded-lg lg:px-6"
            >
              <span>Explore Rooms</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#FAF8F2]/55 bg-[#071F1B]/30 px-3.5 py-3 text-[13px] font-medium text-[#FAF8F2] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] min-[390px]:px-4 min-[390px]:text-sm lg:rounded-lg lg:border-[#FAF8F2]/40 lg:bg-transparent lg:px-6"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>

        {/* Mobile Room Photography with Sweeping S-Wave Gold Seam & 3-Dot Switcher */}
        <MobileHeroCurveImage slides={MOBILE_HOME_SLIDES} />
      </div>
    </section>
  );
}
