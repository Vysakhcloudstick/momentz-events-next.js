import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, WEDDING_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/wedding-decoration/brisbane";
const HERO_IMAGE = WEDDING_HERO_SLIDES[0].src;
const TITLE = "Wedding Decorations & Styling Brisbane | Momentz Events";
const DESCRIPTION =
  "Wedding decorations and styling in Brisbane: arches, backdrops, florals and lighting for your ceremony and reception. Delivery and setup. Free quote.";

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
  { name: "Wedding Decorations & Styling", path: PATH },
];

const FAQS = [
  {
    question: "What wedding decoration hire items do you offer in Brisbane?",
    answer:
      "Our range includes walkway arches, floral walls, acrylic and gold backdrops, gold plinths, chair sashes, a Mr & Mrs neon sign, candelabras and a red carpet — enough to style both your ceremony and reception.",
  },
  {
    question: "Do you offer full wedding planning or just decoration hire?",
    answer:
      "We specialise in decoration and prop hire rather than full wedding planning — you or your planner choose the pieces, and we supply, deliver and can set them up so your ceremony and reception look exactly as you envisioned.",
  },
  {
    question: "Can you style both the ceremony and reception?",
    answer:
      "Yes — many couples hire an arch and florals for the ceremony, then reuse plinths, backdrops and lighting at the reception. Tell us your day-of plan and we'll help you get the most from your hire.",
  },
  {
    question: "Do you deliver wedding decorations outside Brisbane?",
    answer:
      "Yes, we deliver and set up wedding decoration hire across Brisbane, Gold Coast, Sunshine Coast and Toowoomba. Let us know your venue when you enquire and we'll confirm delivery.",
  },
  {
    question: "How far in advance should I book wedding decoration hire?",
    answer:
      "Weekend wedding dates book out ahead of time, so we recommend enquiring 6–8 weeks before your date where possible, though we'll always try to help with shorter notice where our inventory allows.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Wedding Decoration Hire",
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
        eyebrow="WEDDING DECORATIONS & STYLING · BRISBANE"
        headlineMain="Wedding Decorations & Styling in"
        headlineAccent="Brisbane"
        directAnswer="Momentz Events is a Brisbane wedding stylist for decoration hire: we supply wedding decorations across Brisbane — walkway arches, floral walls, backdrops, plinths, chair sashes and lighting for your ceremony and reception. We supply, deliver and can set up every piece, so your day looks exactly as you pictured it."
        heroImageSrc={HERO_IMAGE}
        heroSlides={WEDDING_HERO_SLIDES}
        heroImageAlt="Wedding decoration hire in Brisbane — real event styling by Momentz Events"
        trustPoints={[
          "Locally owned Brisbane event hire business",
          "Delivery & setup across Brisbane, Gold Coast, Sunshine Coast & Toowoomba",
          "Arches, backdrops, florals & lighting all in stock",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our Brisbane hire inventory, ready to style your ceremony and reception."
        includedItems={[
          {
            name: "Walkway Arch with Lights",
            description: "A lit archway for a striking ceremony aisle or grand entrance.",
            href: hireHref(HIRE_ITEMS.WALKWAY_ARCH.slug),
            image: HIRE_ITEMS.WALKWAY_ARCH.image,
          },
          {
            name: "White Acrylic Arch Backdrop",
            description: "A modern, elegant arch backdrop for ceremony or photo styling.",
            href: hireHref(HIRE_ITEMS.WHITE_ACRYLIC_ARCH_BACKDROP.slug),
            image: HIRE_ITEMS.WHITE_ACRYLIC_ARCH_BACKDROP.image,
          },
          {
            name: "Artificial Rose Flower Wall",
            description: "A lush floral wall backdrop for ceremony or photo moments.",
            href: hireHref(HIRE_ITEMS.ARTIFICIAL_ROSE_FLOWER_WALL.slug),
            image: HIRE_ITEMS.ARTIFICIAL_ROSE_FLOWER_WALL.image,
          },
          {
            name: "Golden Plinths",
            description: "A set of gold plinths for florals, cake or signage.",
            href: hireHref(HIRE_ITEMS.GOLD_PLINTHS_SET.slug),
            image: HIRE_ITEMS.GOLD_PLINTHS_SET.image,
          },
          {
            name: "Mr & Mrs Neon Sign",
            description: "A charming LED neon sign as a reception photo feature.",
            href: hireHref(HIRE_ITEMS.MR_AND_MRS_NEON_SIGN.slug),
            image: HIRE_ITEMS.MR_AND_MRS_NEON_SIGN.image,
          },
          {
            name: "Red Carpet",
            description: "A classic red carpet runner for a grand ceremony entrance.",
            href: hireHref(HIRE_ITEMS.RED_CARPET.slug),
            image: HIRE_ITEMS.RED_CARPET.image,
          },
          {
            name: "Gold Heart Arch",
            description: "A statement heart-shaped arch for your ceremony or sweetheart table.",
            href: hireHref(HIRE_ITEMS.GOLD_HEART_ARCH.slug),
            image: HIRE_ITEMS.GOLD_HEART_ARCH.image,
          },
          {
            name: "Acrylic Gold Backdrop",
            description: "A polished gold backdrop for the head table, cake or photos.",
            href: hireHref(HIRE_ITEMS.ACRYLIC_GOLD_BACKDROP.slug),
            image: HIRE_ITEMS.ACRYLIC_GOLD_BACKDROP.image,
          },
          {
            name: "Gold Candelabra",
            description: "Elegant candle holders for ceremony aisles and reception tables.",
            href: hireHref(HIRE_ITEMS.GOLD_CANDELABRA.slug),
            image: HIRE_ITEMS.GOLD_CANDELABRA.image,
          },
          {
            name: "Wedding Loveseat Chair",
            description: "A statement seat for the couple at the ceremony or reception.",
            href: hireHref(HIRE_ITEMS.WEDDING_LOVESEAT_CHAIR.slug),
            image: HIRE_ITEMS.WEDDING_LOVESEAT_CHAIR.image,
          },
          {
            name: "Chair Sashes",
            description: "Sashes and bands to dress your guest chairs in your colours.",
            href: hireHref(HIRE_ITEMS.CHAIR_SASH.slug),
            image: HIRE_ITEMS.CHAIR_SASH.image,
          },
          {
            name: "Fairy Lights",
            description: "Soft lighting to warm up a ceremony space or reception backdrop.",
            href: hireHref(HIRE_ITEMS.FAIRY_LIGHTS.slug),
            image: HIRE_ITEMS.FAIRY_LIGHTS.image,
          },
        ]}
        contentTitleMain="A Brisbane Guide to"
        contentTitleAccent="Wedding Styling"
        contentSections={[
          {
            heading: "Wedding decorations in Brisbane: what we do",
            body: (
              <>
                <p>
                  Momentz Events is a Brisbane wedding styling business based in Annerley. We hire out the decorations
                  that give a ceremony and reception its look: walkway arches, floral walls, acrylic and gold backdrops,
                  plinths, candelabras, chair sashes, neon signs and lighting. We deliver and set up, so your venue is
                  styled before your guests arrive.
                </p>
                <p>
                  We are not a full-service wedding planner. If you are searching for a wedding stylist in Brisbane to
                  turn a plan into a finished space, that is where we fit: you or your planner choose the pieces, and we
                  supply, deliver and set them up. Many couples browse our{" "}
                  <Link href="/hire" className="underline">full hire catalogue</Link> first and then send us their date
                  and venue.
                </p>
              </>
            ),
          },
          {
            heading: "Styling your ceremony",
            body: (
              <>
                <p>
                  The ceremony needs a focal point. A{" "}
                  <Link href="/hire/walkway-arch-hire-brisbane" className="underline">walkway arch with lights</Link>,
                  a <Link href="/hire/white-acrylic-arch-backdrop-hire-brisbane" className="underline">white acrylic arch backdrop</Link>{" "}
                  or an <Link href="/hire/artificial-rose-flower-wall-hire-brisbane" className="underline">artificial rose flower wall</Link>{" "}
                  gives you somewhere to stand and something to photograph against. A{" "}
                  <Link href="/hire/red-carpet-hire-brisbane" className="underline">red carpet</Link> marks the aisle, and{" "}
                  <Link href="/hire/chair-sash-hire-brisbane" className="underline">chair sashes</Link> tie guest seating into
                  your colours.
                </p>
                <p>
                  Think about the space before you choose. An indoor hall, a garden and a backyard all handle height,
                  wind and light differently, so tell us your venue when you enquire and we will suggest pieces that suit it.
                </p>
              </>
            ),
          },
          {
            heading: "Styling your reception",
            body: (
              <>
                <p>
                  Most couples reuse ceremony pieces at the reception. A{" "}
                  <Link href="/hire/acrylic-gold-backdrop-hire-brisbane" className="underline">gold backdrop</Link> or{" "}
                  <Link href="/hire/gold-heart-arch-hire-brisbane" className="underline">gold heart arch</Link> can sit behind
                  the head table, while{" "}
                  <Link href="/hire/gold-plinths-set-hire-brisbane" className="underline">gold plinths</Link> hold florals, the
                  cake or signage. A{" "}
                  <Link href="/hire/mr-and-mrs-neon-sign-hire-brisbane" className="underline">Mr &amp; Mrs neon sign</Link> works
                  as a photo feature, and{" "}
                  <Link href="/hire/gold-candelabra-hire-brisbane" className="underline">candelabras</Link> and{" "}
                  <Link href="/hire/fairy-lights-hire-brisbane" className="underline">fairy lights</Link> add warmth in the evening.
                  The <Link href="/hire/wedding-loveseat-chair-hire-brisbane" className="underline">wedding loveseat chair</Link>{" "}
                  gives the couple a seat that looks the part.
                </p>
              </>
            ),
          },
          {
            heading: "Planning your wedding decoration hire",
            body: (
              <>
                <p>
                  Start with your date, venue and guest count, then pick a look: modern and minimal, soft and floral, or
                  classic gold. Send us those details with the pieces you like and we will reply with a free,
                  no-obligation quote, usually within 24 hours. Pricing depends on the pieces you choose, your date and where
                  we are delivering, and each item&apos;s product page lists its own hire price.
                </p>
                <p>
                  Weekend dates book out, so we recommend enquiring 6 to 8 weeks before your wedding where you can. Shorter
                  notice is worth asking about, and we will help where our inventory allows. For a realistic idea of what to
                  budget, read our guide to{" "}
                  <Link href="/blog/wedding-decoration-hire-cost-brisbane" className="underline">wedding decoration hire costs in Brisbane</Link>.
                </p>
              </>
            ),
          },
          {
            heading: "Delivery and setup across south-east Queensland",
            body: (
              <>
                <p>
                  We deliver, set up and pack down across Brisbane, and also serve the Gold Coast, Sunshine Coast and
                  Toowoomba. Setup times are agreed with you and your venue in advance, so decorations are ready before
                  the ceremony. If you are marrying outside Brisbane, see our pages for{" "}
                  <Link href="/services/wedding-decoration/gold-coast" className="underline">Gold Coast</Link>,{" "}
                  <Link href="/services/wedding-decoration/sunshine-coast" className="underline">Sunshine Coast</Link> and{" "}
                  <Link href="/services/wedding-decoration/toowoomba" className="underline">Toowoomba</Link> weddings.
                </p>
                <p>
                  Planning an engagement party before the big day? Our guide to{" "}
                  <Link href="/blog/engagement-party-decoration-hire-brisbane" className="underline">engagement party decoration hire</Link>{" "}
                  covers the same pieces at a smaller scale. You can also visit us at 41 Venner Road, Annerley QLD 4103, or
                  call +61 411 392 930.
                </p>
              </>
            ),
          },
        ]}
        whyTitleMain="Why Choose"
        whyTitleAccent="Momentz Events"
        whyPoints={[
          {
            title: "Ceremony to Reception",
            description: "One supplier for your whole day — arches, backdrops, plinths and lighting that work together.",
          },
          {
            title: "Flexible Packages",
            description: "Hire individual pieces or a full styling set — you choose what fits your venue and budget.",
          },
          {
            title: "Delivery & Setup Available",
            description: "We can deliver, set up and pack down so you can focus on your day, not the logistics.",
          },
          {
            title: "Easy Online Enquiry",
            description: "Tell us your date and vision and we'll reply within 24 hours with a quote.",
          },
        ]}
        faqs={FAQS}
        finalCtaHeadline="Ready to Style Your Wedding Day?"
        finalCtaText="Get in touch for a free, no-obligation quote on wedding decoration hire in Brisbane."
        relatedPages={[
          { label: "Wedding Decoration Hire Gold Coast", href: "/services/wedding-decoration/gold-coast" },
          { label: "Wedding Decoration Hire Sunshine Coast", href: "/services/wedding-decoration/sunshine-coast" },
          { label: "Wedding Decoration Hire Toowoomba", href: "/services/wedding-decoration/toowoomba" },
          { label: "Anniversary Decoration Hire Brisbane", href: "/services/anniversary-decoration/brisbane" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
