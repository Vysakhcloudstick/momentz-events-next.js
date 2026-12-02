import { GOOGLE_RATING_VALUE, GOOGLE_REVIEWS_URL, GOOGLE_REVIEW_COUNT } from "./googleReviews";

export const SITE_URL = "https://momentzevents.com.au";
export const ORG_ID = `${SITE_URL}/#organization`;
export const BUSINESS_NAME = "Momentz Events";
export const BUSINESS_PHONE_DISPLAY = "+61 411 392 930";
export const BUSINESS_PHONE_TEL = "+61411392930";
export const FACEBOOK_URL = "https://www.facebook.com/share/1Dmn63iKRE/";
export const WHATSAPP_URL = "https://wa.me/61411392930";
export const INSTAGRAM_URL = "https://www.instagram.com/momentz_eventz/";
export const SERVICE_AREAS = ["Brisbane", "Gold Coast", "Sunshine Coast", "Toowoomba"];
export const BUSINESS_STREET_ADDRESS = "41 Venner Road, Annerley";
export const BUSINESS_POSTAL_CODE = "4103";
// One canonical string for the footer, contact page and copy, matching the JSON-LD address parts.
export const BUSINESS_ADDRESS_FULL = "41 Venner Road, Annerley QLD 4103";
export const BUSINESS_HOURS_TEXT = "Mon–Fri 9am–6pm, Sat–Sun 10am–4pm";

// Real Momentz Events wedding styling photos, shown as a slider across all 4
// wedding-decoration location pages (same photos everywhere — not location-specific).
export const WEDDING_HERO_SLIDES = [
  {
    src: "/images/services/wedding/wedding-ceremony-floral-arch-momentz-events.png",
    alt: "Outdoor wedding ceremony arch with white lattice panel and blush floral styling by Momentz Events",
  },
  {
    src: "/images/services/wedding/wedding-reception-loveseat-floral-backdrop-momentz-events.png",
    alt: "Wedding reception loveseat framed by a peach and cream floral arch, styled by Momentz Events",
  },
  {
    src: "/images/services/wedding/wedding-stage-pink-floral-backdrop-momentz-events.png",
    alt: "Pink floral wedding reception stage with a monogrammed backdrop, styled by Momentz Events",
  },
  {
    src: "/images/services/wedding/wedding-stage-gold-red-backdrop-momentz-events.png",
    alt: "Gold and red floral wedding reception stage with an ornate backdrop, styled by Momentz Events",
  },
];

// Real Momentz Events birthday styling photos, shown as a slider across all 4
// birthday-decoration location pages (same photos everywhere — not location-specific).
export const BIRTHDAY_HERO_SLIDES = [
  {
    src: "/images/services/birthday/birthday-10th-disco-backdrop-momentz-events.png",
    alt: "10th birthday backdrop with black and gold disco balloon styling, by Momentz Events",
  },
  {
    src: "/images/services/birthday/birthday-21st-pink-balloon-backdrop-momentz-events.png",
    alt: "21st birthday backdrop with a pink and rose gold balloon garland, styled by Momentz Events",
  },
  {
    src: "/images/services/birthday/birthday-pastel-floral-balloon-arch-momentz-events.png",
    alt: "Birthday backdrop with a pastel pink, yellow and sage balloon arch, styled by Momentz Events",
  },
  {
    src: "/images/services/birthday/birthday-purple-silver-balloon-backdrop-momentz-events.png",
    alt: "Birthday backdrop with a purple and silver balloon garland, styled by Momentz Events",
  },
  {
    src: "/images/services/birthday/birthday-outdoor-garden-fairy-light-momentz-events.png",
    alt: "Outdoor birthday styling with marquee numbers, lanterns and fairy lights, by Momentz Events",
  },
];

// Real Momentz Events Holy Communion / Christening styling photos, shown as a slider
// on the Holy Communion service page and the regional QLD hub.
export const HOLY_COMMUNION_HERO_SLIDES = [
  {
    src: "/images/services/holy-communion/holy-communion-golden-floral-arch-momentz-events.png",
    alt: "Holy Communion backdrop with a gold and cream floral arch and a cross, styled by Momentz Events",
  },
  {
    src: "/images/services/holy-communion/holy-communion-lavender-floral-backdrop-momentz-events.png",
    alt: "Christening backdrop with lavender floral clusters and candle stands, styled by Momentz Events",
  },
];

