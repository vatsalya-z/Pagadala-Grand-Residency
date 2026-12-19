import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import {
  GoogleTagManager,
  GoogleTagManagerNoScript,
} from "@/components/analytics/GoogleTagManager";
import { FloatingContactButtons } from "@/components/layout/FloatingContactButtons";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { TopBar } from "@/components/layout/TopBar";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { createPageMetadata } from "@/lib/metadata";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata = createPageMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FAF8F2] font-sans text-[#20231F] antialiased overflow-x-clip selection:bg-[#C6A15B]/30 selection:text-[#092E27]"
      >
        <GoogleTagManagerNoScript />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#092E27] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FAF8F2]"
        >
          Skip to main content
        </a>

        <GoogleTagManager />
        <GoogleAnalytics />
        <MotionProvider>
          <TopBar />
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <FloatingContactButtons />
          <MobileBottomBar />
        </MotionProvider>
      </body>
    </html>
  );
}
