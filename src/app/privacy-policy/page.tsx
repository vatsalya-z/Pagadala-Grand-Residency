import { businessConfig } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy Policy | Pagadala Grand Residency",
  description:
    "Privacy policy for visitors using the official website of Pagadala Grand Residency in Bapatla, Andhra Pradesh.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[#092E27] py-12 text-[#FAF8F2]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            label="Legal"
            title="Privacy Policy"
            align="left"
            theme="dark"
          />
        </div>
      </section>

      <section className="bg-[#FAF8F2] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-5 px-4 text-sm leading-relaxed text-[#20231F] sm:px-6 lg:px-8">
          <p>
            {businessConfig.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
            &ldquo;the Residency&rdquo;), located at {businessConfig.address.full},
            respects the privacy of visitors browsing{" "}
            {businessConfig.domain}.
          </p>
          <p className="text-[#5E5C54]">
            When you prepare a stay enquiry using our website, the dates and
            guest count you enter are formatted locally in your browser so you
            can share your enquiry directly with our front desk. We do not sell
            or rent visitor information to third parties.
          </p>
          <p className="text-[#5E5C54]">
            External links to Google Maps or WhatsApp are governed by the
            respective privacy policies of those platforms. For any privacy
            questions, please contact our front desk at the property address
            listed above.
          </p>
        </div>
      </section>
    </>
  );
}
