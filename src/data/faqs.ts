import type { BlogCategory, FaqItem } from "@/types";
import { businessConfig } from "@/config/business";

export const homeFaqs: FaqItem[] = [
  {
    id: "home-location",
    question: "Where is Pagadala Grand Residency located in Bapatla?",
    answer: `Pagadala Grand Residency is located at ${businessConfig.address.full}, offering convenient access to local institutions, town roads, Bhava Narayana Swamy Temple, and the coastal route toward Suryalanka Beach.`,
  },
  {
    id: "home-checkin-checkout",
    question: "What are the standard check-in and check-out timings?",
    answer: `Standard check-in time is ${businessConfig.checkInTime} and standard check-out time is ${businessConfig.checkOutTime}. Our front desk operates 24 hours a day to assist arriving guests.`,
  },
  {
    id: "home-room-categories",
    question: "What room types are available at Pagadala Grand Residency?",
    answer:
      "We offer four room categories tailored for business travellers, couples, and families: Executive Room, Deluxe King Room, Suite Room, and Luxury King Suite.",
  },
  {
    id: "home-amenities",
    question: "Does the hotel provide free Wi-Fi and on-site parking?",
    answer:
      "Yes. Guests have access to complimentary Wi-Fi, free on-site parking, air-conditioned rooms, room service, elevator access, and a 24-hour front desk.",
  },
  {
    id: "home-restaurant",
    question: "Is there a restaurant available on the property?",
    answer:
      "Yes. Bommarillu Grand Family Restaurant is connected directly at the property, serving Indian, Chinese, Tandoori, and signature Pot Biryani dishes along with convenient room service.",
  },
  {
    id: "home-enquiry",
    question: "How can I check room availability or make a stay enquiry?",
    answer: `You can use our Stay Enquiry bar to send your dates and guest count directly on WhatsApp, or call our front desk at ${businessConfig.contact.phoneDisplay} for immediate assistance.`,
  },
];

export const roomsFaqs: FaqItem[] = [
  {
    id: "rooms-difference",
    question:
      "What is the difference between an Executive Room and a Suite Room?",
    answer:
      "Our Executive and Deluxe King Rooms are designed for solo guests, couples, and business travellers seeking cozy comfort, whereas our Suite Room and Luxury King Suite provide additional floor space and a separate sofa seating lounge ideal for families and longer stays.",
  },
  {
    id: "rooms-included-amenities",
    question: "What amenities are included inside the guest rooms?",
    answer:
      "Rooms feature split air conditioning, complimentary Wi-Fi, flat-screen television, clean white cotton linens, attached modern bathrooms, and room service access.",
  },
  {
    id: "rooms-family-suitability",
    question: "Are the rooms suitable for families and elderly guests?",
    answer:
      "Yes. Our property includes elevator access across guest floors, spacious suite layouts with lounge seating, and peaceful interiors well suited for families and senior travellers.",
  },
  {
    id: "rooms-timings",
    question: "What are the check-in and check-out hours for room bookings?",
    answer: `Check-in begins at ${businessConfig.checkInTime} and check-out is at ${businessConfig.checkOutTime}. Guests arriving early or late can coordinate directly with our 24-hour front desk.`,
  },
  {
    id: "rooms-tariffs",
    question: "How do I get exact room tariffs for my travel dates?",
    answer: `Tariffs vary by room category and stay dates. Tap 'Enquire on WhatsApp' on your preferred room card or call ${businessConfig.contact.phoneDisplay} to receive confirmed availability and current room rates directly from the front desk.`,
  },
  {
    id: "rooms-group-stays",
    question: "Can we enquire about multiple rooms for a wedding or group stay?",
    answer:
      "Yes. You can share your total guest count and room mix via WhatsApp or telephone so our team can help coordinate Executive, Deluxe, and Suite rooms together.",
  },
];

export const aboutFaqs: FaqItem[] = [
  {
    id: "about-hotel-profile",
    question: "What type of hotel is Pagadala Grand Residency?",
    answer:
      "Pagadala Grand Residency is a 3-star hotel in Bapatla, Andhra Pradesh, rated 4.3 out of 5 across 818 Google reviews, known for neat spacious rooms, polite staff hospitality, and convenient town connectivity.",
  },
  {
    id: "about-banquet-hall",
    question: "Does the property have a banquet or function hall for events?",
    answer:
      "Yes. Pagadala Grand Residency features an air-conditioned banquet and function hall suitable for weddings, receptions, family celebrations, and group gatherings alongside guest accommodation.",
  },
  {
    id: "about-dining",
    question: "What dining options are available for guests staying at the hotel?",
    answer:
      "Guests can dine at the connected Bommarillu Grand Family Restaurant offering Indian, Chinese, Tandoori, and regional Andhra favourites, or request convenient room service.",
  },
  {
    id: "about-nearby",
    question: "Which popular attractions are easy to visit from the hotel?",
    answer:
      "Guests frequently stay with us while visiting Suryalanka Beach along the Bay of Bengal, Bhava Narayana Swamy Temple in Bapatla, Vodarevu Beach, and nearby academic institutions along AG College Road.",
  },
  {
    id: "about-front-desk",
    question: "Is front desk support available 24 hours a day?",
    answer:
      "Yes. Our 24-hour front desk assists guests with round-the-clock arrivals, local directions, parking guidance, and stay support.",
  },
];

