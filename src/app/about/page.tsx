import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Clock,
  HeartHandshake,
  MapPin,
  Star,
  Utensils,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { attractionsData } from "@/data/attractions";
import { aboutFaqs } from "@/data/faqs";
import { AttractionCard } from "@/components/ui/AttractionCard";
import { FaqSection } from "@/components/ui/FaqSection";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FinalCTA } from "@/components/home/FinalCTA";
import { createPageMetadata } from "@/lib/metadata";
import { getAboutPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "About Us | Pagadala Grand Residency, Bapatla",
  description:
    "Learn about Pagadala Grand Residency, a 3-star hotel on AG College Road, Bapatla with clean AC rooms, Bommarillu family dining, and an AC banquet hall.",
  path: "/about",
  ogImage: "/images/pagadala-grand-entrance-bapatla.jpg",
  ogImageAlt:
    "Main entrance and signage of Pagadala Grand Residency and Bommarillu Grand Family Restaurant in Bapatla",
  keywords: [
    "About Pagadala Grand Residency",
    "3-star hotel Bapatla",
    "Bommarillu Grand Family Restaurant",
    "banquet hall Bapatla",
    "AG College Road Bapatla hotel",
  ],
});

export default function AboutPage() {
  const jsonLd = getAboutPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        ariaLabel="About Pagadala Grand Residency"
        label="About Our Residency"
        title="A Trusted Hotel in the Heart of Bapatla"
        description="A 3-star hotel offering comfortable air-conditioned rooms, on-site family dining, banquet facilities, and warm hospitality."
        breadcrumbLabel="About"
      />

      <section className="bg-[#FAF8F2] py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#FAF8F2] shadow-[0_12px_32px_rgba(9,46,39,0.08)] lg:col-span-6">
            <Image
              src="/images/pagadala-grand-entrance-bapatla.jpg"
              alt="Pagadala Grand Residency main entrance and Bommarillu Grand Family Restaurant signage on AG College Road, Bapatla"
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#092E27]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/50 bg-[#F5F0E5] px-3 py-1">
                <Star
                  className="h-3.5 w-3.5 fill-[#C6A15B] text-[#C6A15B]"
                  aria-hidden="true"
                />
                <span>
                  {businessConfig.googleProfile.rating} / 5 (
                  {businessConfig.googleProfile.reviewCount} Google Reviews)
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-white px-3 py-1 text-[#5E5C54]">
                <Clock
                  className="h-3.5 w-3.5 text-[#7E6028]"
                  aria-hidden="true"
                />
                <span>
                  Check-in {businessConfig.checkInTime} &middot; Check-out{" "}
                  {businessConfig.checkOutTime}
                </span>
              </span>
            </div>

            <h2 className="font-serif text-2xl font-semibold text-[#20231F] sm:text-3xl">
              Warm Hospitality on AG College Road
            </h2>
            <p className="text-sm leading-relaxed text-[#5E5C54] sm:text-base">
              Pagadala Grand Residency is located at {businessConfig.address.full}.
              Designed for families, business visitors, and coastal travellers,
              the property pairs neat, spacious air-conditioned rooms with
              connected dining at Bommarillu Grand Family Restaurant, a banquet
              and function hall, elevator access, and ample on-site parking.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              <div className="rounded-xl border border-[#E8E1D5] bg-white p-3.5">
                <BedDouble
                  className="h-5 w-5 text-[#7E6028]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs sm:text-sm font-semibold text-[#20231F]">
                  Spacious Rooms
                </p>
              </div>
              <div className="rounded-xl border border-[#E8E1D5] bg-white p-3.5">
                <Utensils
                  className="h-5 w-5 text-[#7E6028]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs sm:text-sm font-semibold text-[#20231F]">
                  On-Site Dining
                </p>
              </div>
              <div className="rounded-xl border border-[#E8E1D5] bg-white p-3.5">
                <MapPin
                  className="h-5 w-5 text-[#7E6028]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs sm:text-sm font-semibold text-[#20231F]">
                  Prime Location
                </p>
              </div>
              <div className="rounded-xl border border-[#E8E1D5] bg-white p-3.5">
                <HeartHandshake
                  className="h-5 w-5 text-[#7E6028]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs sm:text-sm font-semibold text-[#20231F]">
                  24h Front Desk
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/rooms"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#092E27] px-5 py-2.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
              >
                <span>Explore Our Rooms</span>
                <ArrowRight
                  className="h-4 w-4 text-[#C6A15B]"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E8E1D5] bg-white px-5 py-2.5 text-sm font-medium text-[#20231F] transition-colors hover:border-[#092E27]"
              >
                View Photo Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Property Quick Facts (Entity Consistency Summary) */}
      <section
        aria-label="Property Quick Facts"
        className="border-t border-[#E8E1D5] bg-[#FFFFFF] py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              label="Property Overview"
              title="Pagadala Grand Residency at a Glance"
              align="left"
            />
            <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wider text-[#092E27]">
              <Link href="/blog" className="hover:text-[#7E6028]">
                Bapatla Travel Guides &rarr;
              </Link>
              <Link href="/contact" className="hover:text-[#7E6028]">
                Direct Enquiries &rarr;
              </Link>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] p-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#7E6028]">
                Property Category
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#20231F]">
                {businessConfig.starClass} &middot; Bapatla
              </dd>
            </div>
            <div className="rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] p-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#7E6028]">
                Address &amp; Landmark
              </dt>
              <dd className="mt-1 text-sm text-[#5E5C54]">
                {businessConfig.address.short}
              </dd>
            </div>
            <div className="rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] p-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#7E6028]">
                Dining &amp; Events
              </dt>
              <dd className="mt-1 text-sm text-[#5E5C54]">
                Bommarillu Grand Family Restaurant &amp; AC Banquet Hall
              </dd>
            </div>
            <div className="rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] p-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#7E6028]">
                Front Desk &amp; Timings
              </dt>
              <dd className="mt-1 text-sm text-[#5E5C54]">
                24-Hour Front Desk &middot; In {businessConfig.checkInTime} /
                Out {businessConfig.checkOutTime}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        id="nearby-attractions"
        className="scroll-mt-36 border-t border-[#E8E1D5] bg-[#F5F0E5]/70 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Explore Bapatla"
            title="Nearby Attractions"
            description="Popular beaches and cultural landmarks around Bapatla, Andhra Pradesh."
            align="center"
          />
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-3 sm:gap-6">
            {attractionsData.map((attraction) => (
              <AttractionCard key={attraction.id} attraction={attraction} />
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        faqs={aboutFaqs}
        label="About FAQs"
        title="About Pagadala Grand Residency"
        description="Learn more about our 3-star residency, connected family dining, banquet hall, and nearby Bapatla attractions."
        surface="cream"
      />

      <FinalCTA />
    </>
  );
}
