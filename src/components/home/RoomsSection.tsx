import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { roomsData } from "@/data/rooms";
import { Reveal } from "@/components/ui/Reveal";
import { RoomCard } from "@/components/ui/RoomCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function RoomsSection() {
  const featuredRooms = roomsData.filter((room) => room.featuredOnHome);

  return (
    <section
      id="rooms"
      aria-label="Our Rooms"
      className="bg-[#FAF8F2] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            label="Our Rooms"
            title="Stay in Comfort & Style"
            description="Well-appointed rooms with modern amenities, designed for a relaxing and memorable stay."
            align="center"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          {featuredRooms.map((room, index) => (
            <Reveal key={room.id} delay={index * 0.08}>
              <RoomCard room={room} />
            </Reveal>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <Link
            href="/rooms"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C6A15B]/70 bg-white px-6 py-2.5 text-sm font-medium text-[#092E27] shadow-xs transition-colors hover:border-[#092E27] hover:bg-[#092E27] hover:text-[#FAF8F2]"
          >
            <span>Explore All Rooms &amp; Photos</span>
            <ArrowRight className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
