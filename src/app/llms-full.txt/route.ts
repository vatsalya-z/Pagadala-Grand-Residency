import { businessConfig } from "@/config/business";
import { hotelAmenities } from "@/data/amenities";
import { attractionsData } from "@/data/attractions";
import { blogPosts } from "@/data/blog";
import {
  aboutFaqs,
  blogFaqs,
  contactFaqs,
  galleryFaqs,
  homeFaqs,
  roomsFaqs,
} from "@/data/faqs";
import { roomsData } from "@/data/rooms";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = businessConfig.domain;

  const seenQuestions = new Set<string>();
  const allUniqueFaqs = [
    ...homeFaqs,
    ...roomsFaqs,
    ...aboutFaqs,
    ...galleryFaqs,
    ...blogFaqs,
    ...contactFaqs,
  ].filter((faq) => {
    const normalized = faq.question.trim().toLowerCase();
    if (seenQuestions.has(normalized)) return false;
    seenQuestions.add(normalized);
    return true;
  });

  const sections: string[] = [
    `# ${businessConfig.name} — Complete Hospitality & Local Travel Reference`,
    "",
    `> ${businessConfig.description}`,
    "",
    "## 1. Entity & Contact Summary",
    `- Website: ${baseUrl}/`,
    `- Class: ${businessConfig.starClass}`,
    `- Street Address: ${businessConfig.address.full}`,
    `- Plus Code: ${businessConfig.plusCode}`,
    `- Geo Coordinates: ${businessConfig.coordinates.lat}, ${businessConfig.coordinates.lng}`,
    `- Direct Phone / WhatsApp: ${businessConfig.contact.phoneDisplay ?? "Pending"}`,
    `- Standard Check-in Time: ${businessConfig.checkInTime}`,
    `- Standard Check-out Time: ${businessConfig.checkOutTime}`,
    `- Front Desk Hours: ${businessConfig.contact.frontDeskHours}`,
    `- Google Rating (Verified): ${businessConfig.googleProfile.rating} / 5 (${businessConfig.googleProfile.reviewCount} reviews)`,
    `- Google Maps Profile: ${businessConfig.googleProfile.url}`,
    "",
    "## 2. Verified Facilities & Dining",
    ...hotelAmenities
      .filter((item) => item.verified)
      .map((item) => `- ${item.label}`),
    "- Connected On-Site Dining: Bommarillu Grand Family Restaurant (Pot Biryani, Indian, Chinese, Tandoori, Veg & Non-Veg options)",
    "- Event Space: Air-Conditioned Banquet & Function Hall for weddings, receptions, and family gatherings",
    "- Accessibility: Elevator access across floors",
    "",
    "## 3. Accommodation Categories",
    ...roomsData.flatMap((room) => [
      `### ${room.name}`,
      `- URL: ${baseUrl}/rooms#${room.slug}`,
      `- Summary: ${room.description}`,
      `- Key Features: ${room.highlights.join(", ")}`,
      "",
    ]),
    "## 4. Nearby Bapatla Attractions",
    ...attractionsData.flatMap((spot) => [
      `### ${spot.name}`,
      `- Overview: ${spot.description}`,
      `- Directions: ${spot.directionsUrl}`,
      "",
    ]),
    "## 5. Frequently Asked Questions",
    ...allUniqueFaqs.flatMap((faq) => [
      `**Q: ${faq.question}**`,
      `A: ${faq.answer}`,
      "",
    ]),
    `## 6. Bapatla Travel Journal Guides (${blogPosts.length} Articles)`,
    ...blogPosts.flatMap((post) => [
      `### ${post.title}`,
      `- URL: ${baseUrl}/blog/${post.slug}`,
      `- Category: ${post.category} | Published: ${post.publishedAt} | Reading Time: ${post.readingTime}`,
      `- Summary: ${post.excerpt}`,
      `- Key Takeaways: ${post.keyTakeaways.join(" | ")}`,
      "",
    ]),
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
