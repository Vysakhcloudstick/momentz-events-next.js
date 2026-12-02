import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, HOLY_COMMUNION_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/holy-communion-decoration/brisbane";
const HERO_IMAGE = HOLY_COMMUNION_HERO_SLIDES[0].src;
const TITLE = "Holy Communion Decoration Hire Brisbane | Momentz Events";
const DESCRIPTION =
  "Hire elegant Holy Communion decorations in Brisbane, including backdrops, plinths and florals. Style your celebration with Momentz Events. Enquire today!";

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
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO_IMAGE],
  },
};

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Holy Communion Decoration Hire", path: PATH },
];

const FAQS = [
  {
    question: "How much does Holy Communion decoration hire cost in Brisbane?",
    answer:
      "Pricing depends on which items you choose — a backdrop, plinth or floral piece are each priced individually, so you can build a package to suit your budget. Tell us your vision through our enquiry form and we'll put together a quote.",
  },
  {
    question: "Do you deliver and set up Holy Communion decorations?",
    answer:
      "Yes, delivery and setup is available across Brisbane, Gold Coast, Sunshine Coast and Toowoomba. Let us know your venue and event time when you enquire and we'll confirm logistics with you.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "We recommend booking 2–4 weeks ahead where possible, especially during peak Communion season in Term 2 and Term 4, though we'll always try to accommodate shorter notice where our inventory allows.",
  },
  {
    question: "Can I use Holy Communion decorations for a baptism or christening too?",
    answer:
      "Yes — many of our backdrops and florals suit baptisms, christenings and family blessing celebrations as well. Let us know the occasion when you enquire and we'll recommend the right pieces.",
  },
  {
    question: "What do I need to hire for a Holy Communion party?",
    answer:
      "Most families hire a backdrop, a few plinths for the cake and sweets, and tablecloths for the guest tables. Tell us your guest numbers and venue and we will suggest a combination.",
  },
  {
    question: "Which backdrops are most popular for Holy Communions?",
    answer:
      "Our God Bless backdrops, in eucalyptus and blue floral designs, and the Baptism backdrop are the ones families most often choose. Each has its own photos and hire price on its product page.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Holy Communion Decoration Hire",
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
        eyebrow="HOLY COMMUNION DECORATION HIRE · BRISBANE"
        headlineMain="Holy Communion Decoration Hire in"
        headlineAccent="Brisbane"
        directAnswer="Momentz Events supplies Holy Communion decoration hire across Brisbane, including backdrops, plinths, florals and table styling for the celebration after the ceremony. Choose from our God Bless and Baptism-style backdrop designs, elegant white plinths and floral wreaths to style a beautiful celebration for family and friends."
        heroImageSrc={HERO_IMAGE}
        heroImageAlt={HOLY_COMMUNION_HERO_SLIDES[0].alt}
        heroSlides={HOLY_COMMUNION_HERO_SLIDES}
        trustPoints={[
          "Locally owned Brisbane event hire business",
          "Delivery & setup across Brisbane, Gold Coast, Sunshine Coast & Toowoomba",
          "Wide range of backdrops, plinths & florals in stock",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our Brisbane hire inventory, ready to style your Holy Communion celebration."
        includedItems={[
          {
            name: "Baptism Backdrop",
            description: "A soft, reverent backdrop suited to religious ceremonies and family blessings.",
            href: hireHref(HIRE_ITEMS.BAPTISM_BACKDROP.slug),
            image: HIRE_ITEMS.BAPTISM_BACKDROP.image,
          },
          {
            name: "God Bless Eucalyptus Backdrop",
            description: "A natural greenery backdrop with a 'God Bless' feature, ideal for the reception.",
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
            description: "A clean, high-gloss set of three plinths for cakes, florals or keepsakes.",
            href: hireHref(HIRE_ITEMS.WHITE_PLINTH.slug),
            image: HIRE_ITEMS.WHITE_PLINTH.image,
          },
          {
            name: "Flower Wreath",
            description: "An elegant artificial flower wreath, perfect for framing a table or entrance.",
            href: hireHref(HIRE_ITEMS.FLOWER_WREATH.slug),
            image: HIRE_ITEMS.FLOWER_WREATH.image,
          },
          {
            name: "White Round Tablecloth",
            description: "A crisp, full-drop tablecloth for a classic reception table finish.",
            href: hireHref(HIRE_ITEMS.WHITE_ROUND_TABLECLOTH.slug),
            image: HIRE_ITEMS.WHITE_ROUND_TABLECLOTH.image,
          },
        ]}
        contentTitleMain="A Brisbane Guide to"
        contentTitleAccent="Holy Communion Styling"
        contentSections={[
          {
            heading: "Holy Communion decorations, hired by the piece",
            body: (
              <>
                <p>
                  Momentz Events hires out Holy Communion decorations in Brisbane for family celebrations at home, in a hall or at a function centre. You can hire a single backdrop or style a whole celebration, and we deliver, set up and pack down so you can focus on the family.
                </p>
                <p>
                  Browse the full <Link href="/hire" className="underline">party hire catalogue</Link> for tables, chairs and linen that go with your styling.
                </p>
              </>
            ),
          },
          {
            heading: "Backdrops for the celebration",
            body: (
              <>
                <p>
                  The backdrop is the centrepiece of most Holy Communion celebrations. We hire the <Link href="/hire/god-bless-eucalyptus-backdrop-hire-brisbane" className="underline">God Bless eucalyptus backdrop</Link>, the <Link href="/hire/god-bless-blue-floral-backdrop-hire-brisbane" className="underline">God Bless blue floral backdrop</Link> and the <Link href="/hire/baptism-backdrop-hire-brisbane" className="underline">Baptism backdrop</Link>, which are popular for both Holy Communions and christenings.
                </p>
                <p>
                  Place the backdrop behind the main table or where the child will be photographed with family. Check the backdrop's page for its look and hire price.
                </p>
              </>
            ),
          },
          {
            heading: "Table styling and display pieces",
            body: (
              <>
                <p>
                  Set the cake and sweets on <Link href="/hire/white-plinth-hire-brisbane" className="underline">white plinths</Link> at different heights, and add a <Link href="/hire/flower-wreath-hire-brisbane" className="underline">flower wreath</Link> for a soft floral accent. Dress guest tables with <Link href="/hire/white-round-tablecloth-hire-brisbane" className="underline">white round tablecloths</Link> so the whole room looks consistent.
                </p>
                <p>
                  If your celebration is outdoors, a <Link href="/hire/gazebo-3x3-hire-brisbane" className="underline">3x3 gazebo</Link> gives shade over the food table.
                </p>
              </>
            ),
          },
          {
            heading: "Christenings and baptisms",
            body: (
              <>
                <p>
                  Many families use the same pieces for a christening or baptism. If you are planning one, tell us when you enquire and we will suggest a combination. Browse the <Link href="/hire/backdrops" className="underline">backdrop hire</Link> category to see more backdrop options.
                </p>
                <p>
                  Send us your date, venue and guest numbers for a free, no-obligation quote, usually within 24 hours. Weekend dates book out, so enquire early. We deliver across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba, and you can find us at 41 Venner Road, Annerley QLD 4103 or on +61 411 392 930.
                </p>
              </>
            ),
          },
        ]}
        whyTitleMain="Why Choose"
        whyTitleAccent="Momentz Events"
        whyPoints={[
          {
            title: "Genuine Local Stock",
            description: "Every backdrop, plinth and prop is in our own Brisbane inventory — no subcontracting or last-minute substitutions.",
          },
          {
            title: "Flexible Packages",
            description: "Mix and match individual pieces to suit your venue and budget, from a single backdrop to a full styling set.",
          },
          {
            title: "Delivery & Setup Available",
            description: "We can deliver, set up and pack down your hire items so you can focus on the celebration.",
          },
          {
            title: "Easy Online Enquiry",
            description: "Tell us your date and vision through our simple enquiry form and we'll reply within 24 hours.",
          },
        ]}
        faqs={FAQS}
        finalCtaHeadline="Ready to Style Your Holy Communion Celebration?"
        finalCtaText="Get in touch for a free, no-obligation quote on backdrops, plinths and styling props for your Brisbane celebration."
        relatedPages={[
          { label: "Graduation Decoration Hire Brisbane", href: "/services/graduation-decoration/brisbane" },
          { label: "Birthday Decoration Hire Brisbane", href: "/services/birthday-decoration/brisbane" },
          { label: "Anniversary Decoration Hire Brisbane", href: "/services/anniversary-decoration/brisbane" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
