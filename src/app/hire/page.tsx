import axios from "axios";
import { Metadata } from "next";
import HireClient from "./HireClient";

async function getHirePageData() {
  try {
    const response = await axios.get(
      "https://strapi.momentzevents.com.au/api/hire-page?populate[heroSection][populate]=*&populate[category]=*&populate[bottomCard]=true&populate[seo][populate]=*"
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching hire page data:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getHirePageData();
  const seo = pageData?.data?.seo;

  return {
    title: seo?.metaTitle || "Hire | Moments Events",
    description: seo?.metaDescription || "Premium rentals for your special events.",
    keywords: seo?.keywords || "hire, events, rentals, moments",
  };
}

const HirePage = () => {
  return <HireClient />;
};

export default HirePage;