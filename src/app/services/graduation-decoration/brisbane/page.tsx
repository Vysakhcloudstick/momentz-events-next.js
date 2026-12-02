import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, GRADUATION_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/graduation-decoration/brisbane";
const HERO_IMAGE = GRADUATION_HERO_SLIDES[0].src;
const TITLE = "Graduation Decoration Hire Brisbane | Momentz Events";
const DESCRIPTION =
  "Graduation party decorations in Brisbane: backdrops, plinths and marquee lights for photos. Delivery and setup. Free quote.";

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
  { name: "Graduation Decoration Hire", path: PATH },
];

const FAQS = [
  {
    question: "What graduation decoration hire items are available in Brisbane?",
    answer:
      "We hire elegant backdrops, gold plinths, marquee number lights (great for displaying the graduation year) and fairy lights, so you can style a photo area or after-party at home or a venue.",
  },
  {
    question: "Can I hire decorations for a graduation photo booth?",
    answer:
      "Yes — a plain backdrop paired with plinths and fairy lights makes an easy, photogenic setup for graduation photos. Let us know your space and we can suggest a combination.",
  },
  {
    question: "Do you deliver graduation decorations outside Brisbane?",
    answer:
      "Yes, we deliver and set up across Brisbane, Gold Coast, Sunshine Coast and Toowoomba. Mention your suburb when you enquire and we'll confirm delivery details.",
  },
  {
    question: "How early should I book graduation decoration hire?",
    answer:
      "Graduation season is busy in Brisbane, so we recommend booking 2–3 weeks ahead where you can, particularly around November–December and mid-year ceremonies.",
  },
  {
    question: "How much does graduation decoration hire cost in Brisbane?",
    answer:
      "Each item has its own hire price per day on its product page. Your total depends on the pieces you choose, your date and your delivery location, so contact us for a free, no-obligation quote.",
  },
  {
    question: "Can you spell out a year or number?",
    answer:
      "Yes. Our marquee number lights spell out numbers, which works for the graduation year or a class number. Check the product page for details and the hire price.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Graduation Decoration Hire",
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
        eyebrow="GRADUATION DECORATION HIRE · BRISBANE"
        headlineMain="Graduation Decoration Hire in"
        headlineAccent="Brisbane"
        directAnswer="Momentz Events supplies graduation decoration hire across Brisbane — elegant backdrops, gold plinths and marquee number lights to mark the year, perfect for photo areas and after-parties. Whether it's school, TAFE or university graduation, we'll help you style a celebration worth photographing."
        heroImageSrc={HERO_IMAGE}
        heroImageAlt={GRADUATION_HERO_SLIDES[0].alt}
        heroSlides={GRADUATION_HERO_SLIDES}
        trustPoints={[
          "Locally owned Brisbane event hire business",
          "Delivery & setup across Brisbane, Gold Coast, Sunshine Coast & Toowoomba",
          "Elegant backdrops, plinths & lighting in stock",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our Brisbane hire inventory, ready to style your graduation celebration."
        includedItems={[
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
            name: "Golden Plinths",
            description: "A set of gold plinths for displaying gifts, flowers or a cake.",
            href: hireHref(HIRE_ITEMS.GOLD_PLINTHS_SET.slug),
            image: HIRE_ITEMS.GOLD_PLINTHS_SET.image,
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
            name: "Red Carpet",
            description: "Roll out a grand entrance for graduation photos.",
            href: hireHref(HIRE_ITEMS.RED_CARPET.slug),
            image: HIRE_ITEMS.RED_CARPET.image,
          },
        ]}
        contentTitleMain="A Brisbane Guide to"
        contentTitleAccent="Graduation Styling"
        contentSections={[
          {
            heading: "Graduation decorations, hired by the piece",
            body: (
              <>
                <p>
                  Momentz Events hires out graduation decorations in Brisbane for school, university and college celebrations, whether you are hosting at home or in a hall. Style one photo corner or the whole room, and we deliver, set up and pack down.
                </p>
                <p>
                  You can add tables, chairs and linen from our <Link href="/hire" className="underline">party hire catalogue</Link> if you are hosting a larger group.
                </p>
              </>
            ),
          },
          {
            heading: "The photo corner",
            body: (
              <>
                <p>
                  Graduation photos matter. Put the graduate in front of the <Link href="/hire/white-round-backdrop-hire-brisbane" className="underline">white round backdrop</Link> and spell out the year or number with <Link href="/hire/marquee-number-lights-hire-brisbane" className="underline">marquee number lights</Link>. Add <Link href="/hire/fairy-lights-hire-brisbane" className="underline">fairy lights</Link> behind the backdrop for warm lighting in the evening.
                </p>
                <p>
                  A <Link href="/hire/red-carpet-hire-brisbane" className="underline">red carpet</Link> leading up to the photo corner makes the graduate's walk feel like an occasion.
                </p>
              </>
            ),
          },
          {
            heading: "Welcome and display pieces",
            body: (
              <>
                <p>
                  Greet guests with the <Link href="/hire/gold-welcome-sign-stand-hire-brisbane" className="underline">gold welcome sign stand</Link>, and use <Link href="/hire/gold-plinths-set-hire-brisbane" className="underline">gold plinths</Link> for the cake, a cap and gown display or framed photos.
                </p>
                <p>
                  If you want a neon accent, browse the <Link href="/hire/neon-signs" className="underline">neon sign hire</Link> category for signs that suit a party.
                </p>
              </>
            ),
          },
          {
            heading: "Planning and booking",
            body: (
              <>
                <p>
                  Graduation dates tend to cluster around the same few weekends, so enquire early. Send us your date, venue and guest numbers for a free, no-obligation quote, usually within 24 hours. Pricing depends on the pieces, your date and your delivery location.
                </p>
                <p>
                  Our <Link href="/blog/graduation-decoration-hire-checklist-brisbane" className="underline">graduation decoration hire checklist</Link> walks through what to book and when. We deliver across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba, and you can visit us at 41 Venner Road, Annerley QLD 4103 or call +61 411 392 930.
                </p>
              </>
            ),
          },
        ]}
        whyTitleMain="Why Choose"
        whyTitleAccent="Momentz Events"
        whyPoints={[
          {
            title: "Photo-Ready Styling",
            description: "Backdrops and lighting chosen specifically to look great in graduation photos.",
          },
          {
            title: "Flexible Packages",
            description: "Hire a single backdrop or a full setup — you choose what fits your space and budget.",
          },
          {
            title: "Delivery & Setup Available",
            description: "We can deliver, set up and pack down so you can focus on celebrating.",
          },
          {
            title: "Easy Online Enquiry",
            description: "Tell us your date and vision and we'll reply within 24 hours.",
          },
        ]}
        faqs={FAQS}
        finalCtaHeadline="Ready to Celebrate Their Big Achievement?"
        finalCtaText="Get in touch for a free, no-obligation quote on graduation decoration hire in Brisbane."
        relatedPages={[
          { label: "Holy Communion Decoration Hire Brisbane", href: "/services/holy-communion-decoration/brisbane" },
          { label: "Birthday Decoration Hire Brisbane", href: "/services/birthday-decoration/brisbane" },
          { label: "Anniversary Decoration Hire Brisbane", href: "/services/anniversary-decoration/brisbane" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
