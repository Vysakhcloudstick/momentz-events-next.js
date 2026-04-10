import { Metadata } from "next";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";

async function getLandingPageData() {
  try {
    const response = await fetch(
      "https://strapi.momentzevents.com.au/api/landing-page?populate[heroSection][populate]=*&populate[seo][populate]=*",
      { cache: "no-store" }
    );
    if (!response.ok) {
      console.error("Failed to fetch landing page data:", response.status);
      return null;
    }
    return response.json();
  } catch (error) {
    console.error("Error fetching landing page data:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getLandingPageData();
  const seo = pageData?.data?.seo;

  const title =
    typeof seo?.metaTitle === "string"
      ? seo.metaTitle
      : "Moments Events | Luxury Event Planning";
  const description =
    typeof seo?.metaDescription === "string"
      ? seo.metaDescription
      : "Creating unforgettable moments with luxury event planning across Australia.";
  const keywords =
    typeof seo?.keywords === "string"
      ? seo.keywords
      : "event planning, luxury events, australia";

  return {
    title,
    description,
    keywords,
  };
}

const Index = () => {
  return <HomeClient />;
};

export default Index;