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

  return {
    title: seo?.metaTitle || "Contact Us | Momentz Events",
    description: seo?.metaDescription || "Get in touch with Momentz Events for premium event planning and services.",
    keywords: seo?.keywords || "contact, event planning, Brisbane events",
  };
}

const Contact = () => {
  return <ContactClient />;
};

export default Contact;