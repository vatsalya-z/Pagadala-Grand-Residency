import { AboutSection } from "@/components/home/AboutSection";
import { AmenitiesStrip } from "@/components/home/AmenitiesStrip";
import { AttractionsSection } from "@/components/home/AttractionsSection";
import { BookingBar } from "@/components/home/BookingBar";
import { FinalCTA } from "@/components/home/FinalCTA";
import { GallerySection } from "@/components/home/GallerySection";
import { HeroSection } from "@/components/home/HeroSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { RoomsSection } from "@/components/home/RoomsSection";
import { FaqSection } from "@/components/ui/FaqSection";
import { homeFaqs } from "@/data/faqs";
import { createPageMetadata } from "@/lib/metadata";
import { getHomepageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Pagadala Grand Residency | Hotel in Bapatla, Andhra Pradesh",
  description:
    "Discover Pagadala Grand Residency on AG College Road, Bapatla. Comfortable AC rooms, Bommarillu dining, AC banquet hall, and easy access to Suryalanka Beach.",
  path: "/",
  ogImage: "/images/hero-luxury-room-bapatla.jpg",
  ogImageAlt:
    "Guest bedroom with white linens and forest green accents at Pagadala Grand Residency, Bapatla",
  keywords: [
    "Pagadala Grand Residency",
    "hotel in Bapatla",
    "hotels near Suryalanka Beach",
    "AG College Road Bapatla hotel",
    "3-star hotel Bapatla Andhra Pradesh",
  ],
});

export default function HomePage() {
  const jsonLd = getHomepageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <BookingBar />
      <AmenitiesStrip />
      <RoomsSection />
      <AboutSection />
      <AttractionsSection />
      <ReviewsSection />
      <GallerySection />
      <FaqSection
        faqs={homeFaqs}
        label="Hotel FAQs"
        title="Frequently Asked Questions"
        description="Quick answers about staying at Pagadala Grand Residency in Bapatla, check-in timings, dining, and amenities."
        surface="ivory"
      />
      <FinalCTA />
    </>
  );
}
