import type { BusinessConfig } from "@/types";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Pagadala+Grand+Residency/@15.9016485,80.4681208,17z/data=!4m21!1m11!3m10!1s0x3a4a3fc8cef01a65:0xfb78862942d2f20d!2sPagadala+Grand+Residency!5m2!4m1!1i2!8m2!3d15.9016485!4d80.4681208!10e1!16s%2Fg%2F11krpqpt3p!3m8!1s0x3a4a3fc8cef01a65:0xfb78862942d2f20d!5m2!4m1!1i2!8m2!3d15.9016485!4d80.4681208!16s%2Fg%2F11krpqpt3p";

const cleanEnv = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

/**
 * Centralized business configuration for Pagadala Grand Residency.
 * Details verified from the official Google Business Profile and property owner.
 */
export const businessConfig: BusinessConfig = {
  name: "Pagadala Grand Residency",
  legalName: "Pagadala Grand Residency",
  starClass: "3-Star Hotel",
  tagline: "A Comfortable & Elegant Stay in Bapatla",
  description:
    "A 3-star hotel in Bapatla, Andhra Pradesh offering clean, spacious air-conditioned rooms, on-site dining at Bommarillu Grand Family Restaurant, banquet facilities, and convenient access to Suryalanka Beach.",
  domain: "https://pagadalagrand.in",
  checkInTime: "12:00 PM",
  checkOutTime: "11:00 AM",
  plusCode: "WF29+M6 Bapatla, Andhra Pradesh",
  coordinates: {
    lat: 15.9016485,
    lng: 80.4681208,
  },
  address: {
    street: "Ward No. 20, 12-4-4, AG College Road",
    locality: "Maddiboinavaripalem",
    city: "Bapatla",
    state: "Andhra Pradesh",
    postalCode: "522101",
    country: "India",
    short:
      "Ward No. 20, 12-4-4, AG College Rd, Maddiboinavaripalem, Bapatla, Andhra Pradesh 522101",
    full: "Ward No. 20, 12-4-4, AG College Road, Maddiboinavaripalem, Bapatla, Andhra Pradesh 522101, India",
  },
  contact: {
    phone: cleanEnv(process.env.NEXT_PUBLIC_HOTEL_PHONE) ?? "+919694469380",
    phoneDisplay:
      cleanEnv(process.env.NEXT_PUBLIC_HOTEL_PHONE_DISPLAY) ?? "+91 96944 69380",
    whatsappNumber:
      cleanEnv(process.env.NEXT_PUBLIC_HOTEL_WHATSAPP) ?? "919694469380",
    email: cleanEnv(process.env.NEXT_PUBLIC_HOTEL_EMAIL),
    frontDeskHours: "24 Hours",
  },
  googleProfile: {
    url: GOOGLE_MAPS_URL,
    rating: 4.3,
    reviewCount: 818,
    verified: true,
  },
  social: {
    facebook: cleanEnv(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK),
    instagram: cleanEnv(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    youtube: cleanEnv(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE),
    googleMaps: GOOGLE_MAPS_URL,
  },
  geo: {
    region: "IN-AP",
    placename: "Bapatla, Andhra Pradesh",
  },
};
