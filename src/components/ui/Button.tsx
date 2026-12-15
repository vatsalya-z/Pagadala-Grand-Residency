import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "gold"
  | "forest"
  | "white"
  | "outline-light"
  | "outline-gold"
  | "outline-dark";

type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  gold: "bg-[#C6A15B] text-[#071F1B] hover:bg-[#b59049] border border-[#C6A15B] shadow-sm",
  forest:
    "bg-[#092E27] text-[#FAF8F2] hover:bg-[#123D34] border border-[#092E27] shadow-sm",
  white:
    "bg-[#FFFFFF] text-[#092E27] hover:bg-[#F5F0E5] border border-[#FFFFFF] shadow-sm",
  "outline-light":
    "bg-transparent text-[#FAF8F2] border border-[#FAF8F2]/45 hover:border-[#C6A15B] hover:text-[#C6A15B]",
  "outline-gold":
    "bg-[#FAF8F2] text-[#20231F] border border-[#C6A15B]/60 hover:border-[#092E27] hover:bg-[#F5F0E5]",
  "outline-dark":
    "bg-transparent text-[#20231F] border border-[#E8E1D5] hover:border-[#092E27] hover:bg-[#F5F0E5]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs min-h-[38px]",
  md: "px-5 py-2.5 text-sm min-h-[44px]",
  lg: "px-6 py-3 text-sm sm:text-base min-h-[46px]",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-wide transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const classes = cn(
    baseClasses,
    variantStyles[props.variant ?? "forest"],
    sizeStyles[props.size ?? "md"],
    props.className
  );

  if (typeof props.href === "string") {
    const { href, external, children } = props;
    if (
      external ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:")
    ) {
      return (
        <a
          href={href}
          className={classes}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props["aria-label"]}
      className={classes}
    >
      {props.children}
    </button>
  );
}
