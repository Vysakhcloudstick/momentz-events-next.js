import axios from "axios";
import { Metadata } from "next";
import HomeClient from "./HomeClient";

async function getLandingPageData() {
  try {
    const response = await axios.get(
      "https://strapi.momentzevents.com.au/api/landing-page?populate[heroSection][populate]=*&populate[seo][populate]=*"
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching landing page data:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getLandingPageData();
  const seo = pageData?.data?.seo;

  // Ensure title and description are strings and keywords is an array/string
  const title = typeof seo?.metaTitle === 'string' ? seo.metaTitle : "Moments Events | Luxury Event Planning";
  const description = typeof seo?.metaDescription === 'string' ? seo.metaDescription : "Creating unforgettable moments with luxury event planning across Australia.";
  const keywords = typeof seo?.keywords === 'string' ? seo.keywords : "event planning, luxury events, australia";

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