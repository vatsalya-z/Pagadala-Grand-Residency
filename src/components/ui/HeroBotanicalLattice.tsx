"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

interface HeroBotanicalLatticeProps {
  fullWidth?: boolean;
}

/**
 * Renders the mobile lotus-lattice background (below lg) and the desktop
 * silk-damask emerald hero finish (lg+) with velvety depth, top-left double
 * champagne-gold arcs, bottom-left open lotus mark, and bottom-right curved accent.
 */
export function HeroBotanicalLattice({
  fullWidth = false,
}: HeroBotanicalLatticeProps) {
  const uid = useId().replace(/:/g, "");
  const desktopPatternId = `lotus-damask-desktop-${uid}`;
  const mobilePatternId = `lotus-lattice-mobile-${uid}`;
  const topGoldGradId = `top-gold-arc-${uid}`;
  const bottomGoldGradId = `bottom-gold-arc-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-y-0 left-0 z-0 overflow-hidden",
        fullWidth ? "w-full" : "w-full lg:w-[54%]"
      )}
    >
      {/* Desktop Ambient Velvety Emerald-Forest Depth Gradient */}
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background: fullWidth
            ? "radial-gradient(ellipse 75% 90% at 62% 38%, rgba(16, 72, 60, 0.42) 0%, rgba(9, 46, 39, 0.14) 55%, rgba(4, 24, 19, 0.56) 100%)"
            : "radial-gradient(ellipse 78% 88% at 64% 40%, rgba(16, 72, 60, 0.44) 0%, rgba(9, 46, 39, 0.14) 55%, rgba(4, 24, 19, 0.58) 100%)",
        }}
      />

      {/* Desktop Whisper-Soft Silk-Damask Lotus Pattern (Circle-Free, Radial-Masked) */}
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          maskImage: fullWidth
            ? "radial-gradient(ellipse 56% 62% at 28% 50%, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.72) 68%, rgba(0,0,0,0.95) 100%)"
            : "radial-gradient(ellipse 54% 62% at 44% 52%, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.72) 68%, rgba(0,0,0,0.95) 100%)",
          WebkitMaskImage: fullWidth
            ? "radial-gradient(ellipse 56% 62% at 28% 50%, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.72) 68%, rgba(0,0,0,0.95) 100%)"
            : "radial-gradient(ellipse 54% 62% at 44% 52%, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.72) 68%, rgba(0,0,0,0.95) 100%)",
        }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={desktopPatternId}
              width="168"
              height="168"
              patternUnits="userSpaceOnUse"
            >
              <g
                fill="none"
                stroke="#1C6253"
                strokeWidth="0.9"
                strokeOpacity="0.2"
              >
                {/* Flowing organic ogee botanical stems */}
                <path d="M0 84 C28 40 54 18 84 0 C114 18 140 40 168 84 C140 128 114 150 84 168 C54 150 28 128 0 84 Z" />
                <path d="M26 84 C46 52 64 34 84 22 C104 34 122 52 142 84 C122 116 104 134 84 146 C64 134 46 116 26 84 Z" />

                {/* Fine multi-petal stylized silk lotus motif */}
                <path d="M84 48 C91 60 91 72 84 84 C77 72 77 60 84 48 Z" />
                <path d="M84 120 C91 108 91 96 84 84 C77 96 77 108 84 120 Z" />
                <path d="M48 84 C60 77 72 77 84 84 C72 91 60 91 48 84 Z" />
                <path d="M120 84 C108 77 96 77 84 84 C96 91 108 91 120 84 Z" />

                <path d="M58 58 C71 63 78 71 84 84 C71 78 63 71 58 58 Z" />
                <path d="M110 58 C97 63 90 71 84 84 C97 78 105 71 110 58 Z" />
                <path d="M58 110 C71 105 78 97 84 84 C71 90 63 97 58 110 Z" />
                <path d="M110 110 C97 105 90 97 84 84 C97 90 105 97 110 110 Z" />

                {/* Corner subtle lotus flare */}
                <path d="M0 16 C10 10 10 10 16 0" />
                <path d="M152 0 C158 10 158 10 168 16" />
                <path d="M0 152 C10 158 10 158 16 168" />
                <path d="M152 168 C158 158 158 158 168 152" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${desktopPatternId})`} />
        </svg>
      </div>

      {/* Mobile Seamless Pattern (UNCHANGED — Smaller Motifs, Slightly Reduced Density) */}
      <div
        className="absolute inset-0 opacity-80 lg:hidden"
        style={{
          maskImage:
            "radial-gradient(ellipse 68% 58% at 46% 48%, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0.82) 72%, rgba(0,0,0,1) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 58% at 46% 48%, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0.82) 72%, rgba(0,0,0,1) 100%)",
        }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={mobilePatternId}
              width="92"
              height="92"
              patternUnits="userSpaceOnUse"
            >
              <g
                fill="none"
                stroke="#104438"
                strokeWidth="1"
                strokeOpacity="0.85"
              >
                <path d="M0 46 C15 20 30 10 46 0 C62 10 77 20 92 46 C77 72 62 82 46 92 C30 82 15 72 0 46 Z" />
                <path d="M46 26 C50 34 50 40 46 46 C42 40 42 34 46 26 Z" />
                <path d="M46 66 C50 58 50 52 46 46 C42 52 42 58 46 66 Z" />
                <path d="M26 46 C34 42 40 42 46 46 C40 50 34 50 26 46 Z" />
                <path d="M66 46 C58 42 52 42 46 46 C52 50 58 50 66 46 Z" />
                <path d="M32 32 C39 35 43 39 46 46 C39 43 35 39 32 32 Z" />
                <path d="M60 32 C53 35 49 39 46 46 C53 43 57 39 60 32 Z" />
                <path d="M32 60 C39 57 43 53 46 46 C39 49 35 53 32 60 Z" />
                <path d="M60 60 C53 57 49 53 46 46 C53 49 57 53 60 60 Z" />
              </g>
              <g
                fill="none"
                stroke="#2D7B68"
                strokeWidth="0.6"
                strokeOpacity="0.06"
              >
                <path d="M0 46 C15 20 30 10 46 0 C62 10 77 20 92 46 C77 72 62 82 46 92 C30 82 15 72 0 46 Z" />
                <circle cx="46" cy="46" r="14" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${mobilePatternId})`} />
        </svg>
      </div>

      {/* Desktop Top-Left Luminous Double Champagne-Gold Curved Arcs */}
      <svg
        width="250"
        height="185"
        viewBox="0 0 250 185"
        fill="none"
        className="absolute top-0 left-0 hidden h-44 w-60 lg:block"
      >
        <defs>
          <linearGradient
            id={topGoldGradId}
            x1="0"
            y1="150"
            x2="210"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#8C6D34" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#F0DAA4" stopOpacity="0.92" />
            <stop offset="80%" stopColor="#C6A15B" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#7A5E2B" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <path
          d="M-4 148 C48 76 122 28 214 -4"
          stroke={`url(#${topGoldGradId})`}
          strokeWidth="1.8"
        />
        <path
          d="M-4 108 C42 54 102 22 178 -4"
          stroke={`url(#${topGoldGradId})`}
          strokeOpacity="0.55"
          strokeWidth="1"
        />
      </svg>

      {/* Desktop Bottom-Left Minimalist Open Lotus Outline */}
      <svg
        width="156"
        height="136"
        viewBox="0 0 156 136"
        fill="none"
        className="absolute bottom-0 left-0 hidden h-32 w-36 lg:block"
      >
        <g
          stroke="#C6A15B"
          strokeOpacity="0.28"
          strokeWidth="1.05"
          strokeLinejoin="round"
        >
          {/* Center lotus petal */}
          <path d="M56 136 C45 104 46 66 56 44 C66 66 67 104 56 136 Z" />
          {/* Inner left & right petals */}
          <path d="M52 136 C28 112 22 76 26 52 C42 70 50 100 54 136" />
          <path d="M60 136 C84 112 90 76 86 52 C70 70 62 100 58 136" />
          {/* Mid outward petals */}
          <path d="M44 136 C12 118 0 92 -4 72 C18 84 36 106 48 136" />
          <path d="M68 136 C100 118 114 92 118 72 C96 84 78 106 64 136" />
          {/* Outer open base petals */}
          <path d="M74 136 C106 126 128 108 138 92 C112 96 90 112 70 136" />
          <path d="M36 136 C12 128 -2 118 -8 108 C12 112 26 122 38 136" />
        </g>
      </svg>

      {/* Desktop Bottom-Right Sweeping Double Champagne-Gold Arc */}
      <svg
        width="320"
        height="160"
        viewBox="0 0 320 160"
        fill="none"
        className="absolute right-0 bottom-0 hidden h-40 w-80 lg:block"
      >
        <defs>
          <linearGradient
            id={bottomGoldGradId}
            x1="40"
            y1="160"
            x2="280"
            y2="20"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#8C6D34" stopOpacity="0.2" />
            <stop offset="45%" stopColor="#C6A15B" stopOpacity="0.82" />
            <stop offset="82%" stopColor="#F3DFA9" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C6A15B" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M36 160 C128 148 214 96 286 14"
          stroke={`url(#${bottomGoldGradId})`}
          strokeWidth="1.8"
        />
        <path
          d="M106 160 C176 148 238 112 292 48"
          stroke={`url(#${bottomGoldGradId})`}
          strokeOpacity="0.52"
          strokeWidth="0.95"
        />
      </svg>
    </div>
  );
}

