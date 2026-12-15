import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, HeartHandshake, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const HIGHLIGHTS = [
  {
    id: "comfortable-stay",
    label: "Comfortable Stay",
    icon: BedDouble,
  },
  {
    id: "convenient-location",
    label: "Convenient Location",
    icon: MapPin,
  },
  {
    id: "hospitality",
    label: "Hospitality",
    icon: HeartHandshake,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Pagadala Grand Residency"
      className="border-y border-[#E8E1D5]/80 bg-[#F5F0E5]/65 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Exterior Photo */}
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#FAF8F2] shadow-[0_12px_32px_rgba(9,46,39,0.08)]">
              <Image
                src="/images/pagadala-grand-entrance-bapatla.jpg"
                alt="Pagadala Grand Residency main entrance and Bommarillu Grand Family Restaurant signage on AG College Road, Bapatla"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>
          </Reveal>

          {/* Right Editorial Content */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <SectionHeading
              label="About Us"
              title="A Trusted Hotel in the Heart of Bapatla"
              description="Pagadala Grand Residency is a 3-star hotel in Bapatla, Andhra Pradesh, offering clean air-conditioned rooms, on-site family dining at Bommarillu Restaurant, banquet facilities, and convenient access to surrounding attractions."
              align="left"
            />

            <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id} className="flex items-center gap-2.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/50 bg-[#FFFFFF] text-[#7E6028] shadow-xs">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold leading-snug text-[#20231F]">
                        {item.label}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <Link
                href="/about"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-lg border border-[#C6A15B]/70 bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#20231F] transition-colors hover:border-[#092E27] hover:bg-[#092E27] hover:text-[#FAF8F2] sm:self-auto"
              >
                <span>
                  Read More
                  <span className="sr-only">
                    {" "}
                    about Pagadala Grand Residency
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 text-[#7E6028]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
