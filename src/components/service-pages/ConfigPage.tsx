import type { Metadata } from "next";
import ServicePageTemplate, { type ContentSection, type RelatedPage } from "./ServicePageTemplate";
import type { HeroSlide } from "./HeroImageSlider";
import { buildServicePageJsonLd, type FaqItem } from "@/lib/servicePageSeo";
import { displayName } from "@/lib/productFaq";
import { strapiUrl } from "@/lib/utils";

export interface ConfigItem {
  slug: string;
  /** One-line description shown on the card. */
  description: string;
}

export interface ServicePageConfig {
  path: string;
  title: string;
  description: string;
  breadcrumbName: string;
  jsonName: string;
  eyebrow: string;
  headlineMain: string;
  headlineAccent: string;
  directAnswer: string;
  /** Real event photos, when we have them. Otherwise the first product photo is used. */
  heroSlides?: HeroSlide[];
  heroAlt?: string;
  trustPoints?: string[];
  includedIntro: string;
  items: ConfigItem[];
  contentTitleMain: string;
  contentTitleAccent: string;
  sections: ContentSection[];
  faqs: FaqItem[];
  finalCtaHeadline: string;
  finalCtaText: string;
  related: RelatedPage[];
}

const DEFAULT_TRUST = [
  "Locally owned Brisbane event hire business",
  "Delivery & setup across Brisbane, Gold Coast, Sunshine Coast & Toowoomba",
  "Hire a single piece or a full setup",
  "Simple online enquiry — we reply within 24 hours",
];

const DEFAULT_WHY = [
  { title: "Real Hire Inventory", description: "Every piece shown is in our Brisbane inventory, with its own photos and hire price." },
  { title: "Flexible Packages", description: "Hire individual pieces or a full styling set — you choose what fits your venue and budget." },
  { title: "Delivery & Setup Available", description: "We can deliver, set up and pack down so you can focus on your event." },
  { title: "Easy Online Enquiry", description: "Tell us your date and vision and we'll reply within 24 hours with a quote." },
];

export function buildServiceMetadata(cfg: ServicePageConfig, image?: string): Metadata {
  return {
    title: cfg.title,
    description: cfg.description,
    alternates: { canonical: cfg.path },
    openGraph: {
      title: cfg.title,
      description: cfg.description,
      url: cfg.path,
      siteName: "Momentz Events",
      locale: "en_AU",
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image", title: cfg.title, description: cfg.description, ...(image ? { images: [image] } : {}) },
  };
}

async function getProducts(slugs: string[]) {
  const qs = slugs.map((s, i) => `filters[slug][$in][${i}]=${encodeURIComponent(s)}`).join("&");
  try {
    const res = await fetch(
      `https://strapi.momentzevents.com.au/api/product-details?${qs}&populate[image]=true&fields[0]=title&fields[1]=slug&pagination[limit]=100`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.data || []) as any[];
  } catch {
    return [];
  }
}

export default async function ConfigPage({ cfg }: { cfg: ServicePageConfig }) {
  const products = await getProducts(cfg.items.map((i) => i.slug));
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  // Only list pieces that exist in the catalogue, so we never link to a missing product.
  const items = cfg.items
    .filter((i) => bySlug.has(i.slug))
    .map((i) => {
      const p = bySlug.get(i.slug);
      return {
        name: displayName(p.title),
        description: i.description,
        href: `/hire/${i.slug}`,
        image: strapiUrl(p?.image?.url),
      };
    });

  const heroSrc = cfg.heroSlides?.[0]?.src || items[0]?.image || "/logo.png";
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: cfg.breadcrumbName, path: cfg.path },
  ];
  const jsonLd = buildServicePageJsonLd({
    path: cfg.path,
    name: cfg.jsonName,
    description: cfg.description,
    areaServed: ["Brisbane"],
    image: heroSrc.startsWith("http") ? heroSrc : `https://momentzevents.com.au${heroSrc}`,
    breadcrumbs,
    faqs: cfg.faqs,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicePageTemplate
        breadcrumbs={breadcrumbs}
        eyebrow={cfg.eyebrow}
        headlineMain={cfg.headlineMain}
        headlineAccent={cfg.headlineAccent}
        directAnswer={cfg.directAnswer}
        heroImageSrc={heroSrc}
        heroImageAlt={cfg.heroAlt || `${cfg.breadcrumbName} — ${items[0]?.name ?? "hire"} from Momentz Events, Brisbane`}
        heroSlides={cfg.heroSlides}
        trustPoints={cfg.trustPoints || DEFAULT_TRUST}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro={cfg.includedIntro}
        includedItems={items}
        contentTitleMain={cfg.contentTitleMain}
        contentTitleAccent={cfg.contentTitleAccent}
        contentSections={cfg.sections}
        whyTitleMain="Why Choose"
        whyTitleAccent="Momentz Events"
        whyPoints={DEFAULT_WHY}
        faqs={cfg.faqs}
        finalCtaHeadline={cfg.finalCtaHeadline}
        finalCtaText={cfg.finalCtaText}
        relatedPages={cfg.related}
      />
    </>
  );
}
