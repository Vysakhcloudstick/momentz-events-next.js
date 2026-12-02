import { Metadata } from "next";
import HomeClient from "./HomeClient";

async function getLandingPageData() {
  try {
    const response = await fetch(
      "https://strapi.momentzevents.com.au/api/landing-page?populate[heroSection][populate]=*&populate[seo][populate]=*",
      { next: { revalidate: 3600 } }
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
  // Copy is set in code (not Strapi) so the home page keeps targeting
  // "event stylist / event styling Brisbane".
  const title = "Event Stylist Brisbane | Event Styling & Party Hire";
  const description =
    "Brisbane event stylist for weddings, birthdays and parties. Event styling, decorations and party hire with delivery and setup across Brisbane.";

  return {
    title,
    description,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title,
      description,
      url: "/",
      siteName: "Momentz Events",
      locale: "en_AU",
      type: "website",
      images: [{ url: "https://res.cloudinary.com/dxzwbzdtj/image/upload/v1761894497/momentz-logo_3_clodhq.png" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://res.cloudinary.com/dxzwbzdtj/image/upload/v1761894497/momentz-logo_3_clodhq.png"],
    },
  };
}

const Index = () => {
  return <HomeClient />;
};

export default Index;