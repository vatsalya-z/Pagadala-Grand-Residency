import Link from "next/link";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { businessConfig } from "@/config/business";
import {
  buildEnquiryMessage,
  buildPhoneHref,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export function FinalCTA() {
  const phoneHref = buildPhoneHref();
  const whatsappHref = buildWhatsAppUrl(buildEnquiryMessage({}));

  return (
    <section
      aria-label="Plan Your Stay"
      className="relative overflow-hidden border-t border-[#C6A15B]/30 bg-[#092E27] py-12 text-[#FAF8F2] sm:py-14"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#FAF8F2] sm:text-4xl">
            Plan Your Stay at {businessConfig.name}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E5]/80 sm:text-base">
            Book your room or get in touch with us for the best stay experience
            in Bapatla.
          </p>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          {phoneHref ? (
            <a
              href={phoneHref}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#092E27] shadow-sm transition-colors hover:bg-[#F5F0E5]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#092E27]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#092E27] shadow-sm transition-colors hover:bg-[#F5F0E5]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#092E27]" aria-hidden="true" />
              <span>Call Now</span>
            </Link>
          )}

          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#071F1B] shadow-sm transition-colors hover:bg-[#b59049]"
            >
              <FaWhatsapp className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          ) : (
            <Link
              href="/#booking-enquiry"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#071F1B] shadow-sm transition-colors hover:bg-[#b59049]"
            >
              <FaWhatsapp className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
