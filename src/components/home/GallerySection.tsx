import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homepageGalleryPreview } from "@/data/gallery";
import { GalleryGrid } from "@/components/ui/GalleryGrid";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GallerySection() {
  return (
    <section
      id="gallery"
      aria-label="Residency Photo Gallery"
      className="bg-[#FAF8F2] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Intro Column */}
          <Reveal className="lg:col-span-3">
            <SectionHeading
              label="Gallery"
              title="A Glimpse of Our Residency"
              description="Explore our rooms, interiors, dining and other facilities."
              align="left"
            />
            <div className="mt-6">
              <Link
                href="/gallery"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#092E27] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F2] shadow-sm transition-colors hover:bg-[#123D34]"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* 4 Preview Images + Lightbox */}
          <Reveal delay={0.08} className="lg:col-span-9">
            <GalleryGrid images={homepageGalleryPreview} variant="preview" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
