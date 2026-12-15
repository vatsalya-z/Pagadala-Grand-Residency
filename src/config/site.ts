import { businessConfig } from "./business";

export const siteConfig = {
  siteName: businessConfig.name,
  baseUrl: businessConfig.domain,
  defaultTitle: "Pagadala Grand Residency | Hotel in Bapatla, Andhra Pradesh",
  defaultDescription:
    "Discover Pagadala Grand Residency in Bapatla, Andhra Pradesh. Explore comfortable accommodation, hotel facilities and convenient access to nearby attractions.",
  defaultOgImage: "/images/hero-luxury-room-bapatla.jpg",
  locale: "en_IN",
  developerCredit: {
    name: "Zoom Digital",
    url: null as string | null,
  },
} as const;
