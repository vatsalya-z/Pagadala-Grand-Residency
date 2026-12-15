import { galleryImages } from "@/data/gallery";
import { GalleryGrid } from "@/components/ui/GalleryGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
      <section className="bg-[#092E27] py-12 text-[#FAF8F2] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            label="Gallery"
            title="A Glimpse of Our Residency"
            description="Explore photographs of our guest rooms, suites, building exterior, elevator lounge, and banquet & dining spaces in Bapatla."
            align="left"
            theme="dark"
          />
        </div>
      </section>

      <section className="bg-[#FAF8F2] py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid images={galleryImages} variant="full" showFilters />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
