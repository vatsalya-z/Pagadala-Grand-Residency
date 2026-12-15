import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

/**
 * Clean, temporary typographic & minimal lotus emblem for Pagadala Grand Residency.
 * Replace this component's inner SVG/markup with an official approved logo file when provided.
 */
export function BrandLogo({
  variant = "light",
  compact = false,
  className,
}: BrandLogoProps) {
  const isDarkBg = variant === "dark";

  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 group shrink-0", className)}
    >
      <svg
        width={compact ? 34 : 40}
        height={compact ? 26 : 30}
        viewBox="0 0 44 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
      >
        {/* Minimalist hospitality lotus crest */}
        <path
          d="M22 4C18.8 10 17.6 16.5 22 24C26.4 16.5 25.2 10 22 4Z"
          stroke="#C6A15B"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M22 24C16.5 21.5 12.2 16 11.5 9.5C15.8 11.2 19.3 15.8 22 24Z"
          stroke="#C6A15B"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M22 24C27.5 21.5 31.8 16 32.5 9.5C28.2 11.2 24.7 15.8 22 24Z"
          stroke="#C6A15B"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M22 24C14.5 24 8.2 20.5 5 15C10.2 15.2 16 18.2 22 24Z"
          stroke="#C6A15B"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M22 24C29.5 24 35.8 20.5 39 15C33.8 15.2 28 18.2 22 24Z"
          stroke="#C6A15B"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M11 27.5H33"
          stroke="#C6A15B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif font-semibold tracking-[0.14em] uppercase",
            compact ? "text-base sm:text-lg" : "text-lg sm:text-xl",
            isDarkBg ? "text-[#FAF8F2]" : "text-[#092E27]"
          )}
        >
          Pagadala
        </span>
        <span
          className={cn(
            "mt-0.5 text-[9px] sm:text-[10px] font-medium tracking-[0.26em] uppercase",
            isDarkBg ? "text-[#C6A15B]" : "text-[#5E5C54]"
          )}
        >
          Grand Residency
        </span>
      </div>
    </Link>
  );
}
