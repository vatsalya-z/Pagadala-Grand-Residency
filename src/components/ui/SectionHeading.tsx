import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  theme = "light",
  className,
  as: HeadingTag = "h2",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        isCentered ? "mx-auto max-w-2xl text-center" : "text-left",
        className
      )}
    >
      <div
        className={cn(
          "mb-2.5 flex items-center gap-3",
          isCentered ? "justify-center" : "justify-start"
        )}
      >
        <span className="h-px w-7 bg-[#C6A15B]" aria-hidden="true" />
        <span
          className={cn(
            "text-[11px] font-semibold uppercase tracking-[0.22em]",
            isDark ? "text-[#C6A15B]" : "text-[#7E6028]"
          )}
        >
          {label}
        </span>
        {isCentered && (
          <span className="h-px w-7 bg-[#C6A15B]" aria-hidden="true" />
        )}
      </div>

      <HeadingTag
        className={cn(
          "font-serif text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.15]",
          isDark ? "text-[#FAF8F2]" : "text-[#20231F]"
        )}
      >
        {title}
      </HeadingTag>

      {description && (
        <p
          className={cn(
            "mt-3 text-sm leading-relaxed sm:text-base",
            isDark ? "text-[#F5F0E5]/85" : "text-[#5E5C54]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
