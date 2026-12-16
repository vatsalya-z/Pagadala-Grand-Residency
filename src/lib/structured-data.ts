import type { BlogPost, FaqItem, GalleryImage } from "@/types";
import { businessConfig } from "@/config/business";
import { hotelAmenities } from "@/data/amenities";
import { roomsData } from "@/data/rooms";

function buildHotelCoreNode() {
  const sameAs = [
    businessConfig.social.facebook,
    businessConfig.social.instagram,
    businessConfig.social.youtube,
    businessConfig.googleProfile.url,
  ].filter((url): url is string => Boolean(url));

  const hotelNode: Record<string, unknown> = {
    "@type": ["Hotel", "LocalBusiness"],
    "@id": `${businessConfig.domain}/#hotel`,
    name: businessConfig.name,
    legalName: businessConfig.legalName,
    url: `${businessConfig.domain}/`,
    description: businessConfig.description,
    checkinTime: "12:00",
    checkoutTime: "11:00",
    currenciesAccepted: "INR",
    availableLanguage: ["English", "Telugu", "Hindi"],
    areaServed: {
      "@type": "City",
      name: "Bapatla",
      containedInPlace: {
        "@type": "State",
        name: "Andhra Pradesh",
      },
    },
    starRating: {
      "@type": "Rating",
      ratingValue: "3",
      bestRating: "5",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessConfig.coordinates.lat,
      longitude: businessConfig.coordinates.lng,
    },
    image: [
      `${businessConfig.domain}/images/hero-luxury-room-bapatla.jpg`,
      `${businessConfig.domain}/images/pagadala-grand-entrance-bapatla.jpg`,
      `${businessConfig.domain}/images/pagadala-grand-exterior-residency.jpg`,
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
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    amenityFeature: hotelAmenities
      .filter((item) => item.verified)
      .map((item) => ({
        "@type": "LocationFeatureSpecification",
        name: item.label,
        value: true,
      })),
    department: [
      {
        "@type": "Restaurant",
        "@id": `${businessConfig.domain}/#restaurant`,
        name: "Bommarillu Grand Family Restaurant",
        servesCuisine: ["Andhra", "Indian", "Chinese", "Tandoori"],
        address: {
          "@type": "PostalAddress",
          streetAddress: businessConfig.address.street,
          addressLocality: businessConfig.address.city,
          addressRegion: businessConfig.address.state,
          postalCode: businessConfig.address.postalCode,
          addressCountry: "IN",
        },
      },
      {
        "@type": "EventVenue",
        "@id": `${businessConfig.domain}/#banquet`,
        name: "Pagadala Grand AC Banquet & Function Hall",
        address: {
          "@type": "PostalAddress",
          streetAddress: businessConfig.address.street,
          addressLocality: businessConfig.address.city,
          addressRegion: businessConfig.address.state,
          postalCode: businessConfig.address.postalCode,
          addressCountry: "IN",
        },
      },
    ],
  };

  if (businessConfig.contact.phone) {
    hotelNode.telephone = businessConfig.contact.phone;
    hotelNode.contactPoint = {
      "@type": "ContactPoint",
      telephone: businessConfig.contact.phone,
      contactType: "reservations",
      areaServed: "IN",
      availableLanguage: ["English", "Telugu", "Hindi"],
    };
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

  return hotelNode;
}

function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${businessConfig.domain}/#website`,
    url: `${businessConfig.domain}/`,
    name: businessConfig.name,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${businessConfig.domain}/#hotel`,
    },
  };
}

/**
 * Generates clean Schema.org JSON-LD for the Homepage using verified GMB properties.
 */
export function getHomepageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildHotelCoreNode(),
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": `${businessConfig.domain}/#webpage`,
        url: `${businessConfig.domain}/`,
        name: "Pagadala Grand Residency | Hotel in Bapatla, Andhra Pradesh",
        description:
          "Discover Pagadala Grand Residency in Bapatla, Andhra Pradesh. Explore comfortable accommodation, hotel facilities and convenient access to nearby attractions.",
        inLanguage: "en-IN",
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
 * Generates Schema.org JSON-LD for the /about page.
 */
export function getAboutPageJsonLd() {
  const aboutUrl = `${businessConfig.domain}/about`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildHotelCoreNode(),
      buildWebSiteNode(),
      {
        "@type": "AboutPage",
        "@id": `${aboutUrl}#webpage`,
        url: aboutUrl,
        name: "About Us | Pagadala Grand Residency, Bapatla",
        description:
          "Learn about Pagadala Grand Residency, a 3-star hotel on AG College Road in Bapatla, Andhra Pradesh offering clean AC rooms, connected family dining, and banquet facilities.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${businessConfig.domain}/#website`,
        },
        about: {
          "@id": `${businessConfig.domain}/#hotel`,
        },
        breadcrumb: {
          "@id": `${aboutUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${aboutUrl}#breadcrumb`,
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
            name: "About",
            item: aboutUrl,
          },
        ],
      },
    ],
  };
}

