"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { FaqItem } from "@/types";
import { businessConfig } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFaqJsonLd } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import {
  buildEnquiryMessage,
  buildPhoneHref,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

interface FaqSectionProps {
  faqs: FaqItem[];
  label?: string;
  title?: string;
  description?: string;
  surface?: "cream" | "ivory";
  id?: string;
}

export function FaqSection({
  faqs,
  label = "Frequently Asked Questions",
  title = "Helpful Information for Your Stay",
  description = "Clear answers to common questions about stays, amenities, and visiting Bapatla.",
  surface = "ivory",
  id = "faqs",
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  if (faqs.length === 0) return null;

  const faqJsonLd = getFaqJsonLd(faqs);
  const phoneHref = buildPhoneHref();
  const whatsappHref = buildWhatsAppUrl(buildEnquiryMessage({}));

  return (
    <section
      id={id}
      aria-label={title}
      className={cn(
        "scroll-mt-24 border-t border-[#E8E1D5]/80 py-12 sm:py-16 lg:py-20",
        surface === "ivory" ? "bg-[#F5F0E5]/65" : "bg-[#FAF8F2]"
      )}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={label}
          title={title}
          description={description}
          align="center"
        />

        <div className="mt-8 space-y-3 sm:mt-10 sm:space-y-3.5">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <div
                key={faq.id}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-[#FFFFFF] transition-colors duration-200",
                  isOpen
                    ? "border-[#C6A15B]/75 shadow-[0_8px_24px_rgba(9,46,39,0.06)]"
                    : "border-[#E8E1D5] hover:border-[#C6A15B]/50"
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenId((prev) => (prev === faq.id ? null : faq.id))
                    }
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
                  >
                    <span className="font-serif text-lg font-semibold leading-snug text-[#20231F] sm:text-xl">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                        isOpen
                          ? "rotate-180 border-[#092E27] bg-[#092E27] text-[#C6A15B]"
                          : "border-[#E8E1D5] bg-[#FAF8F2] text-[#7E6028]"
                      )}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#E8E1D5]/70 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-[#5E5C54] sm:px-6 sm:text-[15px]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Direct Front Desk Quick Help */}
        {(phoneHref || whatsappHref) && (
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E8E1D5] bg-white px-5 py-4 text-center sm:flex-row sm:px-6 sm:text-left">
            <div>
              <p className="text-sm font-semibold text-[#092E27]">
                Have another question about your stay?
              </p>
              <p className="text-xs text-[#5E5C54]">
                Our 24-hour front desk is happy to assist you directly.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {phoneHref && (
                <a
                  href={phoneHref}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E8E1D5] bg-[#FAF8F2] px-4 py-2 text-xs font-medium text-[#20231F] transition-colors hover:border-[#092E27]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#092E27]" aria-hidden="true" />
                  <span>{businessConfig.contact.phoneDisplay}</span>
                </a>
              )}
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#092E27] px-4 py-2 text-xs font-medium text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
                >
                  <FaWhatsapp
                    className="h-3.5 w-3.5 text-[#C6A15B]"
                    aria-hidden="true"
                  />
                  <span>Ask on WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
