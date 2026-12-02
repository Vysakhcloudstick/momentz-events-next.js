"use client";

import { BLOG_SERVICE_LINKS } from "@/lib/blogCategories";
import { strapiUrl } from "@/lib/utils";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { Blog } from "@/redux/slice/blogSlice";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";

interface BlogDetailClientProps {
  initialData?: Blog | null;
  initialRelatedBlogs?: any[];
}

// Move components outside to avoid re-creation on every render



const cleanMarkdown = (content: string) => {
  if (!content) return "";
  let cleaned = content;

  const tableFixRegex = /^(\|[\s\u00A0|]+\|\s*\n)(\|[\s\u00A0\-:|]+\|\s*\n)(\|[^|\n]+\|\s*\n)/gm;
  cleaned = cleaned.replace(tableFixRegex, "$3$2");
  
  return cleaned;
};

export default function BlogDetailClient({ initialData, initialRelatedBlogs = [] }: BlogDetailClientProps) {
  const markdownComponents: any = {
    p: ({ children }: any) => (
      <p className="mb-6 text-[#6a6460] leading-relaxed text-base sm:text-md">
        {children}
      </p>
    ),
    h1: ({ children }: any) => (
      <h1 className="font-playfair text-3xl sm:text-4xl mb-6 mt-10 text-[#3A332C]">
        {children}
      </h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="font-playfair text-2xl sm:text-3xl mb-4 mt-8 text-[#3A332C]">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="font-playfair text-xl sm:text-2xl mb-3 mt-6 text-[#3A332C]">
        {children}
      </h3>
    ),
    ul: ({ children }: any) => (
      <ul className="list-disc list-inside mb-6 text-[#6a6460] space-y-1 text-base">
        {children}
      </ul>
    ),
    ol: ({ children }: any) => (
      <ol className="list-decimal list-inside mb-6 text-[#6a6460] space-y-1 text-base">
        {children}
      </ol>
    ),
    li: ({ children }: any) => (
      <li className="mb-1">{children}</li>
    ),
    strong: ({ children }: any) => (
      <strong className="font-semibold text-[#3A332C]">{children}</strong>
    ),
    a: ({ href, children }: any) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#BB9D77] underline underline-offset-2 hover:text-[#3A332C] transition-colors duration-200"
      >
        {children}
      </a>
    ),
    table: ({ children }: any) => (
      <div className="overflow-x-auto my-8">
        <table className="w-full text-sm text-left border-collapse">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }: any) => (
      <thead className="bg-[#EDE8E1] text-[#3A332C] uppercase text-xs tracking-wider">
        {children}
      </thead>
    ),
    th: ({ children }: any) => (
      <th className="px-4 py-3 border border-[#D9D0C5] font-semibold">
        {children}
      </th>
    ),
    td: ({ children }: any) => (
      <td className="px-4 py-3 border border-[#D9D0C5] text-[#6a6460]">
        {children}
      </td>
    ),
    tr: ({ children }: any) => (
      <tr className="even:bg-[#F9F7F4]">{children}</tr>
    ),
    img: ({ src, alt }: any) => {
      if (!src) return null;
      const fullSrc = src?.startsWith("http")
        ? src
        : strapiUrl(src);
      return (
        <span className="block w-full my-8 rounded-2xl overflow-hidden shadow-md">
          <Image
            src={fullSrc}
            alt={alt && alt.trim().split(/\s+/).length > 1 ? alt : "Event styling by Momentz Events, Brisbane"}
            width={400}
            height={500}
            className="w-full h-auto object-cover rounded-2xl"
            unoptimized
          />
        </span>
      );
    },
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-[#C9B99A] pl-5 my-6 italic text-[#8C8681] text-base">
        {children}
      </blockquote>
    ),
  };

  const blog = initialData;

  if (!blog) return <main className="min-h-screen bg-[#F5F2ED] pb-20"></main>;

  const relatedBlogs = initialRelatedBlogs;

  return (
    <main className="min-h-screen bg-[#F5F2ED] pb-20">
      {/* Hero Image Section */}
      <section className="relative w-full h-[60vh] min-h-[400px]">
        {blog.mainImage?.url && (
          <Image
            src={blog.mainImage.url.startsWith("http") 
              ? blog.mainImage.url 
              : strapiUrl(blog.mainImage.url)}
            alt={blog.title}
            fill
            className="object-cover object-center"
            priority
          />
        )}
        {/* Subtle overlay to fade the image slightly */}
        <div className="absolute inset-0 bg-black/20"></div>
      </section>

      {/* Main Content Container (Overlapping the hero) */}
      <section className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-[#F5F2ED] -mt-32 sm:-mt-48 px-6 sm:px-12 pt-12 sm:pt-20 pb-10"
        >
          {/* Header Info */}
          <div className="text-center mb-12">
            <h1 className="font-dancing  text-3xl sm:text-4xl md:text-5xl text-[#3A332C] leading-relaxed mb-4">
              {blog.title}
            </h1>
            <div className="flex flex-col items-center mt-6 gap-2">
              <p className="text-xs sm:text-sm text-[#8C8681] uppercase tracking-wider font-semibold">
                {new Date(blog.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
             {blog.author && ( 
                <>
                  <div className="w-8 h-[1px] bg-[#C9B99A]" />
                  <p className="text-[11px] sm:text-xs text-[#8C8681] italic">By {blog.author}, Momentz Events</p>
                </>
             )}
            </div>
          </div>

          {/* Article Flow */}
          <article className="max-w-none">
            {/* Intro content */}
            {blog.content && (
              <p className="text-center sm:text-left mb-10 text-base sm:text-md text-[#6a6460] leading-relaxed whitespace-pre-line">
                {blog.content}
              </p>
            )}

            {/* Main markdown body from Strapi */}
            {blog.blogContents && (() => {
              const raw = cleanMarkdown(blog.blogContents);
              const isIframe = raw.trim().startsWith("<iframe");
              return (
                <div className="mb-10">
                  {isIframe ? (
                    <div
                      className="w-full max-w-5xl"
                      dangerouslySetInnerHTML={{
                        __html: raw.replace(
                          /<iframe /,
                          `<iframe class="w-full h-[400px]" `
                        ),
                      }}
                    />
                  ) : (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeRaw]}
                      components={markdownComponents}
                    >
                      {raw}
                    </ReactMarkdown>
                  )}
                </div>
              );
            })()}
          </article>

          {BLOG_SERVICE_LINKS[blog.slug] && (
            <aside className="mt-10 rounded-xl border border-[#E5E0DA] bg-white p-6 text-center">
              <p className="text-sm text-[#8C8681] mb-2">Planning this event?</p>
              <Link href={BLOG_SERVICE_LINKS[blog.slug].href} className="font-sans text-[#3A332C] underline underline-offset-4 hover:text-[#BB9D77]">
                See our {BLOG_SERVICE_LINKS[blog.slug].label}
              </Link>
            </aside>
          )}

          {/* <hr className="border-[#E5E0DA] my-12" /> */}

          {/* Explore More Ideas — only shown when related posts exist */}
          {relatedBlogs?.length > 0 && (
            <div className="mt-16">
              <h3 className="font-playfair text-2xl sm:text-3xl text-center text-[#3A332C] mb-10">
                Explore More Ideas
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
                {relatedBlogs.filter(idea => idea.mainImage?.url).map((idea) => (
                  <Link href={`/blog/${idea.slug || idea.postSlug}`} key={idea.id} className="group cursor-pointer flex flex-col gap-4">
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gray-200">
                      {idea.mainImage?.url && (
                        <Image
                          src={idea.mainImage.url.startsWith("http")
                            ? idea.mainImage.url
                            : strapiUrl(idea.mainImage.url)}
                          alt={idea.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div>
                      <h4 className="font-playfair text-xl text-[#3A332C] leading-snug group-hover:text-[#BB9D77] transition-colors duration-300">
                        {idea.title}
                      </h4>
                      <p className="text-xs text-[#8C8681] mt-1 uppercase tracking-wide">
                        {idea.category}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </motion.div>
      </section>
    </main>
  );
}
