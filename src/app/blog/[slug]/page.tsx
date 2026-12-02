import React from 'react';
import BlogDetailClient from './BlogDetailClient';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
  params: { slug: string }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const fallbackTitle = 'Blog Post | Momentz Events';
  const fallbackDescription = 'Read our latest insights on luxury event planning.';

  try {
    const res = await fetch(`https://strapi.momentzevents.com.au/api/blogs?filters[slug][$eq]=${params.slug}&populate[seo]=true&populate[mainImage]=true`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Failed to fetch');
    const json = await res.json();
    const post = json?.data?.[0];
    const seo = post?.seo;

    const title = seo?.metaTitle || fallbackTitle;
    const description = seo?.metaDescription || fallbackDescription;
    const heroImageUrl = post?.mainImage?.url;
    const imageUrl = heroImageUrl
      ? heroImageUrl.startsWith("http")
        ? heroImageUrl
        : `https://strapi.momentzevents.com.au${heroImageUrl}`
      : undefined;

    return {
      title,
      description,
      alternates: { canonical: `/blog/${params.slug}` },
      openGraph: {
        title,
        description,
        url: `/blog/${params.slug}`,
        siteName: "Momentz Events",
        locale: "en_AU",
        type: "article",
        images: imageUrl ? [{ url: imageUrl }] : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: imageUrl ? [imageUrl] : undefined,
      },
    };
  } catch (error) {
    return {
      title: fallbackTitle,
      description: fallbackDescription,
      alternates: { canonical: `/blog/${params.slug}` },
    };
  }
}

async function getRelatedBlogs(category: string | undefined, excludeSlug: string) {
  if (!category) return [];
  try {
    const res = await fetch(
      `https://strapi.momentzevents.com.au/api/blogs?filters[category][$eq]=${encodeURIComponent(category)}&filters[slug][$ne]=${encodeURIComponent(excludeSlug)}&populate[mainImage]=true&fields[0]=title&fields[1]=slug&fields[2]=category&fields[3]=date&pagination[limit]=2`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const json = await res.json();
    const items = json?.data || [];
    // See the note in hire/page.tsx: renaming `slug` on the way out avoids the
    // silent-drop bug when a field named `slug` crosses into a client component
    // on a route tree that also has a `[slug]` dynamic segment.
    return items.map((item: any) => {
      const { slug, ...rest } = item;
      return { ...rest, postSlug: slug };
    });
  } catch (error) {
    console.error("Error fetching related blogs:", error);
    return [];
  }
}

export default async function BlogDetailPage({ params }: Props) {
  let initialData = null;
  try {
    const res = await fetch(`https://strapi.momentzevents.com.au/api/blogs?filters[slug][$eq]=${params.slug}&populate=*`, { next: { revalidate: 3600 } });
    if (res.ok) {
      const json = await res.json();
      initialData = json?.data?.[0] || null;
    }
  } catch (error) {
    console.error("Error fetching initial blog data:", error);
  }

  if (!initialData) {
    notFound();
  }

  const initialRelatedBlogs = await getRelatedBlogs(initialData.category, params.slug);

  const heroImageUrl = initialData?.mainImage?.url;
  const imageUrl = heroImageUrl
    ? heroImageUrl.startsWith("http")
      ? heroImageUrl
      : `https://strapi.momentzevents.com.au${heroImageUrl}`
    : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `https://momentzevents.com.au/blog/${params.slug}#article`,
        headline: initialData.title,
        description: initialData?.seo?.metaDescription || initialData.content,
        image: imageUrl,
        datePublished: initialData.date,
        author: initialData.author
          ? { "@type": "Person", name: initialData.author, worksFor: { "@id": "https://momentzevents.com.au/#organization" } }
          : { "@type": "Organization", name: "Momentz Events" },
        publisher: {
          "@type": "Organization",
          name: "Momentz Events",
          logo: {
            "@type": "ImageObject",
            url: "https://res.cloudinary.com/dxzwbzdtj/image/upload/v1761894497/momentz-logo_3_clodhq.png",
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://momentzevents.com.au/blog/${params.slug}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://momentzevents.com.au/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://momentzevents.com.au/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: initialData.title,
            item: `https://momentzevents.com.au/blog/${params.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BlogDetailClient initialData={initialData} initialRelatedBlogs={initialRelatedBlogs} />
    </>
  );
}
