import { Metadata } from "next";
import ContactClient from "./ContactClient";

async function getContactPageData() {
  const response = await fetch(
    "https://strapi.momentzevents.com.au/api/contact-page?populate=*",
    { next: { revalidate: 3600 } }
  );
  if (!response.ok) return null;
  return response.json();
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getContactPageData();
  const seo = data?.data?.seo;

  const title =
    typeof seo?.metaTitle === "string"
      ? seo.metaTitle
      : "Contact Us | Momentz Events";
  // Set in code so it stays under 155 characters.
  const description =
    "Contact Momentz Events in Annerley, Brisbane for event styling and party hire quotes. Call +61 411 392 930 or send your date and venue.";

  return {
    title,
    description,
    alternates: {
      canonical: "/contact",
    },
    openGraph: {
      title,
      description,
      url: "/contact",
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

const Contact = () => {
  return <ContactClient />;
};

export default Contact;