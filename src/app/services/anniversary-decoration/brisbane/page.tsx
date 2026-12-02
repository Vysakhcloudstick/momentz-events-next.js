import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, ANNIVERSARY_HERO_IMAGE, ANNIVERSARY_HERO_ALT } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/anniversary-decoration/brisbane";
const HERO_IMAGE = ANNIVERSARY_HERO_IMAGE;
const TITLE = "Anniversary Decoration Hire Brisbane | Momentz Events";
const DESCRIPTION =
  "Anniversary party decorations in Brisbane: gold candelabras, backdrops and plinths, delivered and set up. Free quote from Momentz Events.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: "Momentz Events",
    locale: "en_AU",
    type: "website",
    images: [{ url: HERO_IMAGE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [HERO_IMAGE] },
};

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Anniversary Decoration Hire", path: PATH },
];

const FAQS = [
  {
    question: "What anniversary decoration hire items are available in Brisbane?",
    answer:
      "We hire gold candelabras, rose gold candle holders, elegant gold and white backdrops, plinths and a red carpet — pieces suited to intimate dinners through to larger milestone anniversary parties.",
  },
  {
    question: "Can you style a milestone anniversary like a 25th or 50th?",
    answer:
      "Yes — our gold and white styling pieces work well for milestone anniversaries. Let us know the milestone and your colour preferences and we'll suggest a combination of pieces.",
  },
  {
    question: "Do you deliver anniversary decorations outside Brisbane?",
    answer:
      "Yes, we deliver and set up across Brisbane, Gold Coast, Sunshine Coast and Toowoomba. Mention your suburb and venue when you enquire and we'll confirm delivery details.",
  },
  {
    question: "How far in advance should I book anniversary decoration hire?",
    answer:
      "We recommend booking 2–4 weeks ahead, especially for weekend dates, though we'll always try to help with shorter notice where our inventory allows.",
  },
  {
    question: "How much does anniversary decoration hire cost in Brisbane?",
    answer:
      "Each item has its own hire price per day on its product page. Your total depends on the pieces you choose, your date and your delivery location, so contact us for a free, no-obligation quote.",
  },
  {
    question: "Can you set up at my venue?",
    answer:
      "Yes. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Tell us your venue when you enquire and we will confirm details for your date.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Anniversary Decoration Hire",
    description: DESCRIPTION,
    areaServed: ["Brisbane"],
    image: HERO_IMAGE,
    breadcrumbs: BREADCRUMBS,
    faqs: FAQS,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicePageTemplate
        breadcrumbs={BREADCRUMBS}
        eyebrow="ANNIVERSARY DECORATION HIRE · BRISBANE"
        headlineMain="Anniversary Decoration Hire in"
        headlineAccent="Brisbane"
        directAnswer="Momentz Events supplies anniversary decoration hire across Brisbane — gold candelabras, elegant backdrops and plinths to style a romantic dinner or a larger milestone celebration. Whether it's a 1st or a 50th anniversary, we'll help you create a beautifully styled evening."
        heroImageSrc={HERO_IMAGE}
        heroImageAlt={ANNIVERSARY_HERO_ALT}
        trustPoints={[
          "Locally owned Brisbane event hire business",
          "Delivery & setup across Brisbane, Gold Coast, Sunshine Coast & Toowoomba",
          "Elegant gold & white styling pieces in stock",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our Brisbane hire inventory, ready to style your anniversary celebration."
        includedItems={[
          {
            name: "Golden Candle Holder",
            description: "A striking gold candelabra for a romantic table centrepiece.",
            href: hireHref(HIRE_ITEMS.GOLD_CANDELABRA.slug),
            image: HIRE_ITEMS.GOLD_CANDELABRA.image,
          },
          {
            name: "Rose Gold Candle Holder",
            description: "A set of faceted rose gold candle holders in three heights.",
            href: hireHref(HIRE_ITEMS.ROSE_GOLD_CANDLE_HOLDER.slug),
            image: HIRE_ITEMS.ROSE_GOLD_CANDLE_HOLDER.image,
          },
          {
            name: "Acrylic Golden Backdrop",
            description: "A refined gold backdrop suited to an elegant evening celebration.",
            href: hireHref(HIRE_ITEMS.ACRYLIC_GOLD_BACKDROP.slug),
            image: HIRE_ITEMS.ACRYLIC_GOLD_BACKDROP.image,
          },
          {
            name: "Golden Plinths",
            description: "A set of gold plinths for displaying flowers, cake or keepsakes.",
            href: hireHref(HIRE_ITEMS.GOLD_PLINTHS_SET.slug),
            image: HIRE_ITEMS.GOLD_PLINTHS_SET.image,
          },
          {
            name: "White Round Backdrop",
            description: "A clean, versatile backdrop for a classic anniversary look.",
            href: hireHref(HIRE_ITEMS.WHITE_ROUND_BACKDROP.slug),
            image: HIRE_ITEMS.WHITE_ROUND_BACKDROP.image,
          },
          {
            name: "Red Carpet",
            description: "Roll out a grand entrance for a milestone anniversary evening.",
            href: hireHref(HIRE_ITEMS.RED_CARPET.slug),
            image: HIRE_ITEMS.RED_CARPET.image,
          },
        ]}
        contentTitleMain="A Brisbane Guide to"
        contentTitleAccent="Anniversary Styling"
        contentSections={[
          {
            heading: "Anniversary decorations, hired by the piece",
            body: (
              <>
                <p>
                  Momentz Events hires out anniversary decorations in Brisbane so you can style a dinner, a backyard party or a hall without buying decor you will use once. Most anniversary setups need only a few well-chosen pieces: something to light the table, something to stand behind, and somewhere to put the cake.
                </p>
                <p>
                  We deliver, set up and pack down across Brisbane, so the room is ready when your guests arrive. You can also browse the full <Link href="/hire" className="underline">party hire catalogue</Link> if you want to add tables, chairs or linen.
                </p>
              </>
            ),
          },
          {
            heading: "A romantic table setting",
            body: (
              <>
                <p>
                  For a couple's dinner or a small family gathering, start with candlelight. The <Link href="/hire/gold-candelabra-hire-brisbane" className="underline">gold candelabra</Link> and the <Link href="/hire/rose-gold-candle-holder-hire-brisbane" className="underline">rose gold candle holder</Link> suit long tables and cake tables alike, and <Link href="/hire/fairy-lights-hire-brisbane" className="underline">fairy lights</Link> add a softer glow once the sun goes down.
                </p>
                <p>
                  Dress larger tables with <Link href="/hire/white-round-tablecloth-hire-brisbane" className="underline">white round tablecloths</Link> so the candle holders and flowers stand out.
                </p>
              </>
            ),
          },
          {
            heading: "Backdrops and photo moments",
            body: (
              <>
                <p>
                  An anniversary is a good excuse for a photo. The <Link href="/hire/acrylic-gold-backdrop-hire-brisbane" className="underline">acrylic gold backdrop</Link> gives a polished frame for the couple, and the <Link href="/hire/white-round-backdrop-hire-brisbane" className="underline">white round backdrop</Link> keeps the look clean if you want to add your own florals or signage. Add <Link href="/hire/gold-plinths-set-hire-brisbane" className="underline">gold plinths</Link> for a framed photo, flowers or the cake.
                </p>
                <p>
                  For a bigger celebration, such as a 25th or 50th, roll out the <Link href="/hire/red-carpet-hire-brisbane" className="underline">red carpet</Link> at the entrance to mark the occasion.
                </p>
              </>
            ),
          },
          {
            heading: "Planning and booking",
            body: (
              <>
                <p>
                  Send us your date, venue, guest numbers and the pieces you like. We reply with a free, no-obligation quote, usually within 24 hours. Pricing depends on the pieces, your date and your delivery location, and each product page shows that item's hire price.
                </p>
                <p>
                  Weekends book out, so enquire early. For more ideas, read our guide to <Link href="/blog/anniversary-decoration-ideas-brisbane" className="underline">anniversary decoration ideas in Brisbane</Link>, or see our <Link href="/services/wedding-decoration/brisbane" className="underline">wedding decorations</Link> page if you are renewing vows. You can also visit us at 41 Venner Road, Annerley QLD 4103 or call +61 411 392 930.
                </p>
              </>
            ),
          },
        ]}
        whyTitleMain="Why Choose"
        whyTitleAccent="Momentz Events"
        whyPoints={[
          {
            title: "Elegant Styling",
            description: "Gold, rose gold and white pieces designed for a romantic, sophisticated look.",
          },
          {
            title: "Flexible Packages",
            description: "Hire a single centrepiece or a full setup — you choose what fits the occasion.",
          },
          {
            title: "Delivery & Setup Available",
            description: "We can deliver, set up and pack down so you can enjoy the celebration.",
          },
          {
            title: "Easy Online Enquiry",
            description: "Tell us your date and vision and we'll reply within 24 hours.",
          },
        ]}
        faqs={FAQS}
        finalCtaHeadline="Ready to Celebrate Your Milestone?"
        finalCtaText="Get in touch for a free, no-obligation quote on anniversary decoration hire in Brisbane."
        relatedPages={[
          { label: "Wedding Decoration Hire Brisbane", href: "/services/wedding-decoration/brisbane" },
          { label: "Birthday Decoration Hire Brisbane", href: "/services/birthday-decoration/brisbane" },
          { label: "Holy Communion Decoration Hire Brisbane", href: "/services/holy-communion-decoration/brisbane" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
