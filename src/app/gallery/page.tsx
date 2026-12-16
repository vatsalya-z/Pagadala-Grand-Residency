import { galleryFaqs } from "@/data/faqs";
import { galleryImages } from "@/data/gallery";
import { FaqSection } from "@/components/ui/FaqSection";
import { GalleryGrid } from "@/components/ui/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";
import { FinalCTA } from "@/components/home/FinalCTA";
import { createPageMetadata } from "@/lib/metadata";
import { getGalleryPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Gallery | Pagadala Grand Residency, Bapatla",
  description:
    "View real photographs of rooms, suites, building exterior, lobby, banquet hall, and dining at Pagadala Grand Residency in Bapatla, Andhra Pradesh.",
  path: "/gallery",
  ogImage: "/images/gmb/room-luxury-suite-sofa.jpg",
  ogImageAlt:
    "Luxury King Suite interior at Pagadala Grand Residency, Bapatla",
  keywords: [
    "Pagadala Grand Residency photos",
    "Bapatla hotel gallery",
    "Pagadala Grand rooms photos",
    "Bommarillu banquet hall photos",
  ],
});

export default function GalleryPage() {
  const jsonLd = getGalleryPageJsonLd(galleryImages);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        ariaLabel="Residency Photo Gallery Overview"
        label="Gallery"
        title="A Glimpse of Our Residency"
        description="Explore photographs of our guest rooms, suites, building exterior, elevator lounge, and banquet & dining spaces in Bapatla."
        breadcrumbLabel="Gallery"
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
