import type { ReactNode } from "react";
import Link from "next/link";
import { Home, ChevronRight, CheckCircle2 } from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import FaqAccordion from "./FaqAccordion";
import HeroImageSlider, { type HeroSlide } from "./HeroImageSlider";
import type { FaqItem } from "@/lib/servicePageSeo";
import {
  GradientHeading,
  CtaButtons,
  IncludedCard,
  PRIMARY,
  DARK_TEXT,
  LIGHT_ACCENT_TEXT,
  CANVAS_BG,
  CARD_BG,
  BORDER_COLOR,
  type IncludedItem,
} from "./shared";

export type { IncludedItem };

export interface WhyPoint {
  title: string;
  description: string;
}

export interface RelatedPage {
  label: string;
  href: string;
}

export interface ContentSection {
  heading: string;
  body: ReactNode;
}

export interface ServicePageTemplateProps {
  breadcrumbs: { name: string; path: string }[];
  eyebrow: string;
  headlineMain: string;
  headlineAccent: string;
  directAnswer: string;
  heroImageSrc: string;
  heroImageAlt: string;
  /** When provided (2+ items), renders an auto-advancing photo slider in the hero instead of a single static image. */
  heroSlides?: HeroSlide[];
  trustPoints: string[];
  includedTitleMain: string;
  includedTitleAccent: string;
  includedIntro: string;
  includedItems: IncludedItem[];
  whyTitleMain: string;
  whyTitleAccent: string;
  whyPoints: WhyPoint[];
  faqs: FaqItem[];
  finalCtaHeadline: string;
  finalCtaText: string;
  relatedPages: RelatedPage[];
  /** Optional long-form guide copy, rendered between "What's Included" and "Why Choose". */
  contentSections?: ContentSection[];
  contentTitleMain?: string;
  contentTitleAccent?: string;
}

// Show reviews about the same kind of event as the page.
function reviewTopicsFor(path = ""): string[] | undefined {
  if (path.includes("wedding")) return ["wedding", "engagement"];
  if (path.includes("engagement")) return ["engagement"];
  if (path.includes("birthday")) return ["birthday", "party"];
  return undefined;
}

