import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { AttractionItem } from "@/types";

interface AttractionCardProps {
  attraction: AttractionItem;
}

export function AttractionCard({ attraction }: AttractionCardProps) {
  const hasDistance =
    Boolean(attraction.distance) || Boolean(attraction.travelTime);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E8E1D5] bg-[#FFFFFF] shadow-[0_4px_18px_rgba(9,46,39,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(9,46,39,0.08)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F0E5]">
        <Image
          src={attraction.image}
          alt={attraction.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#20231F]">
            {attraction.name}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5E5C54]">
            {attraction.description}
          </p>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#E8E1D5]/80 pt-3 text-xs">
          {hasDistance ? (
            <span className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-[#20231F]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A98542]" aria-hidden="true" />
              <span>
                {[attraction.distance, attraction.travelTime]
                  .filter(Boolean)
                  .join(" • ")}
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 whitespace-nowrap text-[#5E5C54]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A98542]" aria-hidden="true" />
              <span>Bapatla Region</span>
            </span>
          )}

          <a
            href={attraction.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-medium text-[#092E27] transition-colors hover:text-[#7E6028]"
          >
            <span>Directions</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
