import type { BlogPost, FaqItem } from "@/types";
import { businessConfig } from "@/config/business";
import { hotelAmenities } from "@/data/amenities";
import { roomsData } from "@/data/rooms";

/**
 * Generates clean Schema.org JSON-LD for Pagadala Grand Residency using verified GMB properties.
 */
export function getHomepageJsonLd() {
  const sameAs = [
    businessConfig.social.facebook,
    businessConfig.social.instagram,
    businessConfig.social.youtube,
  ].filter((url): url is string => Boolean(url));

  const hotelNode: Record<string, unknown> = {
    "@type": "Hotel",
    "@id": `${businessConfig.domain}/#hotel`,
    name: businessConfig.name,
    url: `${businessConfig.domain}/`,
    description: businessConfig.description,
    checkinTime: "12:00",
    checkoutTime: "11:00",
    starRating: {
      "@type": "Rating",
      ratingValue: "3",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessConfig.coordinates.lat,
      longitude: businessConfig.coordinates.lng,
    },
    image: [
      `${businessConfig.domain}/images/gmb/room-luxury-suite-sofa.jpg`,
      `${businessConfig.domain}/images/gmb/exterior-entrance-signage.jpg`,
      `${businessConfig.domain}/images/gmb/room-executive-king-white.jpg`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: businessConfig.address.street,
      addressLocality: businessConfig.address.city,
      addressRegion: businessConfig.address.state,
      postalCode: businessConfig.address.postalCode,
      addressCountry: "IN",
    },
    hasMap: businessConfig.googleProfile.url,
    amenityFeature: hotelAmenities
      .filter((item) => item.verified)
      .map((item) => ({
        "@type": "LocationFeatureSpecification",
        name: item.label,
        value: true,
      })),
  };

  if (businessConfig.contact.phone) {
    hotelNode.telephone = businessConfig.contact.phone;
  }
  if (businessConfig.contact.email) {
    hotelNode.email = businessConfig.contact.email;
  }
  if (sameAs.length > 0) {
    hotelNode.sameAs = sameAs;
  }
  if (
    businessConfig.googleProfile.verified &&
    businessConfig.googleProfile.rating !== null &&
    businessConfig.googleProfile.reviewCount !== null
  ) {
    hotelNode.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: businessConfig.googleProfile.rating,
      reviewCount: businessConfig.googleProfile.reviewCount,
      bestRating: 5,
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      hotelNode,
      {
        "@type": "WebSite",
        "@id": `${businessConfig.domain}/#website`,
        url: `${businessConfig.domain}/`,
        name: businessConfig.name,
        publisher: {
          "@id": `${businessConfig.domain}/#hotel`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${businessConfig.domain}/#webpage`,
        url: `${businessConfig.domain}/`,
        name: "Pagadala Grand Residency | Hotel in Bapatla, Andhra Pradesh",
        description:
          "Discover Pagadala Grand Residency in Bapatla, Andhra Pradesh. Explore comfortable accommodation, hotel facilities and convenient access to nearby attractions.",
        isPartOf: {
          "@id": `${businessConfig.domain}/#website`,
        },
        about: {
          "@id": `${businessConfig.domain}/#hotel`,
        },
        breadcrumb: {
          "@id": `${businessConfig.domain}/#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${businessConfig.domain}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${businessConfig.domain}/`,
          },
        ],
      },
    ],
  };
}

/**
 * Generates Schema.org JSON-LD for the Rooms page with HotelRoom nodes and BreadcrumbList.
 */
export function getRoomsPageJsonLd() {
  const roomsUrl = `${businessConfig.domain}/rooms`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Hotel",
        "@id": `${businessConfig.domain}/#hotel`,
        name: businessConfig.name,
        url: `${businessConfig.domain}/`,
        telephone: businessConfig.contact.phone ?? undefined,
        checkinTime: "12:00",
        checkoutTime: "11:00",
        address: {
          "@type": "PostalAddress",
          streetAddress: businessConfig.address.street,
          addressLocality: businessConfig.address.city,
          addressRegion: businessConfig.address.state,
          postalCode: businessConfig.address.postalCode,
          addressCountry: "IN",
        },
        containsPlace: roomsData.map((room) => ({
          "@type": "HotelRoom",
          "@id": `${roomsUrl}#${room.slug}`,
          name: room.name,
          description: room.description,
          url: `${roomsUrl}#${room.slug}`,
          image: `${businessConfig.domain}${room.image}`,
          amenityFeature: room.highlights.map((feature) => ({
            "@type": "LocationFeatureSpecification",
            name: feature,
            value: true,
          })),
        })),
      },
      {
        "@type": "CollectionPage",
        "@id": `${roomsUrl}#webpage`,
        url: roomsUrl,
        name: "Rooms at Pagadala Grand Residency | Accommodation in Bapatla",
        description:
          "Explore Executive Rooms, Suites, Deluxe King Rooms and Luxury King Suites at Pagadala Grand Residency in Bapatla, Andhra Pradesh.",
        isPartOf: {
          "@id": `${businessConfig.domain}/#website`,
        },
        about: {
          "@id": `${businessConfig.domain}/#hotel`,
        },
        breadcrumb: {
          "@id": `${roomsUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${roomsUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${businessConfig.domain}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Rooms",
            item: roomsUrl,
          },
        ],
      },
    ],
  };
}

/**
 * Generates Schema.org JSON-LD for the /blog listing page.
 */
export function getBlogListJsonLd(posts: BlogPost[]) {
  const blogUrl = `${businessConfig.domain}/blog`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${blogUrl}#blog`,
        url: blogUrl,
        name: "Bapatla Travel Journal & Hospitality Notes | Pagadala Grand Residency",
        description:
          "Local travel guides, coastal itineraries, dining notes, and stay planning tips for guests visiting Bapatla, Andhra Pradesh.",
        publisher: {
          "@id": `${businessConfig.domain}/#hotel`,
        },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: `${blogUrl}/${post.slug}`,
          datePublished: post.publishedAt,
          image: `${businessConfig.domain}${post.image}`,
          description: post.excerpt,
        })),
      },
      {
        "@type": "CollectionPage",
        "@id": `${blogUrl}#webpage`,
        url: blogUrl,
        name: "Travel Journal & Bapatla Guides | Pagadala Grand Residency",
        isPartOf: {
          "@id": `${businessConfig.domain}/#website`,
        },
        breadcrumb: {
          "@id": `${blogUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${blogUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${businessConfig.domain}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: blogUrl,
          },
        ],
      },
    ],
  };
}

/**
 * Generates Schema.org JSON-LD for an individual blog post page.
 */
export function getBlogPostJsonLd(post: BlogPost) {
  const blogUrl = `${businessConfig.domain}/blog`;
  const postUrl = `${blogUrl}/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": postUrl,
        },
        headline: post.title,
        description: post.seoDescription,
        image: `${businessConfig.domain}${post.image}`,
        datePublished: post.publishedAt,
        articleSection: post.category,
        keywords: post.tags.join(", "),
        author: {
          "@type": "Organization",
          name: businessConfig.name,
          url: `${businessConfig.domain}/`,
        },
        publisher: {
          "@type": "Organization",
          name: businessConfig.name,
          url: `${businessConfig.domain}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${postUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${businessConfig.domain}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: blogUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
    ],
  };
}

/**
 * Generates Schema.org FAQPage JSON-LD matching visible FAQ questions and answers.
 */
export function getFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
