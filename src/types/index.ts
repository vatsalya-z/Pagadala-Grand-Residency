export interface BusinessAddress {
  street: string;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  short: string;
  full: string;
}

export interface BusinessContact {
  phone: string | null;
  phoneDisplay: string | null;
  whatsappNumber: string | null;
  email: string | null;
  frontDeskHours: string;
}

export interface GoogleProfileConfig {
  url: string;
  rating: number | null;
  reviewCount: number | null;
  verified: boolean;
}

export interface SocialLinksConfig {
  facebook: string | null;
  instagram: string | null;
  youtube: string | null;
  googleMaps: string;
}

export interface BusinessConfig {
  name: string;
  legalName: string;
  starClass: string;
  tagline: string;
  description: string;
  domain: string;
  checkInTime: string;
  checkOutTime: string;
  plusCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  address: BusinessAddress;
  contact: BusinessContact;
  googleProfile: GoogleProfileConfig;
  social: SocialLinksConfig;
  geo: {
    region: string;
    placename: string;
  };
}

export interface NavItem {
  label: string;
  href: string;
}

export type AmenityIconName =
  | "wifi"
  | "parking"
  | "restaurant"
  | "room-service"
  | "ac"
  | "front-desk";

export interface AmenityItem {
  id: string;
  label: string;
  icon: AmenityIconName;
  verified: boolean;
}

export interface RoomPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface RoomItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  images: RoomPhoto[];
  featuredOnHome: boolean;
  maxGuests: number | null;
  bedType: string | null;
  pricePerNight: number | null;
  verifiedSpecs: boolean;
  highlights: string[];
}

export interface AttractionItem {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  distance: string | null;
  travelTime: string | null;
  directionsUrl: string;
}

export interface GuestReview {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  relativeDate?: string;
  tripType?: string;
  source: "Google";
}

export type GalleryCategory =
  | "Rooms"
  | "Exterior"
  | "Interiors"
  | "Banquet & Dining";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

export type BlogCategory =
  | "Travel Guides"
  | "Local Attractions"
  | "Stay Experience"
  | "Food & Dining"
  | "Events & Culture";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  seoDescription: string;
  category: BlogCategory;
  publishedAt: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  tags: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
