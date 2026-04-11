"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchBlogsData } from "@/redux/slice/blogSlice";
import { useEffect } from "react";


export default function BlogDetailClient() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { blogsData } = useAppSelector((state) => state.blog);

  useEffect(() => {
    dispatch(fetchBlogsData());
  }, [dispatch]);

  const blog = blogsData.find((b) => b.id.toString() === id);

  if (!blog) return <main className="min-h-screen bg-[#F5F2ED] pb-20"></main>;

  const relatedBlogs = blogsData.filter((b) => b.category === blog.category && b.id.toString() !== id).slice(0, 2);

  return (
    <main className="min-h-screen bg-[#F5F2ED] pb-20">
      {/* Hero Image Section */}
      <section className="relative w-full h-[50vh] min-h-[400px]">
        {blog.mainImage?.url && (
          <Image
            src={`https://strapi.momentzevents.com.au${blog.mainImage.url}`}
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
                  <p className="text-[11px] sm:text-xs text-[#8C8681] italic">By {blog.author}</p>
                </>
             )}
            </div>
          </div>

          {/* Article Flow */}
          <article className="max-w-none">
            <p className="text-center sm:text-left mb-10 text-base sm:text-md text-[#6a6460] leading-relaxed whitespace-pre-line">
              {blog.content}
            </p>

            {blog.blogContent?.map((section) => {
              const paragraphs = section.description ? section.description.split('\n').filter(p => p.trim() !== '') : [];
              const firstParagraph = paragraphs.length > 0 ? paragraphs[0] : null;
              const remainingParagraphs = paragraphs.length > 1 ? paragraphs.slice(1).join('\n\n') : null;

              return (
                <React.Fragment key={section.id}>
                  <h2 className="font-playfair text-2xl sm:text-3xl mb-6 text-[#3A332C]">{section.title}</h2>

                  {firstParagraph && (
                    <p className="mb-10 text-[#6a6460] leading-relaxed text-base sm:text-md whitespace-pre-line">
                      {firstParagraph}
                    </p>
                  )}

                  {/* Dynamically render images if supported by future strapi schema */}
                  {(section as any).image?.url && (
                    <div className="w-full h-[300px] sm:h-[400px] md:h-[500px] relative rounded-2xl overflow-hidden mb-10">
                      <Image
                        src={`https://strapi.momentzevents.com.au${(section as any).image.url}`}
                        alt={section.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}

                  {remainingParagraphs && (
                    <p className="mb-10 text-[#6a6460] leading-relaxed text-base sm:text-md whitespace-pre-line">
                      {remainingParagraphs}
                    </p>
                  )}
                </React.Fragment>
              );
            })}
          </article>

          {/* <hr className="border-[#E5E0DA] my-12" /> */}

          {/* Explore More Ideas */}
          <div className="mt-16">
            <h3 className="font-playfair text-2xl sm:text-3xl text-center text-[#3A332C] mb-10">
              Explore More Ideas
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
              {relatedBlogs.map((idea) => (
                <Link href={`/blog/${idea.id}`} key={idea.id} className="group cursor-pointer flex flex-col gap-4">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gray-200">
                   {idea.mainImage?.url && <Image
                      src={`https://strapi.momentzevents.com.au${idea.mainImage.url}`}
                      alt={idea.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />}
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

        </motion.div>
      </section>
    </main>
  );
}
