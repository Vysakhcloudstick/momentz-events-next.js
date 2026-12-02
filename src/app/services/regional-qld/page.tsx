import { Metadata } from "next";
import Link from "next/link";
import LocationHubTemplate from "@/components/service-pages/LocationHubTemplate";
import { buildServicePageJsonLd, HOLY_COMMUNION_HERO_SLIDES, ANNIVERSARY_HERO_IMAGE, ANNIVERSARY_HERO_ALT, GRADUATION_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/regional-qld";
// Real Holy Communion + Anniversary photos, plus one general stage-styling photo
// representing Graduation (no dedicated graduation photo exists yet).
const REGIONAL_HERO_SLIDES = [
  ...HOLY_COMMUNION_HERO_SLIDES,
  { src: ANNIVERSARY_HERO_IMAGE, alt: ANNIVERSARY_HERO_ALT },
  GRADUATION_HERO_SLIDES[1],
];
const HERO_IMAGE = REGIONAL_HERO_SLIDES[0].src;
const TITLE = "Event Decoration Hire Gold Coast, Sunshine Coast, Toowoomba";
const DESCRIPTION =
  "Event decoration hire on the Gold Coast, Sunshine Coast and Toowoomba: communion, graduation and anniversary styling. Free quote.";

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
  { name: "Gold Coast, Sunshine Coast & Toowoomba", path: PATH },
];