interface DesktopHeroCurveStrokeProps {
  heightViewBox?: 420 | 500;
}

/**
 * Renders the satin metallic champagne-gold diagonal divider ribbon and soft
 * panel shadow over the right-side hero photograph on desktop split heroes.
 */
export function DesktopHeroCurveStroke({
  heightViewBox = 420,
}: DesktopHeroCurveStrokeProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `hero-seam-gold-${uid}`;
  const pathD =
    heightViewBox === 500
      ? "M165,0 C95,145 48,325 18,500"
      : "M165,0 C95,120 48,275 18,420";

  return (
    <svg
      viewBox={`0 0 220 ${heightViewBox}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-y-0 left-0 z-10 h-full w-[var(--hcw)] overflow-visible"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F3DFA9" />
          <stop offset="35%" stopColor="#C6A15B" />
          <stop offset="70%" stopColor="#F0D89E" />
          <stop offset="100%" stopColor="#A6823F" />
        </linearGradient>
      </defs>
      {/* Subtle 3D shadow cast onto photograph along right side of green panel */}
      <path
        d={pathD}
        fill="none"
        stroke="#041914"
        strokeOpacity="0.45"
        strokeWidth="11"
        transform="translate(4, 0)"
        style={{ filter: "blur(4px)" }}
      />
      {/* Luminous satin champagne-gold divider */}
      <path
        d={pathD}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="3.4"
      />
    </svg>
  );
}