// Real Momentz Events anniversary styling photo (single real photo — no slider needed).
export const ANNIVERSARY_HERO_IMAGE = "/images/services/anniversary/anniversary-pink-floral-milestone-arch-momentz-events.png";
export const ANNIVERSARY_HERO_ALT =
  "25th anniversary backdrop with a pink and gold floral ring arch and a lit milestone number, styled by Momentz Events";

// Real Momentz Events stage/backdrop styling photos, used on the Graduation service
// page. No dedicated graduation photo exists yet (checked the gallery and hire catalog —
// neither has a graduation-named item), so these are real, general stage-styling photos
// captioned honestly (not described as an actual graduation event) rather than a
// placeholder SVG. Swap for real graduation-specific photos as soon as they exist.
export const GRADUATION_HERO_SLIDES = [
  {
    src: "/images/services/graduation/graduation-blue-white-floral-stage-momentz-events.png",
    alt: "Elegant blue and white draped stage backdrop with floral accents, styled by Momentz Events",
  },
  {
    src: "/images/services/graduation/graduation-green-gold-lounge-stage-momentz-events.png",
    alt: "Elegant mint green draped stage with a gold loveseat and floral pillars, styled by Momentz Events",
  },
  {
    src: "/images/services/graduation/graduation-red-gold-floral-arch-momentz-events.png",
    alt: "Elegant gold-framed floral arch backdrop in red, cream and gold tones, styled by Momentz Events",
  },
];

export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(crumbs: BreadcrumbCrumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqItem[] | undefined) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function buildAggregateRating() {
  return {
    "@type": "AggregateRating",
    ratingValue: GOOGLE_RATING_VALUE,
    reviewCount: GOOGLE_REVIEW_COUNT,
    bestRating: 5,
    worstRating: 1,
  };
}

export interface ServicePageJsonLdOptions {
  path: string;
  name: string;
  description: string;
  areaServed: string[];
  image?: string;
  breadcrumbs: BreadcrumbCrumb[];
  faqs?: FaqItem[];
}

export function buildServicePageJsonLd(opts: ServicePageJsonLdOptions) {
  const graph: any[] = [
    {
      "@type": "Service",
      "@id": `${absoluteUrl(opts.path)}#service`,
      serviceType: opts.name,
      name: opts.name,
      description: opts.description,
      provider: { "@id": ORG_ID },
      areaServed: opts.areaServed.map((a) => ({
        "@type": "City",
        name: a,
        containedInPlace: { "@type": "State", name: "Queensland" },
      })),
      url: absoluteUrl(opts.path),
      aggregateRating: buildAggregateRating(),
      ...(opts.image ? { image: absoluteUrl(opts.image) } : {}),
    },
    buildBreadcrumbJsonLd(opts.breadcrumbs),
  ];

  const faqLd = buildFaqJsonLd(opts.faqs);
  if (faqLd) graph.push(faqLd);

  return { "@context": "https://schema.org", "@graph": graph };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    name: BUSINESS_NAME,
    url: SITE_URL,
    telephone: BUSINESS_PHONE_TEL,
    image: absoluteUrl("/logo.png"),
    logo: absoluteUrl("/logo.png"),
    // Approximate Annerley QLD suburb centre; replace with exact pin from the Google listing.
    geo: { "@type": "GeoCoordinates", latitude: -27.5088, longitude: 153.0338 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "10:00",
        closes: "16:00",
      },
    ],
    areaServed: SERVICE_AREAS.map((a) => ({
      "@type": "City",
      name: a,
      containedInPlace: { "@type": "State", name: "Queensland" },
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_STREET_ADDRESS,
      addressLocality: "Brisbane",
      addressRegion: "QLD",
      postalCode: BUSINESS_POSTAL_CODE,
      addressCountry: "AU",
    },
    sameAs: [FACEBOOK_URL, INSTAGRAM_URL, GOOGLE_REVIEWS_URL],
    aggregateRating: buildAggregateRating(),
  };
}
