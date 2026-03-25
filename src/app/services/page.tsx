import { Metadata } from "next";
import ServicesClient from "./ServicesClient";

async function getServicesPageData() {
  const response = await fetch(
    "https://strapi.momentzevents.com.au/api/services-page?populate=*",
    { next: { revalidate: 3600 } }
  );
  if (!response.ok) return null;
  return response.json();
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getServicesPageData();
  const seo = data?.data?.seo;

  return {
    title: seo?.metaTitle || "Our Services | Momentz Events",
    description: seo?.metaDescription || "Discover our premium event planning and services.",
    keywords: seo?.keywords || "services, event planning, Brisbane events",
  };
}

const Services = () => {
  return <ServicesClient />;
};

export default Services;