export const galleryFaqs: FaqItem[] = [
  {
    id: "gallery-authenticity",
    question: "Are the photographs in the gallery real images of the property?",
    answer:
      "Yes. The Gallery page showcases real property photographs from Pagadala Grand Residency, including our guest rooms, suites, attached bathrooms, elevator lounge, building exterior, banquet hall, and dining dishes.",
  },
  {
    id: "gallery-spaces-shown",
    question: "Which areas of Pagadala Grand Residency can I filter in the gallery?",
    answer:
      "You can filter images by Rooms, Exterior, Interiors (elevator lobby lounge and attached bathroom), and Banquet & Dining spaces.",
  },
  {
    id: "gallery-banquet-enquiries",
    question: "Can I enquire about booking the banquet hall shown in the gallery?",
    answer: `Yes. Contact our front desk at ${businessConfig.contact.phoneDisplay} or via WhatsApp with your event date and expected guest count for function hall and room availability.`,
  },
  {
    id: "gallery-room-selection",
    question: "How can I book a specific room style I see in the gallery?",
    answer:
      "Visit our Rooms page to compare Executive Room, Suite Room, Deluxe King Room, and Luxury King Suite options, or send us a WhatsApp enquiry mentioning your preferred room style.",
  },
];

export const blogFaqs: FaqItem[] = [
  {
    id: "blog-top-attractions",
    question: "What are the must-visit places around Bapatla?",
    answer:
      "Popular places covered in our guides include Suryalanka Beach for peaceful sunrises, historic Bhava Narayana Swamy Temple in town, and Vodarevu Beach for scenic coastal afternoons.",
  },
  {
    id: "blog-best-season",
    question: "What is the best time of year to visit Bapatla?",
    answer:
      "October through February offers the mildest coastal weather for beach walks and temple sightseeing. During warmer months, planning beach outings at sunrise or late evening with air-conditioned hotel rest works best.",
  },
  {
    id: "blog-reaching-bapatla",
    question: "How is Bapatla connected by train and road?",
    answer:
      "Bapatla Railway Station sits on the busy Vijayawada–Chennai main line with frequent rail connections, and road travellers have convenient access to AG College Road with free on-site hotel parking.",
  },
  {
    id: "blog-local-food",
    question: "Where can visitors try Coastal Andhra food near the hotel?",
    answer:
      "Guests can enjoy aromatic pot biryanis, Andhra starters, Indian curries, Chinese, and Tandoori dishes directly at Bommarillu Grand Family Restaurant connected to Pagadala Grand Residency.",
  },
  {
    id: "blog-weekend-trip",
    question: "Is Bapatla good for a two-day family weekend trip?",
    answer: `Yes. With a ${businessConfig.checkInTime} check-in and ${businessConfig.checkOutTime} check-out, two days comfortably cover an evening temple visit, local dining, and an early morning sunrise walk at Suryalanka Beach.`,
  },
];

export const contactFaqs: FaqItem[] = [
  {
    id: "contact-phone-whatsapp",
    question: "What is the phone and WhatsApp number for Pagadala Grand Residency?",
    answer: `You can call or send a WhatsApp enquiry directly to ${businessConfig.contact.phoneDisplay} for room availability, family bookings, and banquet enquiries.`,
  },
  {
    id: "contact-exact-address",
    question: "What is the exact address and Google Maps location of the hotel?",
    answer: `Our address is ${businessConfig.address.full} (Google Maps Plus Code: ${businessConfig.plusCode}). You can open turn-by-turn directions directly from the embedded map or 'Open in Google Maps' link on this page.`,
  },
  {
    id: "contact-hours",
    question: "Can I contact or check in late at night?",
    answer:
      "Yes. Our front desk operates 24 hours a day. Calling ahead helps our team keep check-in smooth for late-night train or highway arrivals.",
  },
  {
    id: "contact-parking",
    question: "Is parking available if we arrive with family cars?",
    answer:
      "Yes. Free on-site private parking is available at the property for hotel and dining guests.",
  },
  {
    id: "contact-id-required",
    question: "What documents should guests bring at check-in?",
    answer:
      "All adult guests are requested to carry valid original government-issued photo identification at the time of registration.",
  },
];

