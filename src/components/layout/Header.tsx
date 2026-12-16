"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { businessConfig } from "@/config/business";
import { mainNavigation } from "@/config/navigation";
import { trackContactClick } from "@/lib/analytics";
import { buildEnquiryMessage, buildPhoneHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileOpen = openForPath === pathname;

  const phoneHref = buildPhoneHref();
  const phoneDisplay = businessConfig.contact.phoneDisplay;
  const whatsappHref = buildWhatsAppUrl(buildEnquiryMessage({}));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-[#E8E1D5] bg-[#FAF8F2]/95 backdrop-blur-md transition-shadow duration-300",
        isScrolled ? "shadow-[0_6px_24px_rgba(9,46,39,0.08)]" : "shadow-none"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <BrandLogo variant="light" compact />

        {/* Center Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-8">
            {mainNavigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "group relative inline-flex py-2 text-sm font-medium tracking-wide transition-colors",
                      isActive
                        ? "text-[#092E27]"
                        : "text-[#20231F] hover:text-[#092E27]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#C6A15B] transition-transform duration-300 origin-left",
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {phoneHref && phoneDisplay ? (
            <a
              href={phoneHref}
              onClick={() =>
                trackContactClick({
                  method: "phone",
                  location: "header_nav",
                  label: "Header Phone CTA",
                })
              }
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E8E1D5] bg-white px-4 py-2 text-xs xl:text-sm font-medium text-[#20231F] transition-colors hover:border-[#C6A15B] hover:text-[#092E27]"
            >
              <Phone className="h-3.5 w-3.5 text-[#092E27]" aria-hidden="true" />
              <span>{phoneDisplay}</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E8E1D5] bg-white px-4 py-2 text-xs xl:text-sm font-medium text-[#20231F] transition-colors hover:border-[#C6A15B] hover:text-[#092E27]"
            >
              <Phone className="h-3.5 w-3.5 text-[#092E27]" aria-hidden="true" />
              <span>Contact Us</span>
            </Link>
          )}

          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackContactClick({
                  method: "whatsapp",
                  location: "header_nav",
                  label: "Header Enquire Now",
                })
              }
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#092E27] px-5 py-2 text-xs xl:text-sm font-medium text-[#FAF8F2] shadow-sm transition-colors hover:bg-[#123D34]"
            >
              <FaWhatsapp
                className="h-4 w-4 text-[#C6A15B]"
                aria-hidden="true"
              />
              <span>Enquire Now</span>
            </a>
          ) : (
            <Link
              href="/#booking-enquiry"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#092E27] px-5 py-2 text-xs xl:text-sm font-medium text-[#FAF8F2] shadow-sm transition-colors hover:bg-[#123D34]"
            >
              <FaWhatsapp
                className="h-4 w-4 text-[#C6A15B]"
                aria-hidden="true"
              />
              <span>Enquire Now</span>
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() =>
            setOpenForPath((prev) => (prev === pathname ? null : pathname))
          }
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E8E1D5] bg-white text-[#092E27] transition-colors hover:border-[#C6A15B] lg:hidden cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <MobileNavigation
        isOpen={mobileOpen}
        pathname={pathname}
        onClose={() => setOpenForPath(null)}
        phoneHref={phoneHref}
        phoneDisplay={phoneDisplay}
        whatsappHref={whatsappHref}
      />
    </header>
  );
}
