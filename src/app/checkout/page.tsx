import { Metadata } from "next";
import CheckoutClient from "./CheckoutClient";

async function getCheckoutPageData() {
  try {
    const response = await fetch(`https://strapi.momentzevents.com.au/api/checkout-page?populate=*`, {
      next: { revalidate: 3600 } 
    });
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
    description: seo?.metaDescription || "Complete your event rental booking with Momentz Events.",
  };
}

import { Suspense } from "react";

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading checkout...</div>}>
      <CheckoutClient />
    </Suspense>
  );
}