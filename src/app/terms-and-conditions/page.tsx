import { businessConfig } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/metadata";
import { getLegalPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Terms & Conditions | Pagadala Grand Residency",
  description:
    "Website terms and conditions for Pagadala Grand Residency in Bapatla, Andhra Pradesh.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  const jsonLd = getLegalPageJsonLd({
    path: "/terms-and-conditions",
    name: "Terms & Conditions | Pagadala Grand Residency",
    description:
      "Website terms and conditions for Pagadala Grand Residency in Bapatla, Andhra Pradesh.",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-[#092E27] py-12 text-[#FAF8F2]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            label="Legal"
            title="Terms & Conditions"
            align="left"
            theme="dark"
          />
        </div>
      </section>

      <section className="bg-[#FAF8F2] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#20231F] sm:px-6 lg:px-8">
          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#092E27]">
              Website Scope
            </h2>
            <p>
              By accessing {businessConfig.domain}, you agree to use this website
              for lawful hospitality enquiry and informational purposes
              regarding {businessConfig.name} in Bapatla, Andhra Pradesh.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#092E27]">
              Booking Enquiries &amp; Property Policies
            </h2>
            <p className="text-[#5E5C54]">
              Room availability enquiries submitted through this site do not
              constitute a confirmed reservation until directly acknowledged by
              the Residency front desk. Applicable stay policies, identification
              requirements, check-in/check-out schedules, and tariffs are
              confirmed at the time of booking.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
