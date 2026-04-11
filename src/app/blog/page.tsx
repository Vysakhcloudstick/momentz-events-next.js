import React from 'react'
import BlogClient from './BlogClient';

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch('https://strapi.momentzevents.com.au/api/blog-page?populate[seo]=true', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch');
    const { data } = await res.json();

    return {
      title: data?.seo?.metaTitle || 'Blog | Momentz Events',
      description: data?.seo?.metaDescription || 'Read the latest trends, inspiration, and ideas for planning luxury events.',
      keywords: data?.seo?.keywords || '',
    };
  } catch (error) {
    return {
      title: 'Blog | Momentz Events',
      description: 'Read the latest trends, inspiration, and ideas for planning luxury events.',
    };
  }
}

export default function BlogPage() {
  return <BlogClient />
}