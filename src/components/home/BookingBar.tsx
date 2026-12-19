"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Check,
  Copy,
  Users,
  X,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { trackBookingEnquiry } from "@/lib/analytics";
import { addDaysIsoDate, getTodayIsoDate } from "@/lib/utils";
import { buildEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const GUEST_OPTIONS = [
  "1 Adult",
  "2 Adults",
  "2 Adults, 1 Child",
  "3 Adults",
  "4 Guests",
  "Family / Group",
];

/**
 * Desktop-only always-fixed bottom search bar on the homepage.
 * Mobile uses the dedicated 3-button MobileBottomBar (Book Now | WhatsApp | Call).
 */
export function BookingBar() {
  const today = getTodayIsoDate();
  const [checkIn, setCheckIn] = useState<string>(today);
  const [checkOut, setCheckOut] = useState<string>(addDaysIsoDate(today, 1));
  const [guests, setGuests] = useState<string>("2 Adults");
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCheckInChange = (nextCheckIn: string) => {
    setCheckIn(nextCheckIn);
    setError(null);
    if (nextCheckIn && checkOut <= nextCheckIn) {
      setCheckOut(addDaysIsoDate(nextCheckIn, 1));
    }
  };

  const handleCheckOutChange = (nextCheckOut: string) => {
    setCheckOut(nextCheckOut);
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setCopied(false);

    if (!checkIn || !checkOut) {
      setError("Please select both your check-in and check-out dates.");
      return;
    }

    if (checkOut <= checkIn) {
      setError("Check-out date must be after the check-in date.");
      return;
    }

    const message = buildEnquiryMessage({ checkIn, checkOut, guests });
    const whatsappUrl = buildWhatsAppUrl(message);

    trackBookingEnquiry({
      checkIn,
      checkOut,
      guests: Number.parseInt(guests, 10) || 2,
      source: "floating_booking_bar",
    });

    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    setSubmittedMessage(message);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const isWhatsAppConfigured = Boolean(businessConfig.contact.whatsappNumber);

  return (
    <aside
      id="booking-enquiry"
      aria-label="Room Availability Enquiry"
      className="pointer-events-none fixed inset-x-0 bottom-3 z-50 hidden px-6 lg:block"
    >
      <div className="pointer-events-auto mx-auto max-w-5xl rounded-2xl border border-[#C6A15B]/60 bg-[#FFFFFF]/95 px-6 py-3 shadow-[0_10px_36px_rgba(7,31,27,0.22)] backdrop-blur-md">
        {error && (
          <div
            role="alert"
            className="mb-3 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {submittedMessage && !error && (
          <div
            role="status"
            className="mb-3 rounded-xl border border-[#E8E1D5] bg-[#FAF8F2] p-4 text-xs text-[#20231F]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-semibold text-[#092E27]">
                  {isWhatsAppConfigured
                    ? "WhatsApp Enquiry Prepared"
                    : "Stay Enquiry Summary Ready"}
                </p>
                <p className="text-[#5E5C54]">
                  {isWhatsAppConfigured
                    ? `Your stay enquiry is ready for WhatsApp (${businessConfig.contact.phoneDisplay ?? "+91 96944 69380"}). If WhatsApp did not open automatically, copy or open it directly below.`
                    : "Copy your stay enquiry below or reach us via the Contact page."}
                </p>
                <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-[#E8E1D5] bg-white p-3 font-sans text-xs text-[#20231F]">
                  {submittedMessage}
                </pre>
              </div>

              <div className="flex shrink-0 flex-col gap-2">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[#E8E1D5] bg-white px-3.5 py-2 text-xs font-medium text-[#092E27] transition-colors hover:border-[#C6A15B] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#092E27]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 text-[#7E6028]"
                        aria-hidden="true"
                      />
                      <span>Copy Enquiry</span>
                    </>
                  )}
                </button>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#092E27] px-3.5 py-2 text-xs font-medium text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
                >
                  <span>Contact Page</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#C6A15B]"
                    aria-hidden="true"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmittedMessage(null)}
                  aria-label="Dismiss enquiry summary"
                  className="inline-flex min-h-[30px] items-center justify-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium text-[#5E5C54] hover:text-[#092E27] cursor-pointer"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  <span>Dismiss</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-[1fr_1fr_0.9fr_auto] items-center"
        >
          {/* Check-In */}
          <div className="flex items-center gap-3 pr-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F0E5] text-[#092E27]">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <label
                htmlFor="bottom-desktop-enquiry-checkin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#20231F]"
              >
                Check-In
              </label>
              <input
                id="bottom-desktop-enquiry-checkin"
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => handleCheckInChange(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-sm text-[#5E5C54] focus:text-[#20231F] focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Check-Out */}
          <div className="flex items-center gap-3 border-l border-[#E8E1D5] px-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F0E5] text-[#092E27]">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <label
                htmlFor="bottom-desktop-enquiry-checkout"
                className="block text-xs font-semibold uppercase tracking-wider text-[#20231F]"
              >
                Check-Out
              </label>
              <input
                id="bottom-desktop-enquiry-checkout"
                type="date"
                min={
                  checkIn
                    ? addDaysIsoDate(checkIn, 1)
                    : addDaysIsoDate(today, 1)
                }
                value={checkOut}
                onChange={(e) => handleCheckOutChange(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-sm text-[#5E5C54] focus:text-[#20231F] focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Guests */}
          <div className="flex items-center gap-3 border-l border-[#E8E1D5] px-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F0E5] text-[#092E27]">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <label
                htmlFor="bottom-desktop-enquiry-guests"
                className="block text-xs font-semibold uppercase tracking-wider text-[#20231F]"
              >
                Guests
              </label>
              <select
                id="bottom-desktop-enquiry-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-sm text-[#20231F] focus:outline-none cursor-pointer"
              >
                {GUEST_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pl-5">
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#092E27] px-5 py-2.5 text-sm font-medium tracking-wide text-[#FAF8F2] shadow-sm transition-colors hover:bg-[#123D34] cursor-pointer"
            >
              <span>Check Availability</span>
              <ArrowRight className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </aside>
  );
}
