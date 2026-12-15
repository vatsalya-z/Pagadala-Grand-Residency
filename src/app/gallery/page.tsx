import { galleryFaqs } from "@/data/faqs";
import { galleryImages } from "@/data/gallery";
import { FaqSection } from "@/components/ui/FaqSection";
import { GalleryGrid } from "@/components/ui/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";
import { FinalCTA } from "@/components/home/FinalCTA";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Gallery | Pagadala Grand Residency, Bapatla",
  description:
    "View real photographs of rooms, suites, building exterior, lobby, banquet hall, and dining at Pagadala Grand Residency in Bapatla, Andhra Pradesh.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        ariaLabel="Residency Photo Gallery Overview"
        label="Gallery"
        title="A Glimpse of Our Residency"
        description="Explore photographs of our guest rooms, suites, building exterior, elevator lounge, and banquet & dining spaces in Bapatla."
        breadcrumbLabel="Gallery"
        imageSrc="/images/gallery-lobby-lounge.jpg"
        imageAlt="Warm boutique hospitality lobby lounge with forest-green seating and walnut panelling"
      />

      <section className="bg-[#FAF8F2] py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid images={galleryImages} variant="full" showFilters />
        </div>
      </section>

      <FaqSection
        faqs={galleryFaqs}
        label="Gallery FAQs"
        title="About Our Property Photographs"
        description="Questions about the rooms, banquet hall, lobby lounge, and exterior spaces shown in our gallery."
        surface="ivory"
      />

      <FinalCTA />
    </>
  );
}
