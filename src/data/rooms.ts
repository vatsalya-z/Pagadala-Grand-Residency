import type { RoomItem } from "@/types";

export const roomsData: RoomItem[] = [
  {
    id: "executive-room",
    slug: "executive-room",
    name: "Executive Room",
    description:
      "A cozy and well-designed room ideal for business and leisure travellers, featuring clean white linens, air conditioning, flat-screen TV, and modern interiors.",
    image: "/images/executive-room-pagadala-grand.jpg",
    imageAlt:
      "Executive Room at Pagadala Grand Residency featuring a king bed with crisp white linens, deep forest green runner, walnut headboard, and writing desk",
    featuredOnHome: true,
    maxGuests: null,
    bedType: null,
    pricePerNight: null,
    verifiedSpecs: false,
    highlights: [
      "Air Conditioning",
      "Free Wi-Fi",
      "Flat-Screen TV",
      "Room Service",
      "Attached Modern Bathroom",
    ],
    images: [
      {
        src: "/images/executive-room-pagadala-grand.jpg",
        alt: "Executive Room with king bed, forest green runner, walnut headboard, and sunlit desk area",
        caption: "Executive Room — Main View",
      },
      {
        src: "/images/gmb/room-executive-king-white.jpg",
        alt: "Executive Room interior with king bed, wooden shelving, TV, and mini-fridge",
        caption: "Executive Room — Property Photo",
      },
      {
        src: "/images/gmb/room-deluxe-warm-sofa.jpg",
        alt: "Executive room angle showing seating sofa, mounted TV, and recessed ceiling lighting",
        caption: "Executive Room — Seating & TV",
      },
      {
        src: "/images/gmb/room-attached-bathroom.jpg",
        alt: "Clean tiled attached bathroom with glass shower partition and modern fittings",
        caption: "Attached Bathroom",
      },
    ],
  },
  {
    id: "suite-room",
    slug: "suite-room",
    name: "Suite Room",
    description:
      "A spacious accommodation option with additional comfort and separate living space, suited for families and extended stays in Bapatla.",
    image: "/images/suite-room-pagadala-grand.jpg",
    imageAlt:
      "Suite Room at Pagadala Grand Residency showing a sunlit separate living lounge and adjoining king bedroom",
    featuredOnHome: true,
    maxGuests: null,
    bedType: null,
    pricePerNight: null,
    verifiedSpecs: false,
    highlights: [
      "Air Conditioning",
      "Free Wi-Fi",
      "Sofa & Coffee Table",
      "Room Service",
      "Separate Living Lounge",
    ],
    images: [
      {
        src: "/images/suite-room-pagadala-grand.jpg",
        alt: "Suite Room with separate linen sofa lounge, teak coffee table, and adjoining king bedroom",
        caption: "Suite Room — Main View",
      },
      {
        src: "/images/gmb/room-suite-living-bedroom.jpg",
        alt: "Suite Room connecting lounge area with blue sofa and adjoining bedroom",
        caption: "Suite — Living & Bedroom",
      },
      {
        src: "/images/gmb/room-suite-lounge.jpg",
        alt: "Suite sitting area with cushioned sofa, wooden paneling, and recessed ceiling lighting",
        caption: "Suite — Private Lounge",
      },
      {
        src: "/images/gmb/room-executive-suite-granite.jpg",
        alt: "Spacious suite room with dark granite flooring, king bed, and lounge coffee table",
        caption: "Suite — Bedroom & Seating",
      },
    ],
  },
  {
    id: "deluxe-king-room",
    slug: "deluxe-king-room",
    name: "Deluxe King Room",
    description:
      "Bright, neatly maintained rooms with warm gold accent walls, wardrobe storage, electric kettle setup, and comfortable bedding for couples and solo guests.",
    image: "/images/gmb/room-deluxe-gold-wall.jpg",
    imageAlt:
      "Deluxe King Room at Pagadala Grand Residency with warm gold accent wall and crisp bedding",
    featuredOnHome: false,
    maxGuests: null,
    bedType: null,
    pricePerNight: null,
    verifiedSpecs: false,
    highlights: [
      "Air Conditioning",
      "Free Wi-Fi",
      "Wardrobe & Kettle",
      "24-Hour Front Desk",
      "Warm Ambient Lighting",
    ],
    images: [
      {
        src: "/images/gmb/room-deluxe-gold-wall.jpg",
        alt: "Deluxe King Room with warm gold textured accent wall and side seating",
        caption: "Deluxe King Room — Gold Wall",
      },
      {
        src: "/images/gmb/room-deluxe-wardrobe-kettle.jpg",
        alt: "Deluxe room featuring wooden wardrobe, sofa seating, and tea/coffee kettle setup",
        caption: "Deluxe Room — Wardrobe & Kettle",
      },
      {
        src: "/images/gmb/room-ambient-blue.jpg",
        alt: "Evening ambient ceiling lighting inside a guest room at Pagadala Grand Residency",
        caption: "Evening Ambient Lighting",
      },
    ],
  },
  {
    id: "luxury-king-suite",
    slug: "luxury-king-suite",
    name: "Luxury King Suite",
    description:
      "Refined accommodation featuring polished marble flooring, an artistic backlit headboard, cushioned sofa seating, and generous floor space.",
    image: "/images/gmb/room-luxury-suite-sofa.jpg",
    imageAlt:
      "Luxury King Suite at Pagadala Grand Residency with backlit headboard, marble flooring, and beige sofa",
    featuredOnHome: false,
    maxGuests: null,
    bedType: null,
    pricePerNight: null,
    verifiedSpecs: false,
    highlights: [
      "Air Conditioning",
      "Free Wi-Fi",
      "Sofa Seating Corner",
      "Room Service",
      "Backlit Designer Headboard",
    ],
    images: [
      {
        src: "/images/gmb/room-luxury-suite-sofa.jpg",
        alt: "Luxury King Suite showing king bed, wavy backlit headboard, and cushioned sofa",
        caption: "Luxury Suite — Wide View",
      },
      {
        src: "/images/gmb/room-luxury-suite-marble.jpg",
        alt: "Luxury King Suite polished marble tile floor and backlit headboard",
        caption: "Luxury Suite — Bed & Marble Floor",
      },
      {
        src: "/images/gmb/room-celebration-decor.jpg",
        alt: "Special occasion floral bed decoration prepared for guests at Pagadala Grand Residency",
        caption: "Celebration Bed Setup",
      },
    ],
  },
];