/**
 * Generates Schema.org JSON-LD for the /rooms page with HotelRoom nodes and BreadcrumbList.
 */
export function getRoomsPageJsonLd() {
  const roomsUrl = `${businessConfig.domain}/rooms`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...buildHotelCoreNode(),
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
      buildWebSiteNode(),
      {
        "@type": "CollectionPage",
        "@id": `${roomsUrl}#webpage`,
        url: roomsUrl,
        name: "Rooms at Pagadala Grand Residency | Accommodation in Bapatla",
        description:
          "Explore Executive Rooms, Suites, Deluxe King Rooms and Luxury King Suites at Pagadala Grand Residency in Bapatla, Andhra Pradesh.",
        inLanguage: "en-IN",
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
 * Generates Schema.org JSON-LD for the /gallery page with ImageGallery & ImageObject entries.
 */
export function getGalleryPageJsonLd(images: GalleryImage[]) {
  const galleryUrl = `${businessConfig.domain}/gallery`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildHotelCoreNode(),
      buildWebSiteNode(),
      {
        "@type": "ImageGallery",
        "@id": `${galleryUrl}#gallery`,
        url: galleryUrl,
        name: "Photo Gallery | Pagadala Grand Residency, Bapatla",
        description:
          "Real property photographs of Executive Rooms, Suites, Deluxe King Rooms, Luxury King Suites, elevator lounge, building exterior, banquet hall, and Bommarillu dining.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${businessConfig.domain}/#website`,
        },
        about: {
          "@id": `${businessConfig.domain}/#hotel`,
        },
        breadcrumb: {
          "@id": `${galleryUrl}#breadcrumb`,
        },
        associatedMedia: images.map((img) => ({
          "@type": "ImageObject",
          contentUrl: `${businessConfig.domain}${img.src}`,
          name: img.caption,
          caption: img.alt,
          width: img.width,
          height: img.height,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${galleryUrl}#breadcrumb`,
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
            name: "Gallery",
            item: galleryUrl,
          },
        ],
      },
    ],
  };
}

/**
 * Generates Schema.org JSON-LD for the /contact page with ContactPage, Hotel, and BreadcrumbList.
 */
export function getContactPageJsonLd() {
  const contactUrl = `${businessConfig.domain}/contact`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildHotelCoreNode(),
      buildWebSiteNode(),
      {
        "@type": "ContactPage",
        "@id": `${contactUrl}#webpage`,
        url: contactUrl,
        name: "Contact & Location | Pagadala Grand Residency, Bapatla",
        description:
          "Contact Pagadala Grand Residency on AG College Road, Bapatla for direct room availability, family bookings, and directions.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${businessConfig.domain}/#website`,
        },
        mainEntity: {
          "@id": `${businessConfig.domain}/#hotel`,
        },
        breadcrumb: {
          "@id": `${contactUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${contactUrl}#breadcrumb`,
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
            name: "Contact",
            item: contactUrl,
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
      buildHotelCoreNode(),
      buildWebSiteNode(),
      {
        "@type": "Blog",
        "@id": `${blogUrl}#blog`,
        url: blogUrl,
        name: "Bapatla Travel Journal & Hospitality Notes | Pagadala Grand Residency",
        description:
          "Local travel guides, coastal itineraries, dining notes, and stay planning tips for guests visiting Bapatla, Andhra Pradesh.",
        inLanguage: "en-IN",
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
      buildWebSiteNode(),
      {
        "@type": "CollectionPage",
        "@id": `${blogUrl}#webpage`,
        url: blogUrl,
        name: "Travel Journal & Bapatla Guides | Pagadala Grand Residency",
        inLanguage: "en-IN",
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
        dateModified: post.publishedAt,
        inLanguage: "en-IN",
        articleSection: post.category,
        keywords: post.tags.join(", "),
        author: {
          "@type": "Organization",
          "@id": `${businessConfig.domain}/#hotel`,
          name: businessConfig.name,
          url: `${businessConfig.domain}/`,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${businessConfig.domain}/#hotel`,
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

/**
 * Generates Schema.org JSON-LD for static legal and informational pages.
 */
export function getLegalPageJsonLd({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}) {
  const pageUrl = `${businessConfig.domain}${path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildHotelCoreNode(),
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${businessConfig.domain}/#website`,
        },
        about: {
          "@id": `${businessConfig.domain}/#hotel`,
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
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
            name,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