const ServicePageTemplate = ({
  breadcrumbs,
  eyebrow,
  headlineMain,
  headlineAccent,
  directAnswer,
  heroImageSrc,
  heroImageAlt,
  heroSlides,
  trustPoints,
  includedTitleMain,
  includedTitleAccent,
  includedIntro,
  includedItems,
  whyTitleMain,
  whyTitleAccent,
  whyPoints,
  faqs,
  finalCtaHeadline,
  finalCtaText,
  relatedPages,
  contentSections,
  contentTitleMain,
  contentTitleAccent,
}: ServicePageTemplateProps) => {
  return (
    <div className="min-h-screen pt-20 font-sans" style={{ backgroundColor: CANVAS_BG }}>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 xl:px-8 pt-10 pb-2">
        <nav className="flex items-center flex-wrap gap-2 text-sm">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.path} className="flex items-center gap-2">
              {i > 0 && <ChevronRight className="h-4 w-4" style={{ color: LIGHT_ACCENT_TEXT }} />}
              {i === breadcrumbs.length - 1 ? (
                <span className="font-sans max-w-xs truncate" style={{ color: DARK_TEXT }}>
                  {crumb.name}
                </span>
              ) : (
                <Link
                  href={crumb.path}
                  className="flex items-center gap-1 transition-colors duration-200 hover:underline"
                  style={{ color: LIGHT_ACCENT_TEXT }}
                >
                  {i === 0 && <Home className="h-4 w-4" />}
                  {crumb.name}
                </Link>
              )}
            </span>
          ))}
        </nav>
      </div>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 xl:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-sans mb-4 uppercase tracking-widest" style={{ color: PRIMARY }}>
              {eyebrow}
            </p>
            <GradientHeading
              main={headlineMain}
              accent={headlineAccent}
              className="text-3xl sm:text-4xl md:text-5xl mb-6"
            />
            <p className="text-base leading-relaxed mb-8 max-w-xl" style={{ color: LIGHT_ACCENT_TEXT }}>
              {directAnswer}
            </p>
            <CtaButtons />
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm" style={{ color: DARK_TEXT }}>
                  <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: PRIMARY }} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div
            className="relative rounded-2xl overflow-hidden shadow-2xl border aspect-[4/3]"
            style={{ borderColor: BORDER_COLOR }}
          >
            {heroSlides && heroSlides.length > 0 ? (
              <HeroImageSlider slides={heroSlides} />
            ) : (
              <img src={heroImageSrc} alt={heroImageAlt} className="w-full h-full object-cover" />
            )}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="max-w-7xl mx-auto px-6 xl:px-8 py-16">
        <div className="text-center mb-12">
          <GradientHeading main={includedTitleMain} accent={includedTitleAccent} as="h2" className="text-2xl sm:text-3xl mb-4" />
          <p className="max-w-2xl mx-auto" style={{ color: LIGHT_ACCENT_TEXT }}>
            {includedIntro}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {includedItems.map((item) => (
            <IncludedCard key={item.href} item={item} />
          ))}
        </div>
      </section>

      {/* Long-form guide */}
      {contentSections && contentSections.length > 0 && (
        <section className="max-w-4xl mx-auto px-6 xl:px-8 py-16">
          {contentTitleMain && (
            <div className="text-center mb-10">
              <GradientHeading main={contentTitleMain} accent={contentTitleAccent ?? ""} as="h2" className="text-2xl sm:text-3xl" />
            </div>
          )}
          <div className="space-y-10">
            {contentSections.map((section) => (
              <div key={section.heading}>
                <h3 className="font-sans text-xl mb-3" style={{ color: DARK_TEXT }}>
                  {section.heading}
                </h3>
                <div className="space-y-4 text-base leading-relaxed" style={{ color: LIGHT_ACCENT_TEXT }}>
                  {section.body}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Why Choose */}
      <section className="max-w-7xl mx-auto px-6 xl:px-8 py-16">
        <div className="text-center mb-12">
          <GradientHeading main={whyTitleMain} accent={whyTitleAccent} as="h2" className="text-2xl sm:text-3xl" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyPoints.map((point) => (
            <div
              key={point.title}
              className="p-6 rounded-xl shadow-sm border text-center"
              style={{ backgroundColor: CARD_BG, borderColor: BORDER_COLOR }}
            >
              <h3 className="font-sans text-base mb-2" style={{ color: DARK_TEXT }}>
                {point.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: LIGHT_ACCENT_TEXT }}>
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <GoogleReviews limit={3} topics={reviewTopicsFor(breadcrumbs[breadcrumbs.length - 1]?.path)} />

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-6 xl:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-sans mb-3" style={{ color: DARK_TEXT }}>
            Frequently Asked{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(to right, ${PRIMARY}, ${DARK_TEXT})` }}
            >
              Questions
            </span>
          </h2>
        </div>
        <FaqAccordion faqs={faqs} />
      </section>

      {/* Final CTA banner */}
      <section className="max-w-7xl mx-auto px-6 xl:px-8 pb-16">
        <div
          className="text-center rounded-2xl p-12"
          style={{ background: `linear-gradient(to right, ${PRIMARY}0D, ${BORDER_COLOR}0D)` }}
        >
          <h3 className="text-2xl sm:text-3xl font-dancing mb-4" style={{ color: DARK_TEXT }}>
            {finalCtaHeadline}
          </h3>
          <p className="mb-8 max-w-xl mx-auto" style={{ color: LIGHT_ACCENT_TEXT }}>
            {finalCtaText}
          </p>
          <div className="flex justify-center">
            <CtaButtons primaryLabel="Enquire Now" />
          </div>
        </div>
      </section>

      {/* Related pages */}
      {relatedPages.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 xl:px-8 pb-20">
          <h3 className="text-sm uppercase tracking-widest mb-4" style={{ color: PRIMARY }}>
            Explore more
          </h3>
          <div className="flex flex-wrap gap-3">
            {relatedPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="px-4 py-2 rounded-full text-sm border transition-colors duration-200 hover:bg-black/5"
                style={{ borderColor: BORDER_COLOR, color: DARK_TEXT }}
              >
                {page.label}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ServicePageTemplate;
