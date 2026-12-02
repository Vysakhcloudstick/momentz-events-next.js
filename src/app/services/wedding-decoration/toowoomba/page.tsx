import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, WEDDING_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/wedding-decoration/toowoomba";
const HERO_IMAGE = WEDDING_HERO_SLIDES[0].src;
const TITLE = "Wedding Decoration Hire Toowoomba | Momentz Events";
const DESCRIPTION =
  "Hire wedding decorations in Toowoomba — arches, backdrops & florals for Garden City and Darling Downs weddings. Get a free quote from Momentz Events today!";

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
  { name: "Wedding Decoration Hire", path: "/services/wedding-decoration/brisbane" },
  { name: "Toowoomba", path: PATH },
];

const FAQS = [
  {
    question: "Do you deliver wedding decoration hire to Toowoomba?",
    answer:
      "Yes — we deliver, set up and pack down wedding decoration hire across Toowoomba and the Darling Downs. Let us know your venue when you enquire and we'll confirm logistics.",
  },
  {
    question: "What wedding decoration hire items travel to Toowoomba?",
    answer:
      "Our full range is available, including walkway arches, floral walls, acrylic and gold backdrops, plinths, chair sashes and reception lighting.",
  },
  {
    question: "Can you style a garden-style wedding in Toowoomba?",
    answer:
      "Yes — Toowoomba's reputation as the Garden City pairs well with our floral walls and natural-toned backdrops. Tell us your venue and colour palette and we'll recommend the right pieces.",
  },
  {
    question: "How far in advance should I book for a Toowoomba wedding?",
    answer:
      "We recommend enquiring 6–8 weeks ahead for weekend dates, particularly during the Carnival of Flowers season, though we'll always try to help with shorter notice where possible.",
  },
  {
    question: "Can you coordinate with my Toowoomba venue or planner?",
    answer:
      "Yes. Give us your venue or planner's contact details when you enquire and we can arrange access and setup times with them directly.",
  },
  {
    question: "Can I use candelabras at a Toowoomba hall or church?",
    answer:
      "It depends on the venue's rules about open flame. Check with the venue first, and we can suggest alternatives such as fairy lights if candles are not allowed.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Wedding Decoration Hire",
    description: DESCRIPTION,
    areaServed: ["Toowoomba"],
    image: HERO_IMAGE,
    breadcrumbs: BREADCRUMBS,
    faqs: FAQS,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicePageTemplate
        breadcrumbs={BREADCRUMBS}
        eyebrow="WEDDING DECORATION HIRE · TOOWOOMBA"
        headlineMain="Wedding Decoration Hire in"
        headlineAccent="Toowoomba"
        directAnswer="Momentz Events delivers wedding decoration hire to Toowoomba and the Darling Downs — walkway arches, floral walls, backdrops and reception styling suited to the Garden City's venues. We deliver, set up and pack down so your day runs smoothly."
        heroImageSrc={HERO_IMAGE}
        heroSlides={WEDDING_HERO_SLIDES}
        heroImageAlt="Wedding decoration hire in Toowoomba — real event styling by Momentz Events"
        trustPoints={[
          "Delivery & setup across Toowoomba & the Darling Downs",
          "Garden-style ceremony experience",
          "Arches, backdrops, florals & lighting all in stock",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our hire inventory, delivered to your Toowoomba venue."
        includedItems={[
          {
            name: "Walkway Arch with Lights",
            description: "A lit archway for a striking ceremony aisle or grand entrance.",
            href: hireHref(HIRE_ITEMS.WALKWAY_ARCH.slug),
            image: HIRE_ITEMS.WALKWAY_ARCH.image,
          },
          {
            name: "Artificial Rose Flower Wall",
            description: "A lush floral wall backdrop, well suited to Garden City venues.",
            href: hireHref(HIRE_ITEMS.ARTIFICIAL_ROSE_FLOWER_WALL.slug),
            image: HIRE_ITEMS.ARTIFICIAL_ROSE_FLOWER_WALL.image,
          },
          {
            name: "Gold Heart Backdrop",
            description: "A romantic gold arch backdrop for ceremony or photo styling.",
            href: hireHref(HIRE_ITEMS.GOLD_HEART_ARCH.slug),
            image: HIRE_ITEMS.GOLD_HEART_ARCH.image,
          },
          {
            name: "Golden Plinths",
            description: "A set of gold plinths for florals, cake or signage.",
            href: hireHref(HIRE_ITEMS.GOLD_PLINTHS_SET.slug),
            image: HIRE_ITEMS.GOLD_PLINTHS_SET.image,
          },
          {
            name: "Chair Sashes & Bands",
            description: "Coordinated chair sashes to tie your ceremony seating together.",
            href: hireHref(HIRE_ITEMS.CHAIR_SASH.slug),
            image: HIRE_ITEMS.CHAIR_SASH.image,
          },
          {
            name: "Golden Candle Holder",
            description: "A gold candelabra for reception table centrepieces.",
            href: hireHref(HIRE_ITEMS.GOLD_CANDELABRA.slug),
            image: HIRE_ITEMS.GOLD_CANDELABRA.image,
          },
        ]}
        contentTitleMain="Planning Guide:"
        contentTitleAccent="Toowoomba Weddings"
        contentSections={[
          {
            heading: "Wedding decorations for Toowoomba",
            body: (
              <>
                <p>
                  Momentz Events delivers wedding decoration hire to Toowoomba from our base in Annerley, Brisbane. You choose from the hire catalogue and we deliver, set up and pack down at your venue. Toowoomba sits west of Brisbane up the range, so we plan the travel and setup schedule with you ahead of the day.
                </p>
                <p>
                  We confirm the delivery fee for your venue and date in your quote.
                </p>
              </>
            ),
          },
          {
            heading: "Gardens, halls and rural properties",
            body: (
              <>
                <p>
                  Toowoomba weddings are often held in gardens, halls, churches and on rural properties. A <Link href="/hire/gold-wedding-arbour-hire-brisbane" className="underline">golden wedding arbour</Link> with mirrored panels and sheer white drapery makes a ceremony focal point on a lawn, while the <Link href="/hire/artificial-flower-runner-hire-brisbane" className="underline">artificial flower runner</Link> lines an aisle.
                </p>
                <p>
                  If your ceremony is in a church, pieces for the reception hall, such as backdrops and plinths, can do most of the styling.
                </p>
              </>
            ),
          },
          {
            heading: "Evenings can turn cool",
            body: (
              <>
                <p>
                  Evenings in Toowoomba can be cooler than Brisbane, so plan your reception for comfort as well as looks. <Link href="/hire/fairy-lights-hire-brisbane" className="underline">Fairy lights</Link> and <Link href="/hire/gold-candelabra-hire-brisbane" className="underline">candelabras</Link> add warmth to an indoor hall, and a <Link href="/hire/pedestal-fan-hire-brisbane" className="underline">pedestal fan</Link> is available if your venue gets hot instead.
                </p>
                <p>
                  Add the <Link href="/hire/mr-and-mrs-neon-sign-hire-brisbane" className="underline">Mr & Mrs neon sign</Link> for a photo corner, and <Link href="/hire/gold-plinths-set-hire-brisbane" className="underline">gold plinths</Link> for florals or the cake.
                </p>
              </>
            ),
          },
          {
            heading: "Booking a Toowoomba wedding",
            body: (
              <>
                <p>
                  Send us your date, venue and the pieces you like for a free, no-obligation quote, usually within 24 hours. Weekend dates book out, so enquire 6 to 8 weeks ahead where possible. Our guide to <Link href="/blog/wedding-event-decoration-hire-toowoomba" className="underline">wedding and event decoration hire in Toowoomba</Link> has more detail.
                </p>
                <p>
                  You can also see our <Link href="/services/birthday-decoration/toowoomba" className="underline">Toowoomba birthday decorations</Link> or the <Link href="/services/wedding-decoration/brisbane" className="underline">Brisbane wedding decorations</Link> page for the full list of pieces.
                </p>
              </>
            ),
          },
          {
            heading: "What to plan for in Toowoomba",
            body: (
              <>
                <p>
                  Because Toowoomba is further from Brisbane, we plan your delivery and setup window carefully and agree it with you in advance. We suggest finalising your hire list early so that we can schedule delivery around your ceremony time and confirm anything that needs to travel with us.
                </p>
                <p>
                  Check your venue's rules before the day. Halls, churches and gardens may have limits on setup access, hanging or fixing items, and open flame, which affects candelabras. Tell us what applies and we will suggest alternatives such as fairy lights.
                </p>
                <p>
                  If you are travelling from out of town for the wedding, we can coordinate with your venue contact or planner so that everything is ready when you arrive.
                </p>
              </>
            ),
          },
        ]}
        whyTitleMain="Why Choose"
        whyTitleAccent="Momentz Events"
        whyPoints={[
          {
            title: "We Travel to You",
            description: "Full delivery, setup and pack-down across Toowoomba and the Darling Downs.",
          },
          {
            title: "Garden City Styling",
            description: "Floral and natural-toned pieces that suit Toowoomba's garden-style venues.",
          },
          {
            title: "Flexible Packages",
            description: "Hire individual pieces or a full styling set for ceremony and reception.",
          },
          {
            title: "Easy Online Enquiry",
            description: "Tell us your venue and date and we'll reply within 24 hours.",
          },
        ]}
        faqs={FAQS}
        finalCtaHeadline="Planning a Toowoomba Wedding?"
        finalCtaText="Get in touch for a free, no-obligation quote on wedding decoration hire delivered to your Toowoomba venue."
        relatedPages={[
          { label: "Wedding Decoration Hire Brisbane", href: "/services/wedding-decoration/brisbane" },
          { label: "Wedding Decoration Hire Gold Coast", href: "/services/wedding-decoration/gold-coast" },
          { label: "Event Decoration Hire — Gold Coast, Sunshine Coast & Toowoomba", href: "/services/regional-qld" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
