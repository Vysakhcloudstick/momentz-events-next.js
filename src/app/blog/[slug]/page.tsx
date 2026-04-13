import React from 'react';
import BlogDetailClient from './BlogDetailClient';
import { Metadata } from 'next';

type Props = {
  params: { slug: string }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const res = await fetch(`https://strapi.momentzevents.com.au/api/blogs?filters[slug][$eq]=${params.slug}&populate[seo]=true`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch');
    const json = await res.json();
    const seo = json?.data?.[0]?.seo;
    
    return {
      title: seo?.metaTitle || 'Blog Post | Momentz Events',
      description: seo?.metaDescription || 'Read our latest insights on luxury event planning.',
      keywords: seo?.keywords || '',
    };
  } catch (error) {
    return {
      title: 'Blog Post | Momentz Events',
      description: 'Read our latest insights on luxury event planning.',
    };
  }
}

export default async function BlogDetailPage({ params }: Props) {
  let initialData = null;
  try {
    const res = await fetch(`https://strapi.momentzevents.com.au/api/blogs?filters[slug][$eq]=${params.slug}&populate=*`, { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      initialData = json?.data?.[0] || json?.data || null;
    }
  } catch (error) {
    console.error("Error fetching initial blog data:", error);
  }

  return <BlogDetailClient initialData={initialData} />;
}
