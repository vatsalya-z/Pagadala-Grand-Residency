import {
  AirVent,
  Bell,
  CarFront,
  Headphones,
  Utensils,
  Wifi,
} from "lucide-react";
import { hotelAmenities } from "@/data/amenities";
import type { AmenityIconName } from "@/types";

function renderAmenityIcon(icon: AmenityIconName) {
  const iconClass = "h-4 w-4 text-[#092E27] shrink-0";
  switch (icon) {
    case "wifi":
      return <Wifi className={iconClass} aria-hidden="true" />;
    case "parking":
      return <CarFront className={iconClass} aria-hidden="true" />;
    case "restaurant":
      return <Utensils className={iconClass} aria-hidden="true" />;
    case "room-service":
      return <Bell className={iconClass} aria-hidden="true" />;
    case "ac":
      return <AirVent className={iconClass} aria-hidden="true" />;
    case "front-desk":
      return <Headphones className={iconClass} aria-hidden="true" />;
  }
}

export function AmenitiesStrip() {
  const verifiedAmenities = hotelAmenities.filter((item) => item.verified);
  if (verifiedAmenities.length === 0) return null;

  return (
    <section
      aria-label="Hotel Amenities"
      className="border-b border-[#E8E1D5] bg-[#F5F0E5]/70 py-5 sm:py-6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 gap-y-4 gap-x-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0 lg:divide-x lg:divide-[#E8E1D5]">
          {verifiedAmenities.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-center gap-2 px-2 py-1.5 text-center"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/45 bg-[#FAF8F2]">
                {renderAmenityIcon(item.icon)}
              </span>
              <span className="whitespace-nowrap text-xs font-medium text-[#20231F] xl:text-[13px]">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
