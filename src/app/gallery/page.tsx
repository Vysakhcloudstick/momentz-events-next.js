import { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const dynamic = "force-dynamic";

async function getGalleryPageData() {
  try {
    const response = await fetch(
      "https://strapi.momentzevents.com.au/api/gallery-page?populate[headerSection][populate]=*&populate[category][populate]=*&populate[Images][populate]=*&populate[videos][populate]=*&populate[seo][populate]=*",
      { cache: "no-store" }
    );
    if (!response.ok) {
      console.error("Failed to fetch gallery page data:", response.status);
      return null;
    }
    return response.json();
  } catch (error) {
    console.error("Error fetching gallery page data:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getGalleryPageData();
  const seo = data?.data?.seo;

  const title =
    typeof seo?.metaTitle === "string"
      ? seo.metaTitle
      : "Visual Portfolio | Momentz Events";
  const description =
    typeof seo?.metaDescription === "string"
      ? seo.metaDescription
      : "A curated collection of impactful moments, captured across our most prestigious events.";
  const keywords =
    typeof seo?.keywords === "string"
      ? seo.keywords
      : "event, gallery, portfolio, momentz events";

  return {
    title,
    description,
    keywords,
  };
}

const GalleryPage = () => {
  return <GalleryClient />;
};

export default GalleryPage;