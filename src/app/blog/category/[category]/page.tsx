import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BLOG_AUTHOR_BYLINE, BLOG_CATEGORIES, getBlogCategory } from "@/lib/blogCategories";
import { buildBreadcrumbJsonLd } from "@/lib/servicePageSeo";
import { strapiUrl } from "@/lib/utils";

export const revalidate = 3600;

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const cat = getBlogCategory(params.category);
  if (!cat) return { title: "Blog | Momentz Events" };
  const path = `/blog/category/${cat.slug}`;
  return {
    title: cat.title,
    description: cat.description,
    alternates: { canonical: path },
    openGraph: { title: cat.title, description: cat.description, url: path, siteName: "Momentz Events", locale: "en_AU", type: "website" },
    twitter: { card: "summary_large_image", title: cat.title, description: cat.description },
  };
}

async function getBlogs(): Promise<any[]> {
  try {
    const res = await fetch("https://strapi.momentzevents.com.au/api/blogs?populate[mainImage]=true&sort=date:desc&pagination[limit]=200", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    return (await res.json())?.data || [];
  } catch {
    return [];
  }
}

export default async function BlogCategoryPage({ params }: { params: { category: string } }) {
  const cat = getBlogCategory(params.category);
  if (!cat) notFound();
  const posts = (await getBlogs()).filter((p) => p.slug && cat.match(p));
  const path = `/blog/category/${cat.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: cat.label, path },
  ];

  return (
    <main className="min-h-screen bg-[#F5F2ED] pt-28 pb-20 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...buildBreadcrumbJsonLd(crumbs) }) }} />
      <div className="max-w-6xl mx-auto px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-[#8C8681] mb-6">
          <Link href="/" className="hover:underline">Home</Link> › <Link href="/blog" className="hover:underline">Blog</Link> › {cat.label}
        </nav>
        <h1 className="text-3xl sm:text-4xl text-[#3A332C] mb-4">{cat.h1}</h1>
        <p className="text-[#8C8681] max-w-2xl mb-6">{cat.intro}</p>
        <ul className="flex flex-wrap gap-3 mb-10">
          {BLOG_CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/blog/category/${c.slug}`}
                className={`inline-block rounded-full border px-4 py-2 text-sm ${c.slug === cat.slug ? "bg-[#BB9D77] text-white border-[#BB9D77]" : "border-[#E5E0DA] bg-white text-[#3A332C] hover:bg-[#E5E0DA]"}`}
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
        {posts.length === 0 ? (
          <p className="text-[#8C8681]">No posts in this category yet. See <Link href="/blog" className="underline">all posts</Link>.</p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block rounded-2xl overflow-hidden bg-white border border-[#E5E0DA] hover:shadow-lg transition-shadow">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={strapiUrl(p.mainImage?.url) || "/logo.png"}
                      alt={`${p.title} — Momentz Events blog`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#8C8681] mb-2">
                      {p.date ? new Date(p.date).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" }) : ""} · By {BLOG_AUTHOR_BYLINE}
                    </p>
                    <h2 className="text-lg text-[#3A332C]">{p.title}</h2>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
