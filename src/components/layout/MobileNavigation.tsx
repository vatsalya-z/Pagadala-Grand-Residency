"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { mainNavigation } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
  phoneHref: string | null;
  phoneDisplay: string | null;
  whatsappHref: string | null;
}

export function MobileNavigation({
  isOpen,
  pathname,
  onClose,
  phoneHref,
  phoneDisplay,
  whatsappHref,
}: MobileNavigationProps) {
  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      className="lg:hidden border-t border-[#E8E1D5] bg-[#FAF8F2] shadow-lg"
    >
      <nav
        aria-label="Mobile Navigation"
        className="mx-auto max-w-7xl px-4 py-4 sm:px-6"
      >
        <ul className="flex flex-col divide-y divide-[#E8E1D5]/70">
          {mainNavigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex min-h-[46px] items-center justify-between py-2.5 text-base font-medium transition-colors",
                    isActive
                      ? "text-[#092E27] font-semibold"
                      : "text-[#20231F] hover:text-[#092E27]"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {phoneHref && phoneDisplay ? (
            <a
              href={phoneHref}
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#092E27]/25 bg-white px-4 py-2.5 text-sm font-medium text-[#20231F] transition-colors hover:border-[#092E27]"
            >
              <Phone className="h-4 w-4 text-[#092E27]" aria-hidden="true" />
              <span>{phoneDisplay}</span>
            </a>
          ) : (
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#092E27]/25 bg-white px-4 py-2.5 text-sm font-medium text-[#20231F] transition-colors hover:border-[#092E27]"
            >
              <Phone className="h-4 w-4 text-[#092E27]" aria-hidden="true" />
              <span>Contact Front Desk</span>
            </Link>
          )}

          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#092E27] px-4 py-2.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
            >
              <FaWhatsapp className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
              <span>Enquire Now</span>
            </a>
          ) : (
            <Link
              href="/#booking-enquiry"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#092E27] px-4 py-2.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
            >
              <FaWhatsapp className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
              <span>Enquire Now</span>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
