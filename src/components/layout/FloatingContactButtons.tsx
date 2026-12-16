"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { businessConfig } from "@/config/business";
import { trackContactClick } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import {
  buildEnquiryMessage,
  buildPhoneHref,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

/**
 * Desktop-only persistent bottom-right circular WhatsApp & Call CTAs.
 * Mobile uses the dedicated 3-button MobileBottomBar instead.
 */
export function FloatingContactButtons() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const phoneHref = buildPhoneHref();
  const phoneDisplay = businessConfig.contact.phoneDisplay;
  const whatsappHref = buildWhatsAppUrl(buildEnquiryMessage({}));

  if (!phoneHref && !whatsappHref) return null;

  return (
    <div
      aria-label="Quick Contact Actions"
      className={cn(
        "fixed right-6 z-40 hidden flex-col items-end gap-3 transition-all duration-300 lg:flex",
        isHome ? "bottom-[92px]" : "bottom-6"
      )}
    >
      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Pagadala Grand Residency"
          title="Enquire on WhatsApp"
          onClick={() =>
            trackContactClick({
              method: "whatsapp",
              location: "floating_contact_buttons",
              label: "Floating WhatsApp Button",
            })
          }
          className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_22px_rgba(37,211,102,0.42)] ring-2 ring-[#FAF8F2] transition-transform duration-200 hover:scale-105 hover:bg-[#1ebe5d] sm:h-14 sm:w-14"
        >
          <FaWhatsapp className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
        </a>
      )}

      {phoneHref && (
        <a
          href={phoneHref}
          aria-label={`Call Pagadala Grand Residency at ${phoneDisplay ?? "Front Desk"}`}
          title={`Call ${phoneDisplay ?? "Front Desk"}`}
          onClick={() =>
            trackContactClick({
              method: "phone",
              location: "floating_contact_buttons",
              label: "Floating Phone Button",
            })
          }
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C6A15B] bg-[#092E27] text-[#C6A15B] shadow-[0_8px_22px_rgba(7,31,27,0.36)] transition-transform duration-200 hover:scale-105 hover:bg-[#123D34] sm:h-14 sm:w-14"
        >
          <Phone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
