import { Metadata } from "next";
import GalleryClient from "./GalleryClient";
import axios from "axios";

async function getGalleryPageData() {
  try {
    const response = await axios.get(
      "https://strapi.momentzevents.com.au/api/gallery-page?populate[headerSection][populate]=*&populate[category][populate]=*&populate[Images][populate]=*&populate[videos][populate]=*&populate[seo][populate]=*"
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching gallery page data:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getGalleryPageData();
  const seo = data?.data?.seo;

  return {
    title: seo?.metaTitle || "Visual Portfolio | Momentz Events",
    description: seo?.metaDescription || "A curated collection of impactful moments, captured across our most prestigious events.",
    keywords: seo?.keywords || "event, gallery, portfolio, momentz events",
  };
}

const GalleryPage = () => {
  return <GalleryClient />;
};

export default GalleryPage;