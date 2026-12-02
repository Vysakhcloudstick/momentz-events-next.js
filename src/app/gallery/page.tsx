import { Metadata } from "next";
import GalleryClient from "./GalleryClient";

async function getGalleryPageData() {
  try {
    const response = await fetch(
      "https://strapi.momentzevents.com.au/api/gallery-page?populate[headerSection][populate]=*&populate[category][populate]=*&populate[Images][populate]=*&populate[videos][populate]=*&populate[seo][populate]=*",
      { next: { revalidate: 3600 } }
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
  // Set in code so it stays under 155 characters.
  const description =
    "Browse the Momentz Events gallery of Brisbane event styling: weddings, birthdays and party decor hire. Get ideas for your next celebration.";
  const firstPhotoUrl = data?.data?.Images?.[0]?.Image?.url;
  const imageUrl = firstPhotoUrl
    ? firstPhotoUrl.startsWith("http")
      ? firstPhotoUrl
      : `https://strapi.momentzevents.com.au${firstPhotoUrl}`
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: "/gallery",
    },
    openGraph: {
      title,
      description,
      url: "/gallery",
      siteName: "Momentz Events",
      locale: "en_AU",
      type: "website",
      images: imageUrl ? [{ url: imageUrl }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

const GalleryPage = async () => {
  const pageData = await getGalleryPageData();
  return <GalleryClient initialGalleryData={pageData?.data || null} />;
};

export default GalleryPage;