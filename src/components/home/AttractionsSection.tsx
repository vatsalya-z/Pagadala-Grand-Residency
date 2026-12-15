import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { attractionsData } from "@/data/attractions";
import { AttractionCard } from "@/components/ui/AttractionCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AttractionsSection() {
  return (
    <section
      id="attractions"
      aria-label="Nearby Attractions in Bapatla"
      className="bg-[#FAF8F2] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-end">
          <Link
            href="/about#nearby-attractions"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#092E27] transition-colors hover:text-[#A98542] sm:text-sm"
          >
            <span>Explore Bapatla</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Intro Column */}
          <Reveal className="lg:col-span-3">
            <SectionHeading
              label="Explore Bapatla"
              title="Nearby Attractions"
              description="Discover popular places to visit during your stay."
              align="left"
            />
          </Reveal>

          {/* Three Attraction Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-9">
            {attractionsData.map((attraction, index) => (
              <Reveal key={attraction.id} delay={index * 0.08}>
                <AttractionCard attraction={attraction} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
