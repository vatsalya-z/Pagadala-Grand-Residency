import Link from "next/link";
import {
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { businessConfig } from "@/config/business";
import { footerLegalLinks, mainNavigation } from "@/config/navigation";
import { buildPhoneHref } from "@/lib/whatsapp";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const { address, contact, social, googleProfile } = businessConfig;
  const phoneHref = buildPhoneHref();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071F1B] text-[#F5F0E5] border-t border-[#123D34]">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-32 sm:px-6 sm:pb-24 lg:px-8 lg:pt-14 lg:pb-28">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-[#123D34]">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 lg:pr-8">
            <BrandLogo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F0E5]/75">
              A comfortable and well-located hotel in Bapatla, offering modern
              accommodation and convenient access to popular attractions.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 lg:px-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#F5F0E5]/80 transition-colors hover:text-[#C6A15B]"
                  >
                    {item.label === "About" ? "About Us" : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="lg:col-span-4 lg:px-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F0E5]/80">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]"
                  aria-hidden="true"
                />
                <span>{address.full}</span>
              </li>

              {phoneHref && contact.phoneDisplay ? (
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#C6A15B]"
                    aria-hidden="true"
                  />
                  <a
                    href={phoneHref}
                    className="transition-colors hover:text-[#C6A15B]"
                  >
                    {contact.phoneDisplay}
                  </a>
                </li>
              ) : (
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#C6A15B]"
                    aria-hidden="true"
                  />
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-[#C6A15B]"
                  >
                    Contact Front Desk
                  </Link>
                </li>
              )}

              {contact.email && (
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#C6A15B]"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-[#C6A15B]"
                  >
                    {contact.email}
                  </a>
                </li>
              )}

              <li className="flex items-center gap-2.5">
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-[#C6A15B]"
                  aria-hidden="true"
                />
                <a
                  href={googleProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#C6A15B]"
                >
                  Open in Google Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Links */}
          <div className="lg:col-span-2 lg:pl-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              Follow Us
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#F5F0E5]/70">
              Locate our residency and connect with us in Bapatla.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {social.facebook && (
                <a
                  href={social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pagadala Grand Residency on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#123D34] bg-[#092E27] text-[#F5F0E5] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
                >
                  <FaFacebookF className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {social.instagram && (
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pagadala Grand Residency on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#123D34] bg-[#092E27] text-[#F5F0E5] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
                >
                  <FaInstagram className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {social.youtube && (
                <a
                  href={social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pagadala Grand Residency on YouTube"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#123D34] bg-[#092E27] text-[#F5F0E5] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
                >
                  <FaYoutube className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={social.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pagadala Grand Residency on Google Maps"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#123D34] bg-[#092E27] text-[#F5F0E5] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="mt-10 flex flex-col gap-4 border-t border-[#123D34] pt-6 text-xs text-[#F5F0E5]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {businessConfig.name}. All Rights Reserved.
          </p>

          <ul className="flex flex-wrap items-center gap-4">
            {footerLegalLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#C6A15B]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
