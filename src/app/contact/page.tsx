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

  // Ensure title and description are strings and keywords is an array/string
  const title = typeof seo?.metaTitle === 'string' ? seo.metaTitle : "Contact Us | Momentz Events";
  const description = typeof seo?.metaDescription === 'string' ? seo.metaDescription : "Get in touch with Momentz Events for premium event planning and services.";
  const keywords = typeof seo?.keywords === 'string' ? seo.keywords : "contact, event planning, Brisbane events";

  return {
    title,
    description,
    keywords,
  };
}

const Contact = () => {
  return <ContactClient />;
};

export default Contact;