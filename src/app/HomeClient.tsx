"use client";
import { useEffect } from "react";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import Link from "next/link";
import { HIRE_CATEGORIES } from "@/lib/hireCategories";
import { SERVICE_PAGES, REGIONAL_PAGES } from "@/lib/servicePages";
import GoogleReviews from "@/components/GoogleReviews";

const HOME_SERVICE_LINKS = [
  ...SERVICE_PAGES.map((p) => ({ href: p.path, label: p.label })),
  ...REGIONAL_PAGES.map((p) => ({ href: p.path, label: p.label })),
  { href: "/hire", label: "Party hire Brisbane" },
];

const HomeClient = () => {
  useEffect(() => {
    let cartId = typeof window !== 'undefined' ? localStorage.getItem('cartId') : null;

    if (!cartId) {
      cartId = `cart-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem('cartId', cartId);
    }
  }, []);

  return (
    <main className="min-h-screen">
      <Hero />
      <AboutSection />
      <section className="bg-[#F5F2ED] px-6 py-16" aria-labelledby="home-styling-heading">
        <div className="mx-auto max-w-4xl text-center font-sans">
          <h2 id="home-styling-heading" className="mb-4 text-3xl text-[#3A332C]">
            Event styling and party hire in Brisbane
          </h2>
          <p className="mb-6 leading-relaxed text-[#8C8681]">
            Momentz Events is a Brisbane event stylist. We style weddings, birthdays, anniversaries, holy communions
            and graduations, and hire out backdrops, neon signs, plinths and other decor with delivery and setup.
            Browse our <Link href="/hire" className="underline">party hire in Brisbane</Link> catalogue or
            explore our <Link href="/services" className="underline">event styling services</Link>.
          </p>
          <ul className="flex flex-wrap justify-center gap-3 text-sm">
            {HOME_SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block rounded-full border border-[#E5E0DA] bg-white px-4 py-2 text-[#3A332C] hover:bg-[#E5E0DA]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mb-4 mt-10 text-xl text-[#3A332C]">Browse party hire by category</h3>
          <ul className="flex flex-wrap justify-center gap-3 text-sm">
            {HIRE_CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/hire/${c.slug}`} className="inline-block rounded-full border border-[#E5E0DA] bg-white px-4 py-2 text-[#3A332C] hover:bg-[#E5E0DA]">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <GoogleReviews limit={9} />
    </main>
  );
};

export default HomeClient;
