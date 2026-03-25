import { Metadata } from "next";
import CartClient from "./CartClient";

async function getCartPageData() {
  try {
    const response = await fetch(`https://strapi.momentzevents.com.au/api/cart-page?populate=*`, {
      next: { revalidate: 3600 } // Cache for 1 hour
    });
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error("Error fetching cart page data:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCartPageData();
  const rawSeo = data?.seo;
  const seo = Array.isArray(rawSeo) ? rawSeo[0] : rawSeo;

  return {
    title: seo?.metaTitle || "Momentz Events - Cart",
    description: seo?.metaDescription || "Review your selected event rentals and proceed to checkout with Momentz Events.",
  };
}

export default function CartPage() {
  return <CartClient />;
}