const FAQS = [
  {
    question: "Do you deliver event decoration hire to the Gold Coast, Sunshine Coast and Toowoomba?",
    answer:
      "Yes — we deliver, set up and pack down decoration hire across the Gold Coast, Sunshine Coast and Toowoomba (including the Darling Downs) for Holy Communion, graduation, anniversary and other celebrations. Let us know your suburb and event type when you enquire.",
  },
  {
    question: "Do you offer wedding and birthday decoration hire in these areas too?",
    answer:
      "Yes — we have dedicated Wedding and Birthday Decoration Hire pages for the Gold Coast, Sunshine Coast and Toowoomba specifically, linked below.",
  },
  {
    question: "How far ahead should I book for an event in one of these regions?",
    answer:
      "We recommend enquiring 2–4 weeks ahead where possible, though we'll always try to help with shorter notice where our inventory and delivery schedule allow.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Event Decoration Hire",
    description: DESCRIPTION,
    areaServed: ["Gold Coast", "Sunshine Coast", "Toowoomba"],
    image: HERO_IMAGE,
    breadcrumbs: BREADCRUMBS,
    faqs: FAQS,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LocationHubTemplate
        breadcrumbs={BREADCRUMBS}
        eyebrow="EVENT DECORATION HIRE · GOLD COAST · SUNSHINE COAST · TOOWOOMBA"
        headlineMain="Event Decoration Hire Across"
        headlineAccent="South East & Southern QLD"
        directAnswer="Momentz Events delivers decoration hire across the Gold Coast, Sunshine Coast and Toowoomba for Holy Communion, graduation and anniversary celebrations — real backdrops, plinths and florals from our own inventory, delivered and set up at your venue."
        heroImageSrc={HERO_IMAGE}
        heroImageAlt={REGIONAL_HERO_SLIDES[0].alt}
        heroSlides={REGIONAL_HERO_SLIDES}
        trustPoints={[
          "Delivery & setup across the Gold Coast, Sunshine Coast & Toowoomba",
          "Real backdrops, plinths & florals in stock",
          "Also see our Wedding & Birthday pages for each region",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        subServices={[
          {
            id: "holy-communion",
            name: "Holy Communion Decoration Hire",
            description:
              "Backdrops, plinths and florals to style a Holy Communion celebration across the Gold Coast, Sunshine Coast and Toowoomba, delivered and set up at your venue.",
            ctaHref: "/contact",
            ctaLabel: "Enquire About Holy Communion Styling",
            items: [
              {
                name: "Baptism Backdrop",
                description: "A soft, reverent backdrop suited to religious ceremonies.",
                href: hireHref(HIRE_ITEMS.BAPTISM_BACKDROP.slug),
                image: HIRE_ITEMS.BAPTISM_BACKDROP.image,
              },
              {
                name: "God Bless Eucalyptus Backdrop",
                description: "A natural greenery backdrop with a 'God Bless' feature.",
                href: hireHref(HIRE_ITEMS.GOD_BLESS_EUCALYPTUS_BACKDROP.slug),
                image: HIRE_ITEMS.GOD_BLESS_EUCALYPTUS_BACKDROP.image,
              },
              {
                name: "God Bless Blue Floral Backdrop",
                description: "A blue floral 'God Bless' backdrop for a soft, celebratory feel.",
                href: hireHref(HIRE_ITEMS.GOD_BLESS_BLUE_FLORAL_BACKDROP.slug),
                image: HIRE_ITEMS.GOD_BLESS_BLUE_FLORAL_BACKDROP.image,
              },
              {
                name: "White Plinths",
                description: "A clean, high-gloss set of three plinths for cakes or keepsakes.",
                href: hireHref(HIRE_ITEMS.WHITE_PLINTH.slug),
                image: HIRE_ITEMS.WHITE_PLINTH.image,
              },
              {
                name: "White Round Tablecloth",
                description: "A crisp, full-drop tablecloth for a classic reception table finish.",
                href: hireHref(HIRE_ITEMS.WHITE_ROUND_TABLECLOTH.slug),
                image: HIRE_ITEMS.WHITE_ROUND_TABLECLOTH.image,
              },
              {
                name: "Flower Wreath",
                description: "An elegant artificial flower wreath for framing a table or entrance.",
                href: hireHref(HIRE_ITEMS.FLOWER_WREATH.slug),
                image: HIRE_ITEMS.FLOWER_WREATH.image,
              },
            ],
          },
          {
            id: "graduation",
            name: "Graduation Decoration Hire",
            description:
              "Elegant backdrops, plinths and lighting to style a graduation celebration or photo area across the Gold Coast, Sunshine Coast and Toowoomba.",
            ctaHref: "/contact",
            ctaLabel: "Enquire About Graduation Styling",
            items: [
              {
                name: "White Round Backdrop",
                description: "A clean, neutral backdrop that suits any graduation colour scheme.",
                href: hireHref(HIRE_ITEMS.WHITE_ROUND_BACKDROP.slug),
                image: HIRE_ITEMS.WHITE_ROUND_BACKDROP.image,
              },
              {
                name: "Marquee Number Lights",
                description: "Light up the graduation year as a striking photo feature.",
                href: hireHref(HIRE_ITEMS.MARQUEE_NUMBER_LIGHTS.slug),
                image: HIRE_ITEMS.MARQUEE_NUMBER_LIGHTS.image,
              },
              {
                name: "Fairy Lights",
                description: "Soft ambient lighting to brighten an after-party or photo corner.",
                href: hireHref(HIRE_ITEMS.FAIRY_LIGHTS.slug),
                image: HIRE_ITEMS.FAIRY_LIGHTS.image,
              },
              {
                name: "Golden Welcome Sign",
                description: "A stylish welcome sign stand to greet guests at the celebration.",
                href: hireHref(HIRE_ITEMS.GOLD_WELCOME_SIGN_STAND.slug),
                image: HIRE_ITEMS.GOLD_WELCOME_SIGN_STAND.image,
              },
              {
                name: "Golden Plinths",
                description: "A set of gold plinths for displaying gifts, flowers or a cake.",
                href: hireHref(HIRE_ITEMS.GOLD_PLINTHS_SET.slug),
                image: HIRE_ITEMS.GOLD_PLINTHS_SET.image,
              },
              {
                name: "Red Carpet",
                description: "Roll out a grand entrance for graduation photos.",
                href: hireHref(HIRE_ITEMS.RED_CARPET.slug),
                image: HIRE_ITEMS.RED_CARPET.image,
              },
            ],
          },
          {
            id: "anniversary",
            name: "Anniversary Decoration Hire",
            description:
              "Gold candelabras, elegant backdrops and plinths to style a romantic dinner or milestone anniversary across the Gold Coast, Sunshine Coast and Toowoomba.",
            ctaHref: "/contact",
            ctaLabel: "Enquire About Anniversary Styling",
            items: [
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
                description: "A refined gold backdrop for an elegant evening celebration.",
                href: hireHref(HIRE_ITEMS.ACRYLIC_GOLD_BACKDROP.slug),
                image: HIRE_ITEMS.ACRYLIC_GOLD_BACKDROP.image,
              },
              {
                name: "Golden Plinths",
                description: "A set of gold plinths for displaying flowers or keepsakes.",
                href: hireHref(HIRE_ITEMS.GOLD_PLINTHS_SET.slug),
                image: HIRE_ITEMS.GOLD_PLINTHS_SET.image,
              },
              {
                name: "Red Carpet",
                description: "Roll out a grand entrance for a milestone anniversary evening.",
                href: hireHref(HIRE_ITEMS.RED_CARPET.slug),
                image: HIRE_ITEMS.RED_CARPET.image,
              },
            ],
          },
        ]}
        whyTitleMain="Why Choose"
        whyTitleAccent="Momentz Events"
        whyPoints={[
          { title: "We Travel to You", description: "Full delivery, setup and pack-down across the Gold Coast, Sunshine Coast and Toowoomba." },
          { title: "Genuine Local Stock", description: "Every piece is in our own inventory — no subcontracting." },
          { title: "Flexible Packages", description: "Hire a single piece or a full styling set for your celebration." },
          { title: "Easy Online Enquiry", description: "Tell us your date and vision and we'll reply within 24 hours." },
        ]}
        contentSections={[
          {
            heading: "How hire works outside Brisbane",
            body: (
              <>
                <p>
                  Momentz Events keeps its inventory at Annerley, Brisbane, and delivers to the Gold Coast, the Sunshine Coast and Toowoomba. The process is the same wherever you are: you choose pieces from the hire catalogue, send your date and address, and we reply with a quote that includes delivery for your venue.
                </p>
                <p>
                  Because regional runs take longer than a suburban delivery, we agree your setup window in advance and recommend finalising your hire list early. If you are unsure whether a piece will suit your space, send us a photo of the venue and we will talk it through.
                </p>
                <p>
                  Our regional customers often ask what to have ready before they enquire. A short list is enough: the
                  date, the town or suburb, whether the event is indoors or outdoors, roughly how many guests you expect,
                  and the two or three pieces you already like. From that we can tell you quickly what is available, how
                  setup would work and what to expect for delivery, then refine the list with you.
                </p>
              </>
            ),
          },
          {
            heading: "The three regions at a glance",
            body: (
              <>
                <p>
                  The Gold Coast, south of Brisbane, suits beachfront and resort celebrations as well as backyard parties; see our <Link href="/services/wedding-decoration/gold-coast" className="underline">Gold Coast wedding</Link> and <Link href="/services/birthday-decoration/gold-coast" className="underline">Gold Coast birthday</Link> pages.
                </p>
                <p>
                  The Sunshine Coast, north of Brisbane, combines beach and hinterland venues; see our <Link href="/services/wedding-decoration/sunshine-coast" className="underline">Sunshine Coast wedding</Link> and <Link href="/services/birthday-decoration/sunshine-coast" className="underline">Sunshine Coast birthday</Link> pages.
                </p>
                <p>
                  Toowoomba, west of Brisbane up the range, has gardens, halls and rural properties; see our <Link href="/services/wedding-decoration/toowoomba" className="underline">Toowoomba wedding</Link> and <Link href="/services/birthday-decoration/toowoomba" className="underline">Toowoomba birthday</Link> pages.
                </p>
              </>
            ),
          },
          {
            heading: "Holy Communion, graduation and anniversary in the regions",
            body: (
              <>
                <p>
                  This page covers the celebrations that do not have a separate regional page. Families across the three regions hire backdrops, plinths and linen for Holy Communions, set up photo corners for graduations, and style dinners and parties for anniversaries. The sections below list the pieces for each occasion.
                </p>
                <p>
                  Planning one of these in Brisbane instead? See our <Link href="/services/holy-communion-decoration/brisbane" className="underline">Holy Communion</Link>, <Link href="/services/graduation-decoration/brisbane" className="underline">graduation</Link> and <Link href="/services/anniversary-decoration/brisbane" className="underline">anniversary</Link> pages.
                </p>
              </>
            ),
          },
        ]}
        faqs={FAQS}
        finalCtaHeadline="Planning a Celebration on the Gold Coast, Sunshine Coast or in Toowoomba?"
        finalCtaText="Get in touch for a free, no-obligation quote on event decoration hire delivered to your venue."
        relatedPages={[
          { label: "Wedding Decoration Hire Gold Coast", href: "/services/wedding-decoration/gold-coast" },
          { label: "Wedding Decoration Hire Sunshine Coast", href: "/services/wedding-decoration/sunshine-coast" },
          { label: "Wedding Decoration Hire Toowoomba", href: "/services/wedding-decoration/toowoomba" },
          { label: "Birthday Decoration Hire Gold Coast", href: "/services/birthday-decoration/gold-coast" },
          { label: "Birthday Decoration Hire Sunshine Coast", href: "/services/birthday-decoration/sunshine-coast" },
          { label: "Birthday Decoration Hire Toowoomba", href: "/services/birthday-decoration/toowoomba" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
