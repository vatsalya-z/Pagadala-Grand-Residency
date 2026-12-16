"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AirVent,
  Bath,
  Bell,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  Headphones,
  Phone,
  Sofa,
  Sparkles,
  Tv,
  Wifi,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { RoomItem } from "@/types";
import { businessConfig } from "@/config/business";
import { trackContactClick, trackRoomView } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import {
  buildEnquiryMessage,
  buildPhoneHref,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

interface RoomShowcaseCardProps {
  room: RoomItem;
}

function getAmenityIcon(label: string) {
  const lower = label.toLowerCase();
  const cls = "h-3.5 w-3.5 shrink-0 text-[#7E6028]";
  if (lower.includes("air")) return <AirVent className={cls} aria-hidden="true" />;
  if (lower.includes("wi-fi") || lower.includes("wifi"))
    return <Wifi className={cls} aria-hidden="true" />;
  if (lower.includes("tv")) return <Tv className={cls} aria-hidden="true" />;
  if (lower.includes("bathroom"))
    return <Bath className={cls} aria-hidden="true" />;
  if (lower.includes("room service"))
    return <Bell className={cls} aria-hidden="true" />;
  if (lower.includes("living") || lower.includes("sofa"))
    return <Sofa className={cls} aria-hidden="true" />;
  if (lower.includes("front desk"))
    return <Headphones className={cls} aria-hidden="true" />;
  if (lower.includes("headboard") || lower.includes("lighting"))
    return <Sparkles className={cls} aria-hidden="true" />;
  return <Check className={cls} aria-hidden="true" />;
}

export function RoomShowcaseCard({ room }: RoomShowcaseCardProps) {
  const photos =
    room.images.length > 0
      ? room.images
      : [{ src: room.image, alt: room.imageAlt, caption: room.name }];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const activePhoto = photos[selectedIndex] ?? photos[0];
  const phoneHref = buildPhoneHref();
  const whatsappHref = buildWhatsAppUrl(
    buildEnquiryMessage({ roomName: room.name })
  );

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || photos.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) >= 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handleCarouselKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (photos.length <= 1) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  return (
    <>
      <article
        id={room.slug}
        className="scroll-mt-36 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#FFFFFF] shadow-[0_8px_28px_rgba(9,46,39,0.06)] transition-shadow duration-300 hover:shadow-[0_14px_38px_rgba(9,46,39,0.1)] lg:grid-cols-12"
      >
        {/* Left Interactive Carousel + Thumbnails */}
        <div className="flex flex-col bg-[#F5F0E5] lg:col-span-6">
          <div
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label={`${room.name} photographs`}
            onKeyDown={handleCarouselKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="group/media relative aspect-[16/10] w-full overflow-hidden bg-[#F5F0E5] sm:aspect-[4/3] lg:aspect-[16/11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A15B]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePhoto.src}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative h-full w-full"
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover/media:scale-[1.03]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Subtle bottom vignette for readable badge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071F1B]/65 via-[#071F1B]/15 to-transparent"
            />

            {/* Top Controls: Slide Counter + Fullscreen Trigger */}
            <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#071F1B]/75 px-2.5 py-1 text-[11px] font-medium text-[#FAF8F2] backdrop-blur-xs">
                {selectedIndex + 1} / {photos.length}
              </span>

              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(true);
                  trackRoomView({ roomId: room.id, roomName: room.name });
                }}
                aria-label={`Open fullscreen gallery for ${room.name}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF8F2]/25 bg-[#071F1B]/75 text-[#FAF8F2] backdrop-blur-xs transition-colors hover:border-[#C6A15B] hover:bg-[#092E27] hover:text-[#C6A15B] cursor-pointer"
              >
                <Expand className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Previous / Next Carousel Arrows */}
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={`Previous photo of ${room.name}`}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#FAF8F2]/25 bg-[#071F1B]/75 text-[#FAF8F2] backdrop-blur-xs transition-all hover:border-[#C6A15B] hover:bg-[#092E27] hover:text-[#C6A15B] active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={`Next photo of ${room.name}`}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#FAF8F2]/25 bg-[#071F1B]/75 text-[#FAF8F2] backdrop-blur-xs transition-all hover:border-[#C6A15B] hover:bg-[#092E27] hover:text-[#C6A15B] active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </button>
              </>
            )}

            {/* Active Caption */}
            <button
              type="button"
              onClick={() => {
                setLightboxOpen(true);
                trackRoomView({ roomId: room.id, roomName: room.name });
              }}
              className="absolute bottom-3 left-3 max-w-[80%] truncate rounded-full bg-[#071F1B]/80 px-3 py-1 text-[11px] font-medium text-[#FAF8F2] backdrop-blur-xs transition-colors hover:text-[#C6A15B] cursor-pointer"
            >
              {activePhoto.caption}
            </button>
          </div>

          {/* Uniform Thumbnail Strip */}
          {photos.length > 1 && (
            <div
              className={cn(
                "grid gap-2 border-t border-[#E8E1D5] bg-[#FAF8F2] p-2.5 sm:p-3",
                photos.length >= 4 ? "grid-cols-4" : "grid-cols-3"
              )}
            >
              {photos.map((photo, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`View ${photo.caption}`}
                    aria-pressed={isActive}
                    className={cn(
                      "relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all duration-200 cursor-pointer",
                      isActive
                        ? "border-[#092E27] ring-2 ring-[#C6A15B] ring-offset-1 ring-offset-[#FAF8F2]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="130px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Editorial Room Details & CTAs */}
        <div className="flex flex-col justify-between p-4 sm:p-6 lg:col-span-6 lg:p-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-px w-5 bg-[#C6A15B]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7E6028]">
                  Accommodation
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-[#FAF8F2] px-2.5 py-1 text-[11px] text-[#5E5C54]">
                <Clock className="h-3 w-3 text-[#7E6028]" aria-hidden="true" />
                <span>
                  In {businessConfig.checkInTime} &middot; Out{" "}
                  {businessConfig.checkOutTime}
                </span>
              </span>
            </div>

            <h2 className="mt-2.5 font-serif text-2xl font-semibold text-[#20231F] sm:text-3xl lg:text-[34px]">
              {room.name}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[#5E5C54] sm:text-[15px]">
              {room.description}
            </p>

            {/* Verified Amenities Grid */}
            <div className="mt-4 border-t border-[#E8E1D5]/80 pt-3.5 sm:pt-4">
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5C54]">
                Room Highlights
              </p>
              <ul className="grid grid-cols-2 gap-2">
                {room.highlights.map((feature, index) => {
                  const isLastFullRow =
                    room.highlights.length % 2 === 1 &&
                    index === room.highlights.length - 1;

                  return (
                    <li
                      key={feature}
                      className={cn(
                        "flex items-center gap-2 rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] px-2.5 py-2 text-[11px] font-medium leading-tight text-[#20231F] sm:px-3 sm:text-xs",
                        isLastFullRow && "col-span-2"
                      )}
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/40 bg-white">
                        {getAmenityIcon(feature)}
                      </span>
                      <span>{feature}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Direct Enquiry CTAs */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#E8E1D5]/80 pt-4 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackContactClick({
                    method: "whatsapp",
                    location: "room_showcase_card",
                    label: room.name,
                  })
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#092E27] px-5 py-2.5 text-sm font-medium text-[#FAF8F2] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123D34] active:scale-[0.98]"
              >
                <FaWhatsapp
                  className="h-4 w-4 text-[#C6A15B]"
                  aria-hidden="true"
                />
                <span>Enquire on WhatsApp</span>
              </a>
            )}

            {phoneHref && (
              <a
                href={phoneHref}
                onClick={() =>
                  trackContactClick({
                    method: "phone",
                    location: "room_showcase_card",
                    label: room.name,
                  })
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#C6A15B]/70 bg-[#FAF8F2] px-5 py-2.5 text-sm font-medium text-[#20231F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#092E27] hover:bg-[#F5F0E5] active:scale-[0.98]"
              >
                <Phone className="h-4 w-4 text-[#092E27]" aria-hidden="true" />
                <span>Call {businessConfig.contact.phoneDisplay}</span>
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Accessible Fullscreen Room Photo Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${room.name} fullscreen photo preview: ${activePhoto.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071F1B]/92 p-3 sm:p-5 backdrop-blur-sm"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#C6A15B]/35 bg-[#092E27] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="flex items-center justify-between border-b border-[#123D34] px-4 py-3 text-[#FAF8F2] sm:px-6">
                <div className="min-w-0 pr-3">
                  <p className="truncate font-serif text-lg font-semibold sm:text-xl">
                    {room.name} &mdash; {activePhoto.caption}
                  </p>
                  <p className="text-xs text-[#F5F0E5]/75">
                    Photo {selectedIndex + 1} of {photos.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close fullscreen gallery"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FAF8F2]/20 bg-[#071F1B] text-[#FAF8F2] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full bg-[#071F1B]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                  priority
                />

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous room photo"
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#FAF8F2]/25 bg-[#071F1B]/80 text-[#FAF8F2] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next room photo"
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#FAF8F2]/25 bg-[#071F1B]/80 text-[#FAF8F2] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
