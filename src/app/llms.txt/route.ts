import { businessConfig } from "@/config/business";
import { hotelAmenities } from "@/data/amenities";
import { attractionsData } from "@/data/attractions";
import { blogPosts } from "@/data/blog";
import { galleryImages } from "@/data/gallery";
import { roomsData } from "@/data/rooms";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = businessConfig.domain;
  const verifiedAmenities = hotelAmenities
    .filter((item) => item.verified)
    .map((item) => item.label)
    .join(", ");

  const lines: string[] = [
    `# ${businessConfig.name}`,
    "",
    `> ${businessConfig.description}`,
    "",
    "## Verified Property Facts",
    `- Legal Name: ${businessConfig.legalName}`,
    `- Category: ${businessConfig.starClass}`,
    `- Address: ${businessConfig.address.full}`,
    `- Plus Code: ${businessConfig.plusCode}`,
    `- Coordinates: ${businessConfig.coordinates.lat}, ${businessConfig.coordinates.lng}`,
    `- Phone & WhatsApp: ${businessConfig.contact.phoneDisplay ?? "Pending confirmation"}`,
    `- Check-in / Check-out: ${businessConfig.checkInTime} / ${businessConfig.checkOutTime}`,
    `- Front Desk: ${businessConfig.contact.frontDeskHours}`,
    `- Verified Google Rating: ${businessConfig.googleProfile.rating} / 5 across ${businessConfig.googleProfile.reviewCount} reviews`,
    `- Verified Amenities: ${verifiedAmenities}`,
    `- Connected Dining & Events: Bommarillu Grand Family Restaurant (Pot Biryani, Indian, Chinese, Tandoori) and AC Banquet & Function Hall`,
    "",
    "## Primary Pages",
    `- [Home](${baseUrl}/): Overview of ${businessConfig.name}, stay enquiry bar, amenities, featured rooms, verified reviews, nearby attractions, and hotel FAQs.`,
    `- [Rooms & Suites](${baseUrl}/rooms): Detailed showcase and comparison of all four guestroom categories in Bapatla.`,
    `- [About Us](${baseUrl}/about): Property overview, verified location details on AG College Road, dining & banquet overview, and Bapatla attractions.`,
    `- [Photo Gallery](${baseUrl}/gallery): ${galleryImages.length} verified property photographs of rooms, lobby lounge, building exterior, banquet hall, and dining.`,
    `- [Bapatla Travel Journal](${baseUrl}/blog): ${blogPosts.length} local travel, beach, temple, food, stay, and event planning guides.`,
    `- [Contact & Directions](${baseUrl}/contact): Direct phone, WhatsApp enquiry, address, embedded Google Map, and arrival FAQs.`,
    `- [Full LLM Knowledge File](${baseUrl}/llms-full.txt): Comprehensive Markdown edition including room details, FAQs, and all 18 travel guide summaries.`,
    `- [XML Sitemap](${baseUrl}/sitemap.xml): Canonical indexable URL index.`,
    "",
    "## Room Categories",
    ...roomsData.map(
      (room) =>
        `- [${room.name}](${baseUrl}/rooms#${room.slug}): ${room.description}`
    ),
    "",
    "## Nearby Attractions in Bapatla",
    ...attractionsData.map(
      (spot) => `- **${spot.name}**: ${spot.description}`
    ),
    "",
    "## Featured Local Travel Guides",
    ...blogPosts.slice(0, 6).map(
      (post) =>
        `- [${post.title}](${baseUrl}/blog/${post.slug}): ${post.excerpt}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
