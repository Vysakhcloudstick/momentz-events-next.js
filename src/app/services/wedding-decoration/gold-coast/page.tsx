import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, WEDDING_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/wedding-decoration/gold-coast";
const HERO_IMAGE = WEDDING_HERO_SLIDES[0].src;
const TITLE = "Wedding Decoration Hire Gold Coast | Momentz Events";
const DESCRIPTION =
  "Wedding decorations on the Gold Coast: arches, backdrops, florals and chair sashes for beachside or hinterland weddings. Free quote.";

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
  { name: "Gold Coast", path: PATH },
];

const FAQS = [
  {
    question: "Do you deliver wedding decoration hire to the Gold Coast?",
    answer:
      "Yes — we deliver, set up and pack down wedding decoration hire across the Gold Coast, from beachside ceremonies to hinterland venues. Let us know your venue when you enquire and we'll confirm logistics.",
  },
  {
    question: "What wedding decoration hire items can I get on the Gold Coast?",
    answer:
      "Our full range travels to the Gold Coast, including walkway arches, floral walls, acrylic and gold backdrops, plinths, chair sashes and reception lighting like our Mr & Mrs neon sign.",
  },
  {
    question: "Can you style a beachside ceremony?",
    answer:
      "Yes — our arches and floral walls work well as a freestanding ceremony backdrop for beach or lawn settings, and we can advise on wind-safe setup for exposed Gold Coast locations.",
  },
  {
    question: "How far in advance should I book for a Gold Coast wedding?",
    answer:
      "We recommend enquiring 6–8 weeks ahead for weekend dates, though we'll always try to help with shorter notice where our inventory and delivery schedule allow.",
  },
  {
    question: "Can you set up at an apartment or resort venue on the Gold Coast?",
    answer:
      "Yes, as long as the venue allows it. Tell us about loading access, lifts and setup times when you enquire so we can plan how the pieces come in.",
  },
  {
    question: "Can pieces move between a Gold Coast ceremony and reception?",
    answer:
      "Often, yes. Tell us both addresses and the timing, and we will confirm whether we can move pieces between them.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Wedding Decoration Hire",
    description: DESCRIPTION,
    areaServed: ["Gold Coast"],
    image: HERO_IMAGE,
    breadcrumbs: BREADCRUMBS,
    faqs: FAQS,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicePageTemplate
        breadcrumbs={BREADCRUMBS}
        eyebrow="WEDDING DECORATION HIRE · GOLD COAST"
        headlineMain="Wedding Decoration Hire on the"
        headlineAccent="Gold Coast"
        directAnswer="Momentz Events delivers wedding decoration hire across the Gold Coast — walkway arches, floral walls, backdrops and reception styling for beachside, hinterland and garden venues. We deliver, set up and can advise on wind-safe styling for exposed coastal locations."
        heroImageSrc={HERO_IMAGE}
        heroSlides={WEDDING_HERO_SLIDES}
        heroImageAlt="Wedding decoration hire on the Gold Coast — real event styling by Momentz Events"
        trustPoints={[
          "Delivery & setup across the Gold Coast",
          "Beachside, hinterland & garden venue experience",
          "Arches, backdrops, florals & lighting all in stock",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our hire inventory, delivered to your Gold Coast venue."
        includedItems={[
          {
            name: "Walkway Arch with Lights",
            description: "A lit archway for a striking ceremony aisle or grand entrance.",
            href: hireHref(HIRE_ITEMS.WALKWAY_ARCH.slug),
            image: HIRE_ITEMS.WALKWAY_ARCH.image,
          },
          {
            name: "Artificial Rose Flower Wall",
            description: "A lush floral wall backdrop, ideal for beach or garden ceremonies.",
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
            name: "Chair Sashes & Bands",
            description: "Coordinated chair sashes to tie your ceremony seating together.",
            href: hireHref(HIRE_ITEMS.CHAIR_SASH.slug),
            image: HIRE_ITEMS.CHAIR_SASH.image,
          },
          {
            name: "Wedding Chair",
            description: "An elegant loveseat-style chair for the bridal table or ceremony.",
            href: hireHref(HIRE_ITEMS.WEDDING_LOVESEAT_CHAIR.slug),
            image: HIRE_ITEMS.WEDDING_LOVESEAT_CHAIR.image,
          },
          {
            name: "Golden Candle Holder",
            description: "A gold candelabra for reception table centrepieces.",
            href: hireHref(HIRE_ITEMS.GOLD_CANDELABRA.slug),
            image: HIRE_ITEMS.GOLD_CANDELABRA.image,
          },
        ]}
        contentTitleMain="Planning Guide:"
        contentTitleAccent="Gold Coast Weddings"
        contentSections={[
          {
            heading: "Wedding decorations delivered to the Gold Coast",
            body: (
              <>
                <p>
                  Momentz Events is based in Annerley, Brisbane, and delivers wedding decoration hire to the Gold Coast. You choose the pieces from our hire catalogue, and we deliver, set up and pack down at your venue. The Gold Coast is about an hour south of Brisbane by road, so we plan delivery and setup times around your ceremony rather than the other way round.
                </p>
                <p>
                  Delivery fees depend on your venue and date, so we confirm them in your quote instead of publishing a flat figure.
                </p>
              </>
            ),
          },
          {
            heading: "Beachside, lawn and hinterland ceremonies",
            body: (
              <>
                <p>
                  Gold Coast weddings range from beachfront ceremonies to lawns, resorts and hinterland properties. Freestanding pieces such as the <Link href="/hire/walkway-arch-hire-brisbane" className="underline">walkway arch with lights</Link> and the <Link href="/hire/artificial-rose-flower-wall-hire-brisbane" className="underline">artificial rose flower wall</Link> suit open-air settings, and we can advise on wind-safe setup where your site is exposed.
                </p>
                <p>
                  Artificial flowers also stay looking the same in coastal humidity and sun, which helps if your ceremony is outdoors.
                </p>
              </>
            ),
          },
          {
            heading: "Reception pieces that travel well",
            body: (
              <>
                <p>
                  For the reception, the <Link href="/hire/acrylic-gold-backdrop-hire-brisbane" className="underline">acrylic gold backdrop</Link> and <Link href="/hire/gold-plinths-set-hire-brisbane" className="underline">gold plinths</Link> suit a head table or dessert display, and a <Link href="/hire/mr-and-mrs-neon-sign-hire-brisbane" className="underline">Mr & Mrs neon sign</Link> gives guests a photo moment once the light fades. Dress the guest chairs with <Link href="/hire/chair-sash-hire-brisbane" className="underline">chair sashes</Link>.
                </p>
                <p>
                  See the full <Link href="/services/wedding-decoration/brisbane" className="underline">Brisbane wedding decorations</Link> page for the complete list.
                </p>
              </>
            ),
          },
          {
            heading: "Booking a Gold Coast wedding",
            body: (
              <>
                <p>
                  Send us your date, venue and the pieces you like. We reply with a free, no-obligation quote, usually within 24 hours. Weekend dates book out, so we recommend enquiring 6 to 8 weeks ahead where you can.
                </p>
                <p>
                  Hosting a birthday or party on the Gold Coast as well? See our <Link href="/services/birthday-decoration/gold-coast" className="underline">Gold Coast birthday decorations</Link> page, or read our guide to <Link href="/blog/gold-coast-event-decoration-hire-delivery-setup" className="underline">Gold Coast event decoration hire delivery and setup</Link>.
                </p>
              </>
            ),
          },
          {
            heading: "Delivery day on the Gold Coast",
            body: (
              <>
                <p>
                  On the day, we agree an arrival time with you and your venue, set up your pieces where you want them, and return afterwards to pack down. Coastal venues can have limited access for vehicles, lifts and stairs, so tell us about parking, loading areas and any restrictions when you enquire. That lets us plan how the arch, backdrops and plinths will come in.
                </p>
                <p>
                  If your ceremony and reception are in different places along the coast, tell us both addresses. We can often plan to move pieces between them, subject to timing and what is hired.
                </p>
                <p>
                  Ask us about a site visit or video call if you are unsure how a piece will look in your space. We would rather talk through the setup beforehand than adjust it on the day.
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
            description: "Full delivery, setup and pack-down across the Gold Coast, from the coast to the hinterland.",
          },
          {
            title: "Coastal-Ready Styling",
            description: "Advice on wind-safe arch and backdrop setup for exposed beach and outdoor venues.",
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
        finalCtaHeadline="Planning a Gold Coast Wedding?"
        finalCtaText="Get in touch for a free, no-obligation quote on wedding decoration hire delivered to your Gold Coast venue."
        relatedPages={[
          { label: "Wedding Decoration Hire Brisbane", href: "/services/wedding-decoration/brisbane" },
          { label: "Wedding Decoration Hire Sunshine Coast", href: "/services/wedding-decoration/sunshine-coast" },
          { label: "Event Decoration Hire — Gold Coast, Sunshine Coast & Toowoomba", href: "/services/regional-qld" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
