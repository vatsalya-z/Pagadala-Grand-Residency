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
    "Discover Pagadala Grand Residency in Bapatla, Andhra Pradesh. Explore comfortable accommodation, hotel facilities and convenient access to nearby attractions.",
  path: "/",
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
