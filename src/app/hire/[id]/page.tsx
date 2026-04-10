import { Metadata } from "next";
import ProductDetail from "./ProductDetail";

export const dynamic = "force-dynamic";

async function getProductData() {
  try {
    const response = await fetch(
      "https://strapi.momentzevents.com.au/api/product-details?populate[image]=true&populate[imageThumbnail]=true&populate[seo][populate]=*&pagination[limit]=1000",
      { cache: "no-store" }
    );
    if (!response.ok) return null;
    return response.json();
  } catch (error) {
    console.error("Error fetching product data for SEO:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const data = await getProductData();
  const product = data?.data?.find((p: any) => String(p.id) === params.id);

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

export default function ProductDetailPage() {
  return <ProductDetail />;
}