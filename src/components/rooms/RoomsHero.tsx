"use client";

import { Clock } from "lucide-react";
import { businessConfig } from "@/config/business";
import { PageHero } from "@/components/ui/PageHero";

export function RoomsHero() {
  return (
    <PageHero
      ariaLabel="Rooms and Accommodation Overview"
      label="Our Rooms"
      title="Stay in Comfort & Style"
      description="Thoughtfully maintained rooms and spacious suites in Bapatla for restful business, family, and coastal stays."
      breadcrumbLabel="Rooms"
      imageSrc="/images/hero-luxury-room-bapatla.jpg"
      imageAlt="Sunlit hotel guestroom with crisp white bedding and deep forest green accents at Pagadala Grand Residency, Bapatla"
      badge={
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/35 bg-[#071F1B]/85 px-3.5 py-1.5 text-xs text-[#F5F0E5]/90 backdrop-blur-xs">
          <Clock className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
          <span>
            Check-in {businessConfig.checkInTime} &middot; Check-out{" "}
            {businessConfig.checkOutTime}
          </span>
        </div>
      }
    />
  );
}
