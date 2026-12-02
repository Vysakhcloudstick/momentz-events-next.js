import { Metadata } from "next";
import HireClient from "./HireClient";
import {
  HIRE_DESCRIPTION,
  HIRE_TITLE,
  buildHirePageJsonLd,
} from "@/lib/hirePageSeo";

async function getHirePageData() {
  try {
    const response = await fetch(
      "https://strapi.momentzevents.com.au/api/hire-page?populate[heroSection][populate]=*&populate[category]=*&populate[bottomCard]=true&populate[seo][populate]=*",
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) return null;
    const json = await response.json();
    return json?.data || null;
  } catch (error) {
    console.error("Error fetching hire page data:", error);
    return null;
  }
}

async function getProducts() {
  try {
    const response = await fetch(
      "https://strapi.momentzevents.com.au/api/product-details?populate[image]=true&populate[imageThumbnail]=true&populate[seo][populate]=*&pagination[limit]=1000",
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) return [];
    const json = await response.json();
    const items = json?.data || [];
    // Renamed from `slug` on the way out — passing a field literally named
    // `slug` from this server component to the client component silently
    // drops it during RSC serialization (Next 14.2 + React 19), because this
    // route tree also has a dynamic `[slug]` segment under /hire.
    return items.map((item: any) => {
      const { slug, ...rest } = item;
      return { ...rest, productSlug: slug };
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function generateMetadata(): Promise<Metadata> {
  // Set in code (not Strapi) so /hire keeps targeting "party hire brisbane".
  const title = HIRE_TITLE;
  const description = HIRE_DESCRIPTION;

  return {
    title,
    description,
    alternates: {
      canonical: "/hire",
    },
    openGraph: {
      title,
      description,
      url: "/hire",
      siteName: "Momentz Events",
      locale: "en_AU",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function HirePage() {
  const [hireData, products] = await Promise.all([
    getHirePageData(),
    getProducts(),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildHirePageJsonLd(products)) }}
      />
      <HireClient initialHireData={hireData} initialProducts={products} />
    </>
  );
}