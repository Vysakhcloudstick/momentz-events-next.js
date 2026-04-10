import { Metadata } from "next";
import HireClient from "./HireClient";

export const dynamic = "force-dynamic";

async function getHirePageData() {
  try {
    const response = await fetch(
      "https://strapi.momentzevents.com.au/api/hire-page?populate[seo][populate]=*",
      { cache: "no-store" }
    );
    if (!response.ok) return null;
    return response.json();
  } catch (error) {
    console.error("Error fetching hire page data for SEO:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHirePageData();
  const seo = data?.data?.seo;

  const title =
    typeof seo?.metaTitle === "string"
      ? seo.metaTitle
      : "Hire | Momentz Events";
  const description =
    typeof seo?.metaDescription === "string"
      ? seo.metaDescription
      : "Browse our premium event rentals, furniture, and equipment hire.";
  const keywords =
    typeof seo?.keywords === "string"
      ? seo.keywords
      : "hire, event rentals, party equipment";

  return {
    title,
    description,
    keywords,
  };
}

export default function HirePage() {
  return <HireClient />;
}