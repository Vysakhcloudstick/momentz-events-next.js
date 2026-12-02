import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, WEDDING_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/wedding-decoration/sunshine-coast";
const HERO_IMAGE = WEDDING_HERO_SLIDES[0].src;
const TITLE = "Wedding Decoration Hire Sunshine Coast | Momentz Events";
const DESCRIPTION =
  "Hire wedding decorations on the Sunshine Coast — arches, backdrops & florals for coastal and hinterland weddings. Get a free quote from Momentz Events!";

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
  { name: "Sunshine Coast", path: PATH },
];

const FAQS = [
  {
    question: "Do you deliver wedding decoration hire to the Sunshine Coast?",
    answer:
      "Yes — we deliver, set up and pack down wedding decoration hire across the Sunshine Coast, from beach and hinterland ceremonies to reception venues. Let us know your venue when you enquire.",
  },
  {
    question: "What wedding decoration hire items travel to the Sunshine Coast?",
    answer:
      "Our full range is available, including walkway arches, floral walls, acrylic and gold backdrops, plinths, chair sashes and reception lighting.",
  },
  {
    question: "Can you style a hinterland or rainforest-style wedding?",
    answer:
      "Yes — our floral walls and natural-toned backdrops suit garden and hinterland settings well. Tell us your venue and colour palette and we'll recommend pieces that fit.",
  },
  {
    question: "How far in advance should I book for a Sunshine Coast wedding?",
    answer:
      "We recommend enquiring 6–8 weeks ahead for weekend dates, though we'll always try to help with shorter notice where our schedule allows.",
  },
  {
    question: "Can you style a wedding at a hinterland or acreage property?",
    answer:
      "Yes. Tell us about access, ground surface and power when you enquire and we will recommend pieces and a setup that suit the property.",
  },
  {
    question: "What if it rains on my outdoor Sunshine Coast ceremony?",
    answer:
      "Talk to us about a wet-weather plan before the day. Many of our arches and backdrops can be set up indoors instead, subject to your venue's space.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Wedding Decoration Hire",
    description: DESCRIPTION,
    areaServed: ["Sunshine Coast"],
    image: HERO_IMAGE,
    breadcrumbs: BREADCRUMBS,
    faqs: FAQS,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicePageTemplate
        breadcrumbs={BREADCRUMBS}
        eyebrow="WEDDING DECORATION HIRE · SUNSHINE COAST"
        headlineMain="Wedding Decoration Hire on the"
        headlineAccent="Sunshine Coast"
        directAnswer="Momentz Events delivers wedding decoration hire across the Sunshine Coast — walkway arches, floral walls, backdrops and reception styling for beach, hinterland and garden venues. We deliver, set up and pack down so your day runs smoothly."
        heroImageSrc={HERO_IMAGE}
        heroSlides={WEDDING_HERO_SLIDES}
        heroImageAlt="Wedding decoration hire on the Sunshine Coast — real event styling by Momentz Events"
        trustPoints={[
          "Delivery & setup across the Sunshine Coast",
          "Beach, hinterland & garden venue experience",
          "Arches, backdrops, florals & lighting all in stock",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our hire inventory, delivered to your Sunshine Coast venue."
        includedItems={[
          {
            name: "Walkway Arch with Lights",
            description: "A lit archway for a striking ceremony aisle or grand entrance.",
            href: hireHref(HIRE_ITEMS.WALKWAY_ARCH.slug),
            image: HIRE_ITEMS.WALKWAY_ARCH.image,
          },
          {
            name: "Artificial Rose Flower Wall",
            description: "A lush floral wall, ideal for garden or hinterland ceremonies.",
            href: hireHref(HIRE_ITEMS.ARTIFICIAL_ROSE_FLOWER_WALL.slug),
            image: HIRE_ITEMS.ARTIFICIAL_ROSE_FLOWER_WALL.image,
          },
          {
            name: "White Acrylic Arch Backdrop",
            description: "A modern, elegant arch backdrop for ceremony or photo styling.",
            href: hireHref(HIRE_ITEMS.WHITE_ACRYLIC_ARCH_BACKDROP.slug),
            image: HIRE_ITEMS.WHITE_ACRYLIC_ARCH_BACKDROP.image,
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
            name: "Mr & Mrs Neon Sign",
            description: "A charming LED neon sign as a reception photo feature.",
            href: hireHref(HIRE_ITEMS.MR_AND_MRS_NEON_SIGN.slug),
            image: HIRE_ITEMS.MR_AND_MRS_NEON_SIGN.image,
          },
        ]}
        contentTitleMain="Planning Guide:"
        contentTitleAccent="Sunshine Coast Weddings"
        contentSections={[
          {
            heading: "Wedding decoration hire for the Sunshine Coast",
            body: (
              <>
                <p>
                  Momentz Events delivers wedding decoration hire from our Annerley base to the Sunshine Coast, which is roughly a drive north of Brisbane. You pick the pieces, and we deliver, set up and pack down at your venue so your ceremony and reception are styled before guests arrive.
                </p>
                <p>
                  Because the trip is longer than a Brisbane delivery, we plan the schedule with you in advance and confirm the delivery fee for your venue and date in your quote.
                </p>
              </>
            ),
          },
          {
            heading: "Coastal and hinterland settings",
            body: (
              <>
                <p>
                  Sunshine Coast weddings are often held by the beach, in gardens, or on hinterland properties. A freestanding <Link href="/hire/white-acrylic-arch-backdrop-hire-brisbane" className="underline">white acrylic arch backdrop</Link> gives a clean, modern frame in front of the ocean or the bush, while the <Link href="/hire/golden-circle-arch-backdrop-hire-brisbane" className="underline">golden circle arch backdrop</Link> suits a more glamorous look.
                </p>
                <p>
                  Outdoor ceremonies need a plan for wind and sun. Tell us about your site and we will suggest pieces and a setup that suit it.
                </p>
              </>
            ),
          },
          {
            heading: "Styling the reception",
            body: (
              <>
                <p>
                  Pair the <Link href="/hire/gold-heart-arch-hire-brisbane" className="underline">gold heart arch</Link> or <Link href="/hire/acrylic-gold-backdrop-hire-brisbane" className="underline">acrylic gold backdrop</Link> with <Link href="/hire/gold-candelabra-hire-brisbane" className="underline">gold candelabras</Link> for the head table, and add <Link href="/hire/fairy-lights-hire-brisbane" className="underline">fairy lights</Link> for warmth in the evening. The <Link href="/hire/wedding-loveseat-chair-hire-brisbane" className="underline">wedding loveseat chair</Link> gives the couple a seat for photos.
                </p>
                <p>
                  Our <Link href="/blog/wedding-decoration-hire-sunshine-coast-guide" className="underline">Sunshine Coast wedding decoration hire guide</Link> covers more ideas and planning tips.
                </p>
              </>
            ),
          },
          {
            heading: "Planning your Sunshine Coast wedding",
            body: (
              <>
                <p>
                  Send your date, venue and wish list for a free, no-obligation quote, usually within 24 hours. Weekend dates book out, so enquire 6 to 8 weeks ahead where possible.
                </p>
                <p>
                  For other occasions, see our <Link href="/services/birthday-decoration/sunshine-coast" className="underline">Sunshine Coast birthday decorations</Link>, or browse <Link href="/services/wedding-decoration/brisbane" className="underline">wedding decorations in Brisbane</Link> for the full range.
                </p>
              </>
            ),
          },
          {
            heading: "Logistics for the Sunshine Coast",
            body: (
              <>
                <p>
                  Weddings on the Sunshine Coast are often spread between a ceremony site and a reception venue, sometimes a drive apart. Tell us both locations and the timing between them and we will confirm how we deliver, set up and, where it works, move pieces between sites.
                </p>
                <p>
                  Hinterland and acreage venues can have long driveways, grass or gravel access and no power near the ceremony area. Let us know the access, ground surface and power situation so that we can recommend pieces that stand firmly and lighting that suits the site.
                </p>
                <p>
                  Plan some flexibility around weather. If your ceremony is outdoors, ask us about a backup plan for indoor styling, since the same arch and backdrop can often be set up inside.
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
            description: "Full delivery, setup and pack-down across the Sunshine Coast, coast to hinterland.",
          },
          {
            title: "Garden & Coastal Styling",
            description: "Floral and natural-toned pieces suited to Sunshine Coast venue styles.",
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
        finalCtaHeadline="Planning a Sunshine Coast Wedding?"
        finalCtaText="Get in touch for a free, no-obligation quote on wedding decoration hire delivered to your Sunshine Coast venue."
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
