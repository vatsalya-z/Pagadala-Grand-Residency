import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, Users } from "lucide-react";
import type { RoomItem } from "@/types";

interface RoomCardProps {
  room: RoomItem;
}

export function RoomCard({ room }: RoomCardProps) {
  const showSpecs =
    room.verifiedSpecs && (room.maxGuests !== null || room.bedType !== null);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#FFFFFF] shadow-[0_6px_24px_rgba(9,46,39,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(9,46,39,0.09)] sm:flex-row">
      {/* Room Photo */}
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#F5F0E5] sm:aspect-auto sm:w-[46%]">
        <Image
          src={room.image}
          alt={room.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 46vw, 24vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Room Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-px w-5 bg-[#C6A15B]" aria-hidden="true" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7E6028]">
              Accommodation
            </span>
          </div>

          <h3 className="font-serif text-2xl font-semibold text-[#20231F] sm:text-[26px]">
            {room.name}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#5E5C54]">
            {room.description}
          </p>

          {showSpecs && (
            <div className="mt-4 space-y-1.5 border-t border-[#E8E1D5]/80 pt-3.5 text-xs text-[#20231F]">
              {room.maxGuests !== null && (
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#092E27]" aria-hidden="true" />
                  <span>Up to {room.maxGuests} Guests</span>
                </div>
              )}
              {room.bedType !== null && (
                <div className="flex items-center gap-2">
                  <BedDouble className="h-4 w-4 text-[#092E27]" aria-hidden="true" />
                  <span>{room.bedType}</span>
                </div>
              )}
            </div>
          )}

          {room.pricePerNight !== null && (
            <p className="mt-3 text-sm font-semibold text-[#092E27]">
              &#8377;{room.pricePerNight.toLocaleString("en-IN")} / night
            </p>
          )}
        </div>

        <div className="mt-6">
          <Link
            href={`/rooms#${room.slug}`}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#092E27] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
          >
            <span>View Details</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[#C6A15B] transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
