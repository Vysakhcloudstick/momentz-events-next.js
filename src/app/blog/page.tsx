import React from 'react'
import BlogClient from './BlogClient';

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Blog | Momentz Events';
  const description = 'Read the latest trends, inspiration, and ideas for planning luxury events.';
  const base: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog" },
    openGraph: {
      title,
      description,
      url: "/blog",
      siteName: "Momentz Events",
      locale: "en_AU",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };

  try {
    const res = await fetch('https://strapi.momentzevents.com.au/api/blog-page?populate[heroSection][populate][Image]=true&populate[seo]=true', { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Failed to fetch');
    const { data } = await res.json();

    const resolvedTitle = data?.seo?.metaTitle || title;
    const resolvedDescription = data?.seo?.metaDescription || description;
    const heroImageUrl = data?.heroSection?.Image?.url;
    const imageUrl = heroImageUrl
      ? heroImageUrl.startsWith("http")
        ? heroImageUrl
        : `https://strapi.momentzevents.com.au${heroImageUrl}`
      : undefined;

    return {
      title: resolvedTitle,
      description: resolvedDescription,
      alternates: { canonical: "/blog" },
      openGraph: {
        title: resolvedTitle,
        description: resolvedDescription,
        url: "/blog",
        siteName: "Momentz Events",
        locale: "en_AU",
        type: "website",
        images: imageUrl ? [{ url: imageUrl }] : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title: resolvedTitle,
        description: resolvedDescription,
        images: imageUrl ? [imageUrl] : undefined,
      },
    };
  } catch (error) {
    return base;
  }
}

async function getBlogPageData() {
  try {
    const response = await fetch(
      'https://strapi.momentzevents.com.au/api/blog-page?populate[heroSection][populate][Image]=true&populate[seo]=true',
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) return null;
    const json = await response.json();
    return json?.data || null;
  } catch (error) {
    console.error('Error fetching blog page data:', error);
    return null;
  }
}

async function getBlogs() {
  try {
    const response = await fetch(
      'https://strapi.momentzevents.com.au/api/blogs?populate=*&sort=date:desc',
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) return [];
    const json = await response.json();
    const items = json?.data || [];
    // See the note in hire/page.tsx: renaming `slug` on the way out avoids the
    // silent-drop bug when a field named `slug` crosses into a client component
    // on a route tree that also has a `[slug]` dynamic segment.
    return items.map((item: any) => {
      const { slug, ...rest } = item;
      return { ...rest, postSlug: slug };
    });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }
}

export default async function BlogPage() {
  const [initialBlogData, initialBlogsData] = await Promise.all([
    getBlogPageData(),
    getBlogs(),
  ]);

  return <BlogClient initialBlogData={initialBlogData} initialBlogsData={initialBlogsData} />
}