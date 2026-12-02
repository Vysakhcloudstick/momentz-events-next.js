import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Home, ChevronRight } from "lucide-react";
import FaqAccordion from "@/components/service-pages/FaqAccordion";
import GoogleReviews from "@/components/GoogleReviews";
import { CtaButtons, DARK_TEXT, LIGHT_ACCENT_TEXT, CANVAS_BG, CARD_BG, BORDER_COLOR, PRIMARY } from "@/components/service-pages/shared";
import { HIRE_CATEGORIES, categoryFor, getCategory, type HireCategory } from "@/lib/hireCategories";
import { ORG_ID, SITE_URL, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/servicePageSeo";
import { displayName } from "@/lib/productFaq";
import { strapiUrl } from "@/lib/utils";

export async function getAllProducts(): Promise<any[]> {
  try {
    const res = await fetch(
      "https://strapi.momentzevents.com.au/api/product-details?populate[image]=true&fields[0]=title&fields[1]=slug&fields[2]=category&fields[3]=price&fields[4]=rentalDetail&pagination[limit]=1000",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    return (await res.json())?.data || [];
  } catch {
    return [];
  }
}

export function buildCategoryMetadata(slug: string): Metadata {
  const cat = getCategory(slug)!;
  const path = `/hire/${cat.slug}`;
  return {
    title: cat.title,
    description: cat.description,
    alternates: { canonical: path },
    openGraph: {
      title: cat.title,
      description: cat.description,
      url: path,
      siteName: "Momentz Events",
      locale: "en_AU",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: cat.title, description: cat.description },
  };
}

export default async function CategoryPage({ slug }: { slug: string }) {
  const cat = getCategory(slug) as HireCategory;
  const all = await getAllProducts();
  const products = all.filter((p) => categoryFor(p) === cat.slug && p.slug);
  const prices = products.map((p) => Number(p.price)).filter((n) => n > 0);
  const minPrice = prices.length ? Math.min(...prices) : null;
  const path = `/hire/${cat.slug}`;

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Hire", path: "/hire" },
    { name: cat.label, path },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}${path}#page`,
        url: `${SITE_URL}${path}`,
        name: cat.h1,
        description: cat.description,
        about: { "@id": ORG_ID },
      },
      {
        "@type": "ItemList",
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/hire/${p.slug}`,
          name: displayName(p.title || ""),
        })),
      },
      buildBreadcrumbJsonLd(breadcrumbs),
      buildFaqJsonLd(cat.faqs),
    ].filter(Boolean),
  };

  return (
    <div className="min-h-screen pt-20 font-sans" style={{ backgroundColor: CANVAS_BG }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-7xl mx-auto px-6 xl:px-8 pt-10 pb-2">
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-sm">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.path} className="flex items-center gap-2">
              {i > 0 && <ChevronRight className="h-4 w-4" style={{ color: LIGHT_ACCENT_TEXT }} />}
              {i === breadcrumbs.length - 1 ? (
                <span style={{ color: DARK_TEXT }}>{crumb.name}</span>
              ) : (
                <Link href={crumb.path} className="flex items-center gap-1 hover:underline" style={{ color: LIGHT_ACCENT_TEXT }}>
                  {i === 0 && <Home className="h-4 w-4" />}
                  {crumb.name}
                </Link>
              )}
            </span>
          ))}
        </nav>
      </div>

      <section className="max-w-5xl mx-auto px-6 xl:px-8 py-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans leading-tight mb-6" style={{ color: DARK_TEXT }}>
          {cat.h1}
        </h1>
        <div className="space-y-4 text-base leading-relaxed mb-8" style={{ color: LIGHT_ACCENT_TEXT }}>
          {cat.intro.map((para) => (
            <p key={para.slice(0, 30)}>{para}</p>
          ))}
        </div>
        <CtaButtons />
      </section>

      <section className="max-w-7xl mx-auto px-6 xl:px-8 py-10" aria-labelledby="cat-products-heading">
        <h2 id="cat-products-heading" className="text-2xl font-sans mb-2" style={{ color: DARK_TEXT }}>
          {products.length} {cat.label.toLowerCase()} to hire in Brisbane
        </h2>
        {minPrice !== null && (
          <p className="text-sm mb-8" style={{ color: LIGHT_ACCENT_TEXT }}>
            Hire prices start from ${minPrice} per day. Open an item for its full hire details.
          </p>
        )}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/hire/${p.slug}`}
                className="group block rounded-xl overflow-hidden border shadow-sm hover:shadow-lg transition-shadow"
                style={{ backgroundColor: CARD_BG, borderColor: BORDER_COLOR }}
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={strapiUrl(p.image?.url) || "/logo.png"}
                    alt={`${displayName(p.title || "")} hire in Brisbane`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-sans text-base mb-1" style={{ color: DARK_TEXT }}>
                    {displayName(p.title || "")}
                  </h3>
                  {Number(p.price) > 0 && (
                    <p className="text-sm" style={{ color: PRIMARY }}>
                      ${Number(p.price)} per day
                    </p>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <GoogleReviews limit={3} />

      <section className="max-w-4xl mx-auto px-6 xl:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-sans mb-8 text-center" style={{ color: DARK_TEXT }}>
          Frequently asked questions
        </h2>
        <FaqAccordion faqs={cat.faqs} />
      </section>

      <section className="max-w-7xl mx-auto px-6 xl:px-8 pb-20">
        <h2 className="text-sm uppercase tracking-widest mb-4" style={{ color: PRIMARY }}>
          Popular for
        </h2>
        <div className="flex flex-wrap gap-3 mb-10">
          {cat.popularFor.map((s) => (
            <Link key={s.href} href={s.href} className="px-4 py-2 rounded-full text-sm border hover:bg-black/5" style={{ borderColor: BORDER_COLOR, color: DARK_TEXT }}>
              {s.label}
            </Link>
          ))}
        </div>
        <h2 className="text-sm uppercase tracking-widest mb-4" style={{ color: PRIMARY }}>
          Delivered across south-east Queensland
        </h2>
        <p className="text-sm mb-4 max-w-2xl" style={{ color: LIGHT_ACCENT_TEXT }}>
          We deliver and set up outside Brisbane too. See styling and hire for weddings and birthdays in each region.
        </p>
        <div className="flex flex-wrap gap-3 mb-10">
          {[
            ["Gold Coast weddings", "/services/wedding-decoration/gold-coast"],
            ["Gold Coast birthdays", "/services/birthday-decoration/gold-coast"],
            ["Sunshine Coast weddings", "/services/wedding-decoration/sunshine-coast"],
            ["Sunshine Coast birthdays", "/services/birthday-decoration/sunshine-coast"],
            ["Toowoomba weddings", "/services/wedding-decoration/toowoomba"],
            ["Toowoomba birthdays", "/services/birthday-decoration/toowoomba"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="px-4 py-2 rounded-full text-sm border hover:bg-black/5" style={{ borderColor: BORDER_COLOR, color: DARK_TEXT }}>
              {label}
            </Link>
          ))}
        </div>
        <h2 className="text-sm uppercase tracking-widest mb-4" style={{ color: PRIMARY }}>
          More party hire in Brisbane
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/hire" className="px-4 py-2 rounded-full text-sm border hover:bg-black/5" style={{ borderColor: BORDER_COLOR, color: DARK_TEXT }}>
            All party hire
          </Link>
          {HIRE_CATEGORIES.filter((c) => c.slug !== cat.slug).map((c) => (
            <Link key={c.slug} href={`/hire/${c.slug}`} className="px-4 py-2 rounded-full text-sm border hover:bg-black/5" style={{ borderColor: BORDER_COLOR, color: DARK_TEXT }}>
              {c.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
