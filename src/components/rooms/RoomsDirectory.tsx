"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { RoomItem } from "@/types";
import { cn } from "@/lib/utils";
import { RoomShowcaseCard } from "./RoomShowcaseCard";

interface RoomsDirectoryProps {
  rooms: RoomItem[];
}

export function RoomsDirectory({ rooms }: RoomsDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filterTabs = useMemo(
    () => [
      { id: "all", label: "All Rooms" },
      ...rooms.map((room) => ({ id: room.slug, label: room.name })),
    ],
    [rooms]
  );

  const visibleRooms = useMemo(() => {
    if (activeFilter === "all") return rooms;
    return rooms.filter((room) => room.slug === activeFilter);
  }, [activeFilter, rooms]);

  return (
    <section
      aria-label="Room Categories and Accommodation"
      className="bg-[#FAF8F2]"
    >
      {/* Sticky Horizontal Category Filter Bar */}
      <div className="sticky top-[72px] lg:top-20 z-30 border-b border-[#E8E1D5] bg-[#FAF8F2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter rooms by category"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto py-1 sm:gap-2"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={cn(
                    "relative inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-3.5 py-2.5 text-xs font-medium tracking-wide transition-colors sm:px-4 sm:text-sm cursor-pointer",
                    isActive
                      ? "font-semibold text-[#092E27]"
                      : "text-[#5E5C54] hover:text-[#092E27]"
                  )}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="rooms-filter-underline"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 36,
                      }}
                      className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-[#C6A15B]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <p className="hidden shrink-0 text-xs font-medium text-[#5E5C54] lg:block">
            Showing {visibleRooms.length}{" "}
            {visibleRooms.length === 1 ? "Category" : "Categories"}
          </p>
        </div>
      </div>

      {/* Filtered Room Showcase Cards */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 sm:space-y-8 lg:space-y-10"
          >
            {visibleRooms.map((room, idx) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.06, 0.18),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <RoomShowcaseCard room={room} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
