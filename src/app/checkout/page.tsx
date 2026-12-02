import { Metadata } from "next";
import { Suspense } from "react";
import CheckoutClient from "./CheckoutClient";

export const dynamic = "force-dynamic";

async function getCheckoutPageData() {
  try {
    const response = await fetch(
      `https://strapi.momentzevents.com.au/api/checkout-page?populate=*`,
      { cache: "no-store" }
    );
    if (!response.ok) {
      console.error("Failed to fetch checkout page data:", response.status);
      return null;
    }
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error("Error fetching checkout page data:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCheckoutPageData();
  const rawSeo = data?.seo;
  const seo = Array.isArray(rawSeo) ? rawSeo[0] : rawSeo;

  return {
    title: seo?.metaTitle || "Momentz Events - Checkout",
    description:
      seo?.metaDescription ||
      "Complete your event rental booking with Momentz Events.",
    robots: { index: false, follow: false },
  };
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading checkout...</div>}>
      <CheckoutClient />
    </Suspense>
  );
}