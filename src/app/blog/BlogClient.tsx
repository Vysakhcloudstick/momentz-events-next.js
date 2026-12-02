"use client";

import { strapiUrl } from "@/lib/utils";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchBlogPageData, fetchBlogsData } from "@/redux/slice/blogSlice";
import { useEffect } from "react";
import { BLOG_AUTHOR_BYLINE, BLOG_CATEGORIES } from "@/lib/blogCategories";

export default function BlogClient({
  initialBlogData = null,
  initialBlogsData = [],
}: {
  initialBlogData?: any;
  initialBlogsData?: any[];
}) {
  const dispatch = useAppDispatch();
  const { blogData: reduxBlogData, blogsData: reduxBlogsData } = useAppSelector((state) => state.blog);

  useEffect(() => {
    dispatch(fetchBlogPageData());
    dispatch(fetchBlogsData());
  }, [dispatch]);

  const blogData = reduxBlogData || initialBlogData;
  const blogsData = reduxBlogsData?.length ? reduxBlogsData : initialBlogsData;

  return (
    <main className="min-h-screen bg-[#F5F2ED]">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          {blogData?.heroSection?.Image?.url && (
            <Image
              src={strapiUrl(blogData.heroSection.Image.url)}
              alt="Momentz Events blog: event styling and decoration hire ideas"
              fill
              className="object-cover object-center"
              priority
            />
          )}
          {/* Overlay to darken image so text is readable */}
          <div className="absolute inset-0 bg-black/40 bg-gradient-to-r from-black/70 to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <div className="mb-4 inline-block rounded-md bg-[#BB9D77] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              Our Blogs
            </div>
            <h1 className="font-playfair text-4xl sm:text-5xl tracking-relaxed py-2 mb-6 whitespace-pre-line">
              Event Styling Ideas for Brisbane
            </h1>
            <p className="text-xs sm:text-lg text-[#F5F2ED] leading-relaxed font-sans opacity-70 max-w-xl whitespace-pre-line">
              Planning tips, decoration ideas and hire guides for weddings, birthdays and parties in Brisbane, from the Momentz Events team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blogs Grid Section */}
      <section className="py-20 bg-[#F5F2ED]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Section Heading */}
          <div className="mb-12">
            <h2 className="font-playfair text-2xl text-[#BB9D77] mb-2 font-medium tracking-relaxed">
              Explore Ideas
            </h2>
            <p className="text-[#8C8681] leading-relaxed text-md mt-2">
              Find inspiration for every occasion
            </p>
            <ul className="flex flex-wrap gap-3 mt-6">
              {BLOG_CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/blog/category/${c.slug}`}
                    className="inline-block rounded-full border border-[#E5E0DA] bg-white px-4 py-2 text-sm text-[#3A332C] hover:bg-[#E5E0DA]"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Grid Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {blogsData?.map((post, i) => (
              <Link href={`/blog/${post.slug || post.postSlug}`} key={post.id} className="block group">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative h-[430px] w-full overflow-hidden rounded-2xl bg-gray-200 cursor-pointer"
                >
                  {/* Card Background Image */}
                  {post.mainImage?.url && <Image
                    src={strapiUrl(post.mainImage.url)}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />}

                  {/* Gradient Overlay for Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300"></div>

                  {/* Card Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end">
                    <span className="text-white/70 text-xs  font-medium tracking-wide">
                      {new Date(post.date).toLocaleDateString('en-AU', { month: 'short', day: 'numeric', year: 'numeric' })} · By {BLOG_AUTHOR_BYLINE}
                    </span>
                    <h3 className="text-white font-playfair text-xl sm:text-2xl leading-snug mt-2">
                      {post.title}
                    </h3>

                    {/* Read More Arrow */}
                    <div className="mt-2 transform transition-transform duration-300 group-hover:translate-x-2 ">
                      <span className="text-white inline-flex items-center text-sm">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.5}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