const blogCategoryFaqsMap: Record<BlogCategory, FaqItem[]> = {
  "Travel Guides": [
    {
      id: "blog-cat-beach-timing",
      question: "What is the best time of day to visit beaches near Bapatla?",
      answer:
        "Early morning around sunrise and late afternoon after 4:30 PM offer the coolest sea breeze, soft natural lighting, and most comfortable shoreline conditions.",
    },
    {
      id: "blog-cat-beach-stay",
      question: "Where should families stay when visiting Suryalanka Beach?",
      answer: `Pagadala Grand Residency on AG College Road provides air-conditioned Executive Rooms and Suites, free parking, and convenient road connectivity toward Suryalanka Beach.`,
    },
    {
      id: "blog-cat-beach-pack",
      question: "What essentials should we carry for a coastal outing in Bapatla?",
      answer:
        "Pack breathable cotton clothing, sunscreen, sunglasses, drinking water, a spare towel, and easy-to-clean footwear for walking along wet sand.",
    },
  ],
  "Local Attractions": [
    {
      id: "blog-cat-temple-etiquette",
      question: "Is there a recommended dress code for Bhava Narayana Swamy Temple?",
      answer:
        "Modest traditional attire or clean, respectful smart-casual clothing and slip-on footwear are recommended when visiting temples in Bapatla.",
    },
    {
      id: "blog-cat-temple-timing",
      question: "When is the best window for temple visits in Bapatla?",
      answer:
        "Morning and early evening hours offer cooler courtyard stone and a peaceful darshan experience, especially for families travelling with elders.",
    },
    {
      id: "blog-cat-temple-stay",
      question: "Does Pagadala Grand Residency suit family temple trips?",
      answer:
        "Yes. Elevator access, spacious Suite Rooms, connected family dining, and 24-hour front desk support make multi-generational temple visits comfortable.",
    },
  ],
  "Stay Experience": [
    {
      id: "blog-cat-stay-rooms",
      question: "Which room should families choose at Pagadala Grand Residency?",
      answer:
        "Families and longer-stay guests often prefer our Suite Room or Luxury King Suite for their separate seating lounge, while solo and business travellers enjoy our Executive and Deluxe King Rooms.",
    },
    {
      id: "blog-cat-stay-checkin",
      question: "What are the check-in and check-out timings?",
      answer: `Standard check-in is ${businessConfig.checkInTime} and standard check-out is ${businessConfig.checkOutTime}, supported by a 24-hour front desk.`,
    },
    {
      id: "blog-cat-stay-book",
      question: "How do I enquire directly for room availability?",
      answer: `Message us on WhatsApp or call ${businessConfig.contact.phoneDisplay} with your check-in date, check-out date, and guest count for direct front desk assistance.`,
    },
  ],
  "Food & Dining": [
    {
      id: "blog-cat-food-restaurant",
      question: "Is Bommarillu Grand Family Restaurant connected to the hotel?",
      answer:
        "Yes. Bommarillu Grand Family Restaurant is connected directly at the property, serving Indian, Chinese, Tandoori, and popular Pot Biryani dishes.",
    },
    {
      id: "blog-cat-food-roomservice",
      question: "Can guests order meals directly to their rooms?",
      answer:
        "Yes. Room service is available so guests can dine comfortably inside their air-conditioned rooms.",
    },
    {
      id: "blog-cat-food-family",
      question: "Are mild dishes available for children and elderly guests?",
      answer:
        "Yes. Multi-cuisine dining options make it easy to order both classic Andhra flavours and milder family-friendly dishes together.",
    },
  ],
  "Events & Culture": [
    {
      id: "blog-cat-events-hall",
      question: "Can we book guest rooms alongside the AC Banquet Hall?",
      answer: `Yes. Combining the air-conditioned function hall with Executive and Suite rooms in the same building simplifies weddings and family celebrations. Call ${businessConfig.contact.phoneDisplay} to enquire.`,
    },
    {
      id: "blog-cat-events-parking",
      question: "Is parking available for wedding and group guests?",
      answer:
        "Yes. Ample free on-site parking is available for guests arriving by private car.",
    },
    {
      id: "blog-cat-events-arrival",
      question: "How easy is arrival from Bapatla Railway Station or highways?",
      answer:
        "Pagadala Grand Residency on AG College Road is easily reachable by local auto/cab from Bapatla Railway Station and via straightforward road approaches for car travellers.",
    },
  ],
};

export function getBlogCategoryFaqs(category: BlogCategory): FaqItem[] {
  return blogCategoryFaqsMap[category] ?? blogFaqs;
}
