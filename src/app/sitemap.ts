import { MetadataRoute } from "next";
import { BLOG_CATEGORIES } from "@/lib/blogCategories";
import { HIRE_CATEGORIES } from "@/lib/hireCategories";
import { SERVICE_PAGES, REGIONAL_PAGES } from "@/lib/servicePages";

const BASE_URL = "https://momentzevents.com.au";
const STRAPI_URL = "https://strapi.momentzevents.com.au";

async function getHireSlugs(): Promise<{ slug: string; updatedAt?: string }[]> {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/product-details?fields[0]=slug&fields[1]=updatedAt&pagination[limit]=1000`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.data || [])
      .map((item: any) => ({
        slug: item?.slug || item?.attributes?.slug,
        updatedAt: item?.updatedAt || item?.attributes?.updatedAt,
      }))
      .filter((item: any) => !!item.slug);
  } catch (error) {
    console.error("Error fetching hire slugs for sitemap:", error);
    return [];
  }
}

async function getBlogSlugs(): Promise<{ slug: string; updatedAt?: string }[]> {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/blogs?fields[0]=slug&fields[1]=updatedAt&pagination[limit]=1000`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.data || [])
      .map((item: any) => ({
        slug: item?.slug || item?.attributes?.slug,
        updatedAt: item?.updatedAt || item?.attributes?.updatedAt,
      }))
      .filter((item: any) => !!item.slug);
  } catch (error) {
    console.error("Error fetching blog slugs for sitemap:", error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [hireItems, blogPosts] = await Promise.all([getHireSlugs(), getBlogSlugs()]);

  const serviceLocationRoutes = [
    ...SERVICE_PAGES.map((p) => p.path),
    "/services/wedding-decoration/gold-coast",
    "/services/wedding-decoration/sunshine-coast",
    "/services/wedding-decoration/toowoomba",
    "/services/birthday-decoration/gold-coast",
    "/services/birthday-decoration/sunshine-coast",
    "/services/birthday-decoration/toowoomba",
    ...REGIONAL_PAGES.map((p) => p.path),
  ];

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/hire`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/services`, changeFrequency: "monthly", priority: 0.8 },
    ...HIRE_CATEGORIES.map((c) => ({
      url: `${BASE_URL}/hire/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...serviceLocationRoutes.map((path) => ({
      url: `${BASE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    { url: `${BASE_URL}/gallery`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE_URL}/blog`, changeFrequency: "weekly", priority: 0.6 },
    ...BLOG_CATEGORIES.map((c) => ({
      url: `${BASE_URL}/blog/category/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    { url: `${BASE_URL}/areas-we-service`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const hireRoutes: MetadataRoute.Sitemap = hireItems.map((item) => ({
    url: `${BASE_URL}/hire/${item.slug}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : undefined,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((item) => ({
    url: `${BASE_URL}/blog/${item.slug}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : undefined,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...hireRoutes, ...blogRoutes];
}
