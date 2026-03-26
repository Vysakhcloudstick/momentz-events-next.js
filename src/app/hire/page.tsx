import { Metadata } from "next";
import HireClient from "./HireClient";

async function getHirePageData() {
  try {
    const response = await fetch(
      "https://strapi.momentzevents.com.au/api/hire-page?populate[seo][populate]=*",
      { next: { revalidate: 3600 } }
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

  return {
    title: seo?.metaTitle || "Hire | Momentz Events",
    description: seo?.metaDescription || "Browse our premium event rentals, furniture, and equipment hire.",
    keywords: seo?.keywords || "hire, event rentals, party equipment",
  };
}

export default function HirePage() {
  return <HireClient />;
}
