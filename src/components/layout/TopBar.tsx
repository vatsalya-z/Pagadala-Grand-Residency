import { ExternalLink, MapPin, Star } from "lucide-react";
import { businessConfig } from "@/config/business";

export function TopBar() {
  const { address, googleProfile } = businessConfig;
  const hasVerifiedRating =
    googleProfile.verified &&
    googleProfile.rating !== null &&
    googleProfile.reviewCount !== null;

  return (
    <div className="bg-[#071F1B] text-[#F5F0E5] border-b border-[#123D34]/80 text-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2">
          <MapPin
            className="h-3.5 w-3.5 shrink-0 text-[#C6A15B]"
            aria-hidden="true"
          />
          <p className="truncate text-[11px] sm:text-xs text-[#F5F0E5]/90">
            <span className="sm:hidden">
              AG College Rd, Maddiboinavaripalem, Bapatla
            </span>
            <span className="hidden sm:inline">{address.full}</span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          {hasVerifiedRating && (
            <>
              <div className="hidden md:flex items-center gap-1.5 text-[#F5F0E5]">
                <Star
                  className="h-3.5 w-3.5 fill-[#C6A15B] text-[#C6A15B]"
                  aria-hidden="true"
                />
                <span className="font-medium">{googleProfile.rating}</span>
                <span className="text-[#F5F0E5]/75">
                  ({googleProfile.reviewCount} Reviews)
                </span>
              </div>
              <span
                className="hidden md:inline-block h-3 w-px bg-[#F5F0E5]/25"
                aria-hidden="true"
              />
            </>
          )}

          <a
            href={googleProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#F5F0E5] transition-colors hover:text-[#C6A15B]"
          >
            <span className="hidden sm:inline">View on Google Maps</span>
            <span className="sm:hidden">Maps</span>
            <ExternalLink className="h-3 w-3 text-[#C6A15B]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
