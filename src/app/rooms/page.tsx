import { galleryImages } from "@/data/gallery";
import { roomsData } from "@/data/rooms";
import { FinalCTA } from "@/components/home/FinalCTA";
import { RoomsDirectory } from "@/components/rooms/RoomsDirectory";
import { RoomsGallerySection } from "@/components/rooms/RoomsGallerySection";
import { RoomsHero } from "@/components/rooms/RoomsHero";
import { createPageMetadata } from "@/lib/metadata";
import { getRoomsPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Rooms at Pagadala Grand Residency | Accommodation in Bapatla",
  description:
    "Explore Executive Rooms, Suites, Deluxe King Rooms and Luxury King Suites at Pagadala Grand Residency in Bapatla, Andhra Pradesh.",
  path: "/rooms",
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
      <RoomsGallerySection images={roomGalleryImages} />
      <FinalCTA />
    </>
  );
}
