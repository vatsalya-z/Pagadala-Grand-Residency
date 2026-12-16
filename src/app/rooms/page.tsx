import { galleryImages } from "@/data/gallery";
import { roomsFaqs } from "@/data/faqs";
import { roomsData } from "@/data/rooms";
import { FinalCTA } from "@/components/home/FinalCTA";
import { RoomsComparisonTable } from "@/components/rooms/RoomsComparisonTable";
import { RoomsDirectory } from "@/components/rooms/RoomsDirectory";
import { RoomsGallerySection } from "@/components/rooms/RoomsGallerySection";
import { RoomsHero } from "@/components/rooms/RoomsHero";
import { FaqSection } from "@/components/ui/FaqSection";
import { createPageMetadata } from "@/lib/metadata";
import { getRoomsPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Rooms at Pagadala Grand Residency | Accommodation in Bapatla",
  description:
    "Explore Executive Rooms, Suites, Deluxe King Rooms and Luxury King Suites at Pagadala Grand Residency in Bapatla, Andhra Pradesh.",
  path: "/rooms",
  ogImage: "/images/executive-room-pagadala-grand.jpg",
  ogImageAlt:
    "Executive Room interior with crisp white linens at Pagadala Grand Residency, Bapatla",
  keywords: [
    "rooms at Pagadala Grand Residency",
    "Executive Room Bapatla",
    "Suite Room Bapatla",
    "Deluxe King Room Bapatla",
    "Luxury King Suite Bapatla",
    "AC hotel rooms Bapatla",
  ],
});

export default function RoomsPage() {
  const jsonLd = getRoomsPageJsonLd();
  const roomGalleryImages = galleryImages.filter(
    (img) => img.category === "Rooms" || img.category === "Interiors"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RoomsHero />
      <RoomsDirectory rooms={roomsData} />
      <RoomsComparisonTable rooms={roomsData} />
      <RoomsGallerySection images={roomGalleryImages} />
      <FaqSection
        faqs={roomsFaqs}
        label="Room FAQs"
        title="Questions About Our Rooms & Suites"
        description="Helpful details on room categories, in-room amenities, check-in hours, and group stays in Bapatla."
        surface="cream"
      />
      <FinalCTA />
    </>
  );
}
