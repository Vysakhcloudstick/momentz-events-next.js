import { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const dynamic = "force-dynamic";

async function getServicesPageData() {
  const response = await fetch(
    "https://strapi.momentzevents.com.au/api/services-page?populate=*",
    { cache: "no-store" }
  );
  if (!response.ok) return null;
  return response.json();
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getServicesPageData();
  const seo = data?.data?.seo;

  const title =
    typeof seo?.metaTitle === "string"
      ? seo.metaTitle
      : "Our Services | Momentz Events";
  const description =
    typeof seo?.metaDescription === "string"
      ? seo.metaDescription
      : "Discover our premium event planning and services.";
  const keywords =
    typeof seo?.keywords === "string"
      ? seo.keywords
      : "services, event planning, Brisbane events";

  return {
    title,
    description,
    keywords,
  };
}

const Services = () => {
  return <ServicesClient />;
};

export default Services;