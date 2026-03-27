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

  // Ensure title and description are strings and keywords is an array/string
  const title = typeof seo?.metaTitle === 'string' ? seo.metaTitle : "Hire | Momentz Events";
  const description = typeof seo?.metaDescription === 'string' ? seo.metaDescription : "Browse our premium event rentals, furniture, and equipment hire.";
  const keywords = typeof seo?.keywords === 'string' ? seo.keywords : "hire, event rentals, party equipment";

  return {
    title,
    description,
    keywords,
  };
}

export default function HirePage() {
  return <HireClient />;
}
