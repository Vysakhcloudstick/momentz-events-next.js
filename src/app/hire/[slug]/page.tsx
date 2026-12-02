import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildProductFaqs, displayName } from "@/lib/productFaq";
import { ORG_ID, buildFaqJsonLd } from "@/lib/servicePageSeo";
import { getAllProducts } from "@/components/hire/CategoryPage";
import { categoryFor, getCategory } from "@/lib/hireCategories";
import { pairsWith, popularForServices } from "@/lib/hireRelated";
import ProductDetail from "./ProductDetail";

async function getProductData(slug: string) {
  try {
    const response = await fetch(
      `https://strapi.momentzevents.com.au/api/product-details?filters[slug][$eq]=${slug}&populate[image]=true&populate[imageThumbnail]=true&populate[seo][populate]=*`,
      { next: { revalidate: 3600 } }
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
  const name = displayName(product.title || "");
  const price = Number(product.price);

  // Built in code so every product title carries the hire price and stays within 60 characters.
  const base = price > 0 ? `${name} Hire Brisbane from $${price}/day` : `${name} Hire Brisbane`;
  const title = `${base} | Momentz Events`.length <= 60 ? `${base} | Momentz Events` : base.length <= 60 ? base : `${name} Hire Brisbane`.slice(0, 60);
  const lead = `Hire ${name} in Brisbane${price > 0 ? ` for $${price} per day` : ""}. `;
  const body = String(product.description || "").trim();
  let description = typeof seo?.metaDescription === "string" && seo.metaDescription.length <= 155
    ? seo.metaDescription
    : `${lead}${body}`.trim();
  if (description.length > 155) description = description.slice(0, 152).replace(/\s+\S*$/, "") + "...";
  const imageUrl = product?.image?.url
    ? product.image.url.startsWith("http")
      ? product.image.url
      : `https://strapi.momentzevents.com.au${product.image.url}`
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: `/hire/${params.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/hire/${params.slug}`,
      siteName: "Momentz Events",
      locale: "en_AU",
      type: "website",
      images: imageUrl ? [{ url: imageUrl }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  let initialData = null;
  try {
    const res = await fetch(
      `https://strapi.momentzevents.com.au/api/product-details?filters[slug][$eq]=${params.slug}&populate[image]=true&populate[imageThumbnail]=true&populate[seo][populate]=*`,
      { next: { revalidate: 3600 } }
    );
    if (res.ok) {
      const json = await res.json();
      initialData = json?.data?.[0] || null;
    }
  } catch (error) {
    console.error("Error fetching initial product data:", error);
  }

  if (!initialData) {
    notFound();
  }

  const allProducts = await getAllProducts();
  const category = getCategory(categoryFor(initialData));
  const related = pairsWith(initialData, allProducts, 6).map((p) => ({
    slug: p.slug,
    title: p.title,
    price: p.price,
    image: p.image ? { url: p.image.url } : null,
  }));
  const popularFor = popularForServices(initialData);

  const imageUrl = initialData?.image?.url
    ? initialData.image.url.startsWith("http")
      ? initialData.image.url
      : `https://strapi.momentzevents.com.au${initialData.image.url}`
    : undefined;

  const jsonLd = initialData
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Product",
            name: initialData.title,
            description: initialData.detailDescription || initialData.description,
            category: initialData.category,
            image: imageUrl,
            url: `https://momentzevents.com.au/hire/${params.slug}`,
            sku: params.slug,
            brand: { "@type": "Brand", name: "Momentz Events" },
            areaServed: {
              "@type": "City",
              name: "Brisbane",
              containedInPlace: { "@type": "State", name: "Queensland" },
            },
            offers: {
              "@type": "Offer",
              price: initialData.price,
              priceCurrency: "AUD",
              availability:
                initialData.availability === "Unavailable"
                  ? "https://schema.org/OutOfStock"
                  : "https://schema.org/InStock",
              url: `https://momentzevents.com.au/hire/${params.slug}`,
              seller: { "@id": ORG_ID },
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: initialData.price,
                priceCurrency: "AUD",
                unitCode: "DAY",
                unitText: "per day",
              },
            },
          },
          ...(buildFaqJsonLd(buildProductFaqs(initialData)) ? [buildFaqJsonLd(buildProductFaqs(initialData))] : []),
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://momentzevents.com.au/" },
              { "@type": "ListItem", position: 2, name: "Hire", item: "https://momentzevents.com.au/hire" },
              ...(category
                ? [
                    {
                      "@type": "ListItem",
                      position: 3,
                      name: category.label,
                      item: `https://momentzevents.com.au/hire/${category.slug}`,
                    },
                  ]
                : []),
              {
                "@type": "ListItem",
                position: category ? 4 : 3,
                name: initialData.title,
                item: `https://momentzevents.com.au/hire/${params.slug}`,
              },
            ],
          },
        ],
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetail
        initialData={initialData}
        related={related}
        popularFor={popularFor}
        category={category ? { slug: category.slug, label: category.label } : null}
      />
    </>
  );
}