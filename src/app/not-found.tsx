import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-[#FAF8F2] px-4 py-20 text-center">
      <div className="max-w-lg">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#7E6028]">
          404 &middot; Page Not Found
        </span>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-[#092E27] sm:text-5xl">
          We Could Not Find That Page
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#5E5C54] sm:text-base">
          The page you are looking for may have moved or is unavailable. Return
          to the Pagadala Grand Residency homepage to explore rooms, gallery,
          Bapatla travel guides, and stay enquiries.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#092E27] px-6 py-2.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#123D34]"
          >
            <ArrowLeft className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/rooms"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E8E1D5] bg-white px-5 py-2.5 text-sm font-medium text-[#20231F] transition-colors hover:border-[#092E27]"
          >
            Explore Rooms
          </Link>
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E8E1D5] bg-white px-5 py-2.5 text-sm font-medium text-[#20231F] transition-colors hover:border-[#092E27]"
          >
            Travel Guides
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E8E1D5] bg-white px-5 py-2.5 text-sm font-medium text-[#20231F] transition-colors hover:border-[#092E27]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
