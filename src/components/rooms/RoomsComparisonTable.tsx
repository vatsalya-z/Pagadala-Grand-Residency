import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { RoomItem } from "@/types";
import { businessConfig } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface RoomsComparisonTableProps {
  rooms: RoomItem[];
}

const ROOM_BEST_FOR: Record<string, string> = {
  "executive-room": "Solo, business & short leisure stays",
  "suite-room": "Families & extended multi-day stays",
  "deluxe-king-room": "Couples & weekend coastal trips",
  "luxury-king-suite": "Special stays, celebrations & extra space",
};

export function RoomsComparisonTable({ rooms }: RoomsComparisonTableProps) {
  return (
    <section
      aria-label="Room Categories Comparison"
      className="border-t border-[#E8E1D5] bg-[#FFFFFF] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label="Quick Comparison"
            title="Compare Rooms & Suites at a Glance"
            description="Every category at Pagadala Grand Residency includes air conditioning, complimentary Wi-Fi, 24-hour front desk support, and access to on-site family dining."
            align="left"
            className="max-w-2xl"
          />
          <Link
            href="/blog/choosing-right-room-pagadala-grand-residency"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start text-xs font-semibold uppercase tracking-wider text-[#092E27] transition-colors hover:text-[#7E6028] lg:self-auto"
          >
            <span>Read Full Room Guide</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[#7E6028]"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Desktop Table */}
        <div className="mt-8 hidden overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#FAF8F2] shadow-xs md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E8E1D5] bg-[#092E27] text-xs uppercase tracking-wider text-[#FAF8F2]">
                <th scope="col" className="px-6 py-4 font-semibold">
                  Room Category
                </th>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Best Suited For
                </th>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Verified Amenities
                </th>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Check-In / Check-Out
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E1D5]">
              {rooms.map((room) => (
                <tr
                  key={room.id}
                  className="bg-[#FFFFFF] transition-colors hover:bg-[#FAF8F2]"
                >
                  <th
                    scope="row"
                    className="px-6 py-4 font-serif text-lg font-semibold text-[#092E27]"
                  >
                    <a href={`#${room.slug}`} className="hover:underline">
                      {room.name}
                    </a>
                  </th>
                  <td className="px-6 py-4 text-[#20231F]">
                    {ROOM_BEST_FOR[room.slug] ??
                      "Comfortable stays in Bapatla"}
                  </td>
                  <td className="px-6 py-4 text-[#5E5C54]">
                    {room.highlights.join(" · ")}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-xs font-medium text-[#5E5C54]">
                    {businessConfig.checkInTime} / {businessConfig.checkOutTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Compact Comparison Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 md:hidden">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`#${room.slug}`}
                  className="font-serif text-lg font-semibold text-[#092E27]"
                >
                  {room.name}
                </a>
                <span className="text-[11px] font-medium text-[#7E6028]">
                  In {businessConfig.checkInTime} &middot; Out{" "}
                  {businessConfig.checkOutTime}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#20231F]">
                {ROOM_BEST_FOR[room.slug] ?? "Comfortable stays in Bapatla"}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5E5C54]">
                {room.highlights.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
