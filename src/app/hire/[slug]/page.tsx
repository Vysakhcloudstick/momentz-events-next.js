import { Metadata } from "next";
import ProductDetail from "./ProductDetail";

export const dynamic = "force-dynamic";

async function getProductData(slug: string) {
  try {
    const response = await fetch(
      `https://strapi.momentzevents.com.au/api/product-details?filters[slug][$eq]=${slug}&populate[image]=true&populate[imageThumbnail]=true&populate[seo][populate]=*`,
      { cache: "no-store" }
    );
    if (!response.ok) return null;
    const json = await response.json();
    return json?.data?.[0] || null;
  } catch (error) {
    console.error("Error fetching product data:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await getProductData(params.slug);

  if (!product) {
    return {
      title: "Product Not Found | Momentz Events",
      description: "This product could not be found.",
    };
  }

  const seo = product.seo;

  const title =
    typeof seo?.metaTitle === "string"
      ? seo.metaTitle
      : `${product.title} | Momentz Events`;
  const description =
    typeof seo?.metaDescription === "string"
      ? seo.metaDescription
      : product.detailDescription || "Premium event rentals and equipment hire.";
  const keywords =
    typeof seo?.keywords === "string"
      ? seo.keywords
      : product.category || "hire, rentals, events";

  return {
    title,
    description,
    keywords,
  };
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  let initialData = null;
  try {
    const res = await fetch(
      `https://strapi.momentzevents.com.au/api/product-details?filters[slug][$eq]=${params.slug}&populate[image]=true&populate[imageThumbnail]=true&populate[seo][populate]=*`,
      { cache: "no-store" }
    );
    if (res.ok) {
      const json = await res.json();
      initialData = json?.data?.[0] || json?.data || null;
    }
  } catch (error) {
    console.error("Error fetching initial product data:", error);
  }

  return <ProductDetail initialData={initialData} />;
}