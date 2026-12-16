import Link from "next/link";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { businessConfig } from "@/config/business";
import { contactFaqs } from "@/data/faqs";
import { FaqSection } from "@/components/ui/FaqSection";
import { PageHero } from "@/components/ui/PageHero";
import {
  buildEnquiryMessage,
  buildPhoneHref,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { createPageMetadata } from "@/lib/metadata";
import { getContactPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Contact & Location | Pagadala Grand Residency, Bapatla",
  description:
    "Contact Pagadala Grand Residency at +91 85218 06846 or visit us at Ward No. 20, 12-4-4, AG College Road, Maddiboinavaripalem, Bapatla, Andhra Pradesh 522101.",
  path: "/contact",
  ogImage: "/images/contact-front-desk-bapatla.jpg",
  ogImageAlt:
    "24-hour reception and front desk at Pagadala Grand Residency in Bapatla",
  keywords: [
    "Pagadala Grand Residency contact number",
    "Pagadala Grand Residency Bapatla address",
    "hotel near AG College Road Bapatla",
    "Bapatla hotel booking phone",
  ],
});

export default function ContactPage() {
  const { address, contact, googleProfile, coordinates, plusCode } =
    businessConfig;
  const phoneHref = buildPhoneHref();
  const whatsappHref = buildWhatsAppUrl(buildEnquiryMessage({}));
  const jsonLd = getContactPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        ariaLabel="Contact Pagadala Grand Residency"
        label="Contact Us"
        title="Reach Pagadala Grand Residency"
        description="Get in touch with our front desk for room availability, family bookings, banquet enquiries, or directions in Bapatla."
        breadcrumbLabel="Contact"
        imageSrc="/images/contact-front-desk-bapatla.jpg"
        imageAlt="Welcoming 24-hour hotel reception and front desk at Pagadala Grand Residency, Bapatla"
      />

      <section className="bg-[#FAF8F2] py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:gap-8 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Verified Address & Contact Card */}
          <div className="rounded-2xl border border-[#E8E1D5] bg-white p-5 shadow-sm sm:p-8 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-2xl font-semibold text-[#20231F]">
                Residency Details
              </h2>
              {googleProfile.verified && googleProfile.rating !== null && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F0E5] px-3 py-1 text-xs font-semibold text-[#092E27]">
                  <Star
                    className="h-3.5 w-3.5 fill-[#C6A15B] text-[#C6A15B]"
                    aria-hidden="true"
                  />
                  <span>
                    {googleProfile.rating} ({googleProfile.reviewCount})
                  </span>
                </span>
              )}
            </div>

            <ul className="mt-6 space-y-5 text-sm text-[#20231F]">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#7E6028]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#092E27]">Address</p>
                  <p className="mt-1 leading-relaxed text-[#5E5C54]">
                    {address.full}
                  </p>
                  <p className="mt-1 text-xs text-[#5E5C54]">
                    Plus Code: {plusCode}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#7E6028]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#092E27]">
                    Phone &amp; WhatsApp
                  </p>
                  {phoneHref && contact.phoneDisplay ? (
                    <a
                      href={phoneHref}
                      className="mt-1 inline-block font-medium text-[#092E27] hover:underline"
                    >
                      {contact.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-1 text-[#5E5C54]">
                      Direct telephone line pending property confirmation.
                    </p>
                  )}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#7E6028]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#092E27]">
                    Front Desk &amp; Timings
                  </p>
                  <p className="mt-1 text-[#5E5C54]">
                    Front Desk: {contact.frontDeskHours}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5E5C54]">
                    Check-in: {businessConfig.checkInTime} &middot; Check-out:{" "}
                    {businessConfig.checkOutTime}
                  </p>
                </div>
              </li>

              {contact.email && (
                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#7E6028]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#092E27]">Email</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 inline-block text-[#092E27] hover:underline"
                    >
                      {contact.email}
                    </a>
                  </div>
                </li>
              )}
            </ul>

            <div className="mt-7 flex flex-col gap-3">
              {phoneHref && (
                <a
                  href={phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#092E27] px-5 py-2.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
                >
                  <Phone className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>Call {contact.phoneDisplay}</span>
                </a>
              )}

              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#C6A15B] px-5 py-2.5 text-sm font-semibold text-[#071F1B] transition-colors hover:bg-[#b59049]"
                >
                  <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              ) : (
                <Link
                  href="/#booking-enquiry"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#C6A15B] bg-[#FAF8F2] px-5 py-2.5 text-sm font-medium text-[#092E27] transition-colors hover:bg-[#F5F0E5]"
                >
                  <FaWhatsapp
                    className="h-[18px] w-[18px] text-[#7E6028]"
                    aria-hidden="true"
                  />
                  <span>Prepare Stay Enquiry</span>
                </Link>
              )}

              <a
                href={googleProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E8E1D5] bg-[#FAF8F2] px-5 py-2.5 text-sm font-medium text-[#20231F] transition-colors hover:border-[#092E27]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink
                  className="h-4 w-4 text-[#7E6028]"
                  aria-hidden="true"
                />
              </a>

              <div className="pt-2 text-center text-xs text-[#5E5C54]">
                Arriving by train or road?{" "}
                <Link
                  href="/blog/how-to-reach-bapatla-by-train-road-and-air"
                  className="font-semibold text-[#092E27] underline-offset-4 hover:underline"
                >
                  Read our Bapatla arrival guide
                </Link>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="overflow-hidden rounded-2xl border border-[#E8E1D5] bg-white shadow-sm lg:col-span-7">
            <iframe
              title="Map showing Pagadala Grand Residency in Bapatla, Andhra Pradesh"
              src={`https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}+(Pagadala+Grand+Residency)&t=&z=17&ie=UTF8&iwloc=&output=embed`}
              className="h-[320px] w-full border-0 sm:h-[400px] lg:h-full lg:min-h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <FaqSection
        faqs={contactFaqs}
        label="Contact & Arrival FAQs"
        title="Directions, Front Desk & Check-In FAQs"
        description="Quick answers about reaching Pagadala Grand Residency, 24-hour front desk support, parking, and check-in requirements."
        surface="ivory"
      />
    </>
  );
}
