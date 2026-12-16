"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Check,
  Copy,
  Phone,
  Users,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { businessConfig } from "@/config/business";
import { trackBookingEnquiry, trackContactClick } from "@/lib/analytics";
import { addDaysIsoDate, getTodayIsoDate } from "@/lib/utils";
import {
  buildEnquiryMessage,
  buildPhoneHref,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

const GUEST_OPTIONS = [
  "1 Adult",
  "2 Adults",
  "2 Adults, 1 Child",
  "3 Adults",
  "4 Guests",
  "Family / Group",
];

/**
 * Mobile-only (< lg) fixed bottom 3-button bar:
 * Book Now (left) | Raised circular WhatsApp CTA (center) | Call (right).
 */
export function MobileBottomBar() {
  const today = getTodayIsoDate();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [checkIn, setCheckIn] = useState<string>(today);
  const [checkOut, setCheckOut] = useState<string>(addDaysIsoDate(today, 1));
  const [guests, setGuests] = useState<string>("2 Adults");
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const phoneHref = buildPhoneHref();
  const whatsappHref = buildWhatsAppUrl(buildEnquiryMessage({}));

  useEffect(() => {
    if (!sheetOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sheetOpen]);

  const handleCheckInChange = (nextCheckIn: string) => {
    setCheckIn(nextCheckIn);
    setError(null);
    if (nextCheckIn && checkOut <= nextCheckIn) {
      setCheckOut(addDaysIsoDate(nextCheckIn, 1));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setCopied(false);

    if (!checkIn || !checkOut) {
      setError("Please select both check-in and check-out dates.");
      return;
    }

    if (checkOut <= checkIn) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    const message = buildEnquiryMessage({ checkIn, checkOut, guests });
    const targetUrl = buildWhatsAppUrl(message);
    trackBookingEnquiry({
      checkIn,
      checkOut,
      guests: Number.parseInt(guests, 10) || 2,
      source: "mobile_bottom_bar_drawer",
    });
    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }
    setSubmittedMessage(message);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Backdrop when Book Now sheet is open */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            aria-hidden="true"
            onClick={() => setSheetOpen(false)}
            className="fixed inset-0 z-40 bg-[#071F1B]/45 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Expandable Upward Stay Enquiry Sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick Stay Enquiry"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-[84px] z-50 rounded-2xl border border-[#C6A15B]/55 bg-[#FFFFFF] p-4 shadow-[0_14px_40px_rgba(7,31,27,0.25)] lg:hidden"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#E8E1D5] pb-2.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7E6028]">
                  Pagadala Grand Residency
                </p>
                <h2 className="font-serif text-xl font-semibold text-[#092E27]">
                  Check Room Availability
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close booking enquiry"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E1D5] bg-[#FAF8F2] text-[#092E27] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] px-3 py-2">
                  <label
                    htmlFor="mobile-bar-checkin"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-[#20231F]"
                  >
                    Check-In
                  </label>
                  <input
                    id="mobile-bar-checkin"
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    className="mt-0.5 w-full bg-transparent text-xs font-medium text-[#20231F] focus:outline-none"
                    required
                  />
                </div>

                <div className="rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] px-3 py-2">
                  <label
                    htmlFor="mobile-bar-checkout"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-[#20231F]"
                  >
                    Check-Out
                  </label>
                  <input
                    id="mobile-bar-checkout"
                    type="date"
                    min={
                      checkIn
                        ? addDaysIsoDate(checkIn, 1)
                        : addDaysIsoDate(today, 1)
                    }
                    value={checkOut}
                    onChange={(e) => {
                      setCheckOut(e.target.value);
                      setError(null);
                    }}
                    className="mt-0.5 w-full bg-transparent text-xs font-medium text-[#20231F] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] px-3 py-2">
                <Users
                  className="h-4 w-4 shrink-0 text-[#092E27]"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="mobile-bar-guests"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-[#20231F]"
                  >
                    Guests
                  </label>
                  <select
                    id="mobile-bar-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-transparent text-xs font-medium text-[#20231F] focus:outline-none"
                  >
                    {GUEST_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#092E27] px-5 py-2.5 text-sm font-semibold text-[#FAF8F2] shadow-sm transition-colors hover:bg-[#123D34] cursor-pointer"
              >
                <FaWhatsapp className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                <span>Send WhatsApp Enquiry</span>
                <ArrowRight className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
              </button>
            </form>

            {submittedMessage && !error && (
              <div
                role="status"
                className="mt-3 rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] p-3 text-xs text-[#20231F]"
              >
                <p className="font-semibold text-[#092E27]">
                  Enquiry Prepared for {businessConfig.contact.phoneDisplay}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#E8E1D5] bg-white px-3 py-1.5 text-xs font-medium text-[#092E27] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-3.5 w-3.5 text-[#7E6028]"
                          aria-hidden="true"
                        />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                  <Link
                    href="/rooms"
                    onClick={() => setSheetOpen(false)}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#092E27] px-3 py-1.5 text-xs font-medium text-[#FAF8F2]"
                  >
                    <span>Browse Rooms</span>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Mobile Bottom 3-Button Action Bar */}
      <nav
        aria-label="Mobile Quick Actions"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#C6A15B]/55 bg-[#FFFFFF]/95 backdrop-blur-md shadow-[0_-8px_28px_rgba(7,31,27,0.14)] lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 items-end px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          {/* 1. Left: Book Now */}
          <button
            type="button"
            onClick={() => setSheetOpen((prev) => !prev)}
            aria-expanded={sheetOpen}
            className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 text-[#092E27] transition-colors active:bg-[#F5F0E5] cursor-pointer"
          >
            <CalendarDays
              className="h-5 w-5 text-[#7E6028]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold tracking-wide">
              Book Now
            </span>
          </button>

          {/* 2. Center: Raised Circular WhatsApp Button */}
          <div className="flex flex-col items-center justify-end">
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enquire on WhatsApp"
                onClick={() =>
                  trackContactClick({
                    method: "whatsapp",
                    location: "mobile_bottom_bar",
                    label: "Mobile Center WhatsApp",
                  })
                }
                className="group flex flex-col items-center gap-1"
              >
                <span className="-mt-7 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white ring-4 ring-[#FFFFFF] shadow-[0_8px_22px_rgba(37,211,102,0.45)] transition-transform duration-200 group-active:scale-95">
                  <FaWhatsapp className="h-7 w-7" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold tracking-wide text-[#092E27]">
                  WhatsApp
                </span>
              </a>
            ) : (
              <Link
                href="/contact"
                aria-label="Enquire on WhatsApp"
                className="group flex flex-col items-center gap-1"
              >
                <span className="-mt-7 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white ring-4 ring-[#FFFFFF] shadow-[0_8px_22px_rgba(37,211,102,0.45)]">
                  <FaWhatsapp className="h-7 w-7" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold tracking-wide text-[#092E27]">
                  WhatsApp
                </span>
              </Link>
            )}
          </div>

          {/* 3. Right: Call */}
          {phoneHref ? (
            <a
              href={phoneHref}
              aria-label={`Call ${businessConfig.contact.phoneDisplay ?? "Front Desk"}`}
              onClick={() =>
                trackContactClick({
                  method: "phone",
                  location: "mobile_bottom_bar",
                  label: "Mobile Bottom Call",
                })
              }
              className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 text-[#092E27] transition-colors active:bg-[#F5F0E5]"
            >
              <Phone className="h-5 w-5 text-[#092E27]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-wide">
                Call
              </span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 text-[#092E27] transition-colors active:bg-[#F5F0E5]"
            >
              <Phone className="h-5 w-5 text-[#092E27]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-wide">
                Call
              </span>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
