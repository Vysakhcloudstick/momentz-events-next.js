import { Metadata } from "next";
import OrderSuccessClient from "./OrderSuccessClient";

async function getOrderSuccessPageData() {
  try {
    const response = await fetch(`https://strapi.momentzevents.com.au/api/order-success-page?populate=*`, {
      next: { revalidate: 3600 }
    });
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error("Error fetching order success page data:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getOrderSuccessPageData();
  const rawSeo = data?.seo;
  const seo = Array.isArray(rawSeo) ? rawSeo[0] : rawSeo;

  return {
    title: seo?.metaTitle || "Momentz Events - Order Success",
    description: seo?.metaDescription || "Your event rental order has been successfully placed with Momentz Events.",
    robots: { index: false, follow: false },
  };
}

export default function OrderSuccessPage() {
  return <OrderSuccessClient />;
}