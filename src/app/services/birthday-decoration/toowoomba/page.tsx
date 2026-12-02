import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, BIRTHDAY_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/birthday-decoration/toowoomba";
const HERO_IMAGE = BIRTHDAY_HERO_SLIDES[0].src;
const TITLE = "Birthday Decoration Hire Toowoomba | Momentz Events";
const DESCRIPTION =
  "Hire birthday party decorations in Toowoomba — themed backdrops, neon signs & fairy lights for kids' and milestone birthdays. Enquire with Momentz Events!";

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
  { name: "Birthday Decoration Hire", path: "/services/birthday-decoration/brisbane" },
  { name: "Toowoomba", path: PATH },
];

const FAQS = [
  {
    question: "Do you deliver birthday decoration hire to Toowoomba?",
    answer:
      "Yes — we deliver, set up and pack down birthday decoration hire across Toowoomba and the Darling Downs, from home parties to hired venues. Let us know your suburb when you enquire.",
  },
  {
    question: "What birthday decoration hire items are available in Toowoomba?",
    answer:
      "Our full range travels to Toowoomba — themed kids' backdrops, milestone neon signs, fairy lights and plinths, the same inventory we use for our Brisbane parties.",
  },
  {
    question: "Can you decorate a milestone birthday in Toowoomba?",
    answer:
      "Yes — our milestone neon signs, gold plinths and backdrop options suit 18th, 21st and other milestone birthdays. Tell us the milestone and we'll suggest a styling package.",
  },
  {
    question: "How far ahead should I book birthday decoration hire in Toowoomba?",
    answer:
      "We recommend enquiring 2–3 weeks ahead where possible, especially for weekend parties, though we'll try to accommodate shorter notice where our inventory allows.",
  },
  {
    question: "Can you decorate a hall or community centre in Toowoomba?",
    answer:
      "Yes, where the venue allows it. Check the hall's rules about decorations and setup times, then tell us the address and we will plan the delivery.",
  },
  {
    question: "Do you need access before the party starts?",
    answer:
      "We usually need access earlier than the start time to set up. Agree a time with your venue or host when you enquire.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Birthday Decoration Hire",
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
        eyebrow="BIRTHDAY DECORATION HIRE · TOOWOOMBA"
        headlineMain="Birthday Decoration Hire in"
        headlineAccent="Toowoomba"
        directAnswer="Momentz Events delivers birthday decoration hire across Toowoomba and the Darling Downs for kids' parties and milestone celebrations — themed backdrops, neon signs, fairy lights and plinths from our own inventory, delivered and set up at your home or venue."
        heroImageSrc={HERO_IMAGE}
        heroImageAlt={BIRTHDAY_HERO_SLIDES[0].alt}
        heroSlides={BIRTHDAY_HERO_SLIDES}
        trustPoints={[
          "Delivery & setup across Toowoomba & the Darling Downs",
          "40+ themed backdrop designs in stock",
          "Milestone neon signs & fairy lights available",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our hire inventory, delivered to your Toowoomba party."
        includedItems={[
          {
            name: "Happy Birthday Backdrop",
            description: "A classic celebratory backdrop that suits any birthday theme.",
            href: hireHref(HIRE_ITEMS.HAPPY_BIRTHDAY_BACKDROP.slug),
            image: HIRE_ITEMS.HAPPY_BIRTHDAY_BACKDROP.image,
          },
          {
            name: "Unicorn Backdrop",
            description: "A popular themed backdrop for kids' birthday parties.",
            href: hireHref(HIRE_ITEMS.UNICORN_BACKDROP.slug),
            image: HIRE_ITEMS.UNICORN_BACKDROP.image,
          },
          {
            name: "18th Birthday Neon Sign",
            description: "A warm LED neon sign to mark an 18th birthday milestone.",
            href: hireHref(HIRE_ITEMS.BIRTHDAY_18TH_NEON_SIGN.slug),
            image: HIRE_ITEMS.BIRTHDAY_18TH_NEON_SIGN.image,
          },
          {
            name: "Sweet 16 Neon Sign",
            description: "A glamorous purple neon sign for a Sweet 16 celebration.",
            href: hireHref(HIRE_ITEMS.SWEET_16_NEON_SIGN.slug),
            image: HIRE_ITEMS.SWEET_16_NEON_SIGN.image,
          },
          {
            name: "Fairy Lights",
            description: "Soft ambient lighting to finish off any birthday setup.",
            href: hireHref(HIRE_ITEMS.FAIRY_LIGHTS.slug),
            image: HIRE_ITEMS.FAIRY_LIGHTS.image,
          },
          {
            name: "Golden Plinths",
            description: "A set of gold plinths for cake, gifts or party signage.",
            href: hireHref(HIRE_ITEMS.GOLD_PLINTHS_SET.slug),
            image: HIRE_ITEMS.GOLD_PLINTHS_SET.image,
          },
        ]}
        contentTitleMain="Planning Guide:"
        contentTitleAccent="Toowoomba Parties"
        contentSections={[
          {
            heading: "Birthday decorations for Toowoomba",
            body: (
              <>
                <p>
                  Momentz Events delivers birthday decorations to Toowoomba from our base in Annerley, Brisbane. Pick a backdrop, a sign or lighting and we deliver, set up and pack down at your home or hall. Toowoomba is a drive west up the range, so we agree timing with you in advance and confirm the delivery fee for your address in your quote.
                </p>
                <p>
                  You can browse every item on our <Link href="/hire" className="underline">party hire</Link> page.
                </p>
              </>
            ),
          },
          {
            heading: "Backyard and hall parties",
            body: (
              <>
                <p>
                  Many Toowoomba parties are in backyards, halls or community centres, where a backdrop and a few plinths can transform a plain space. The <Link href="/hire/white-round-backdrop-hire-brisbane" className="underline">white round backdrop</Link> is a flexible starting point, and <Link href="/hire/white-plinth-hire-brisbane" className="underline">white plinths</Link> hold the cake and desserts.
                </p>
                <p>
                  Cooler evenings are common in Toowoomba, so <Link href="/hire/fairy-lights-hire-brisbane" className="underline">fairy lights</Link> help an outdoor or garage party feel warm and finished.
                </p>
              </>
            ),
          },
          {
            heading: "Kids' themes and milestone birthdays",
            body: (
              <>
                <p>
                  For children, choose from backdrops such as <Link href="/hire/frozen-backdrop-hire-brisbane" className="underline">Frozen</Link>, <Link href="/hire/spiderman-backdrop-hire-brisbane" className="underline">Spiderman</Link> and <Link href="/hire/peppa-pig-backdrop-hire-brisbane" className="underline">Peppa Pig</Link>. For milestones, the <Link href="/hire/50th-birthday-backdrop-hire-brisbane" className="underline">50th birthday backdrop</Link>, <Link href="/hire/21st-birthday-neon-sign-hire-brisbane" className="underline">21st birthday neon sign</Link> and <Link href="/hire/marquee-number-lights-hire-brisbane" className="underline">marquee number lights</Link> mark the number.
                </p>
                <p>
                  See our <Link href="/blog/18th-vs-21st-birthday-decoration-hire-brisbane" className="underline">18th vs 21st birthday decoration hire</Link> guide for milestone ideas.
                </p>
              </>
            ),
          },
          {
            heading: "Booking a Toowoomba party",
            body: (
              <>
                <p>
                  Send us your date, address and theme for a free, no-obligation quote, usually within 24 hours. Weekends book out, so enquire early. See our <Link href="/services/birthday-decoration/brisbane" className="underline">Brisbane party decorations</Link> or <Link href="/services/wedding-decoration/toowoomba" className="underline">Toowoomba wedding decorations</Link> for more.
                </p>
              </>
            ),
          },
          {
            heading: "Planning delivery to Toowoomba",
            body: (
              <>
                <p>
                  We deliver to Toowoomba from Annerley and plan each run around your event time. Give us your address, the area where you want the backdrop and any access notes such as gates or steps. We will confirm the delivery fee and setup window in your quote.
                </p>
                <p>
                  For parties in halls and community centres, check the booking rules about decorations and setup times with the hall. Some venues limit what can be attached to walls, so freestanding backdrops and plinths are usually the simplest choice.
                </p>
                <p>
                  If you are travelling from Brisbane or elsewhere for a family party in Toowoomba, we can set up before you arrive so that everything is ready.
                </p>
              </>
            ),
          },
          {
            heading: "Getting the look right in Toowoomba",
            body: (
              <>
                <p>
                  Think about where guests will stand and where photos will be taken. In a hall, put the backdrop on the wall guests face when they walk in; in a backyard, choose a spot with a plain background and some shade. A short note about your layout is enough for us to suggest how to arrange the pieces.
                </p>
                <p>
                  Bring a rough guest list to your enquiry. Knowing whether you expect twenty or eighty people helps us suggest how much seating, table display and lighting to hire.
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
            title: "Huge Theme Range",
            description: "Dozens of themed backdrops in stock, from kids' characters to milestone neon signs.",
          },
          {
            title: "Flexible Packages",
            description: "Hire a single backdrop or a full setup — you choose what fits your space and budget.",
          },
          {
            title: "Easy Online Enquiry",
            description: "Tell us the theme and date, and we'll reply within 24 hours.",
          },
        ]}
        faqs={FAQS}
        finalCtaHeadline="Planning a Toowoomba Birthday Party?"
        finalCtaText="Get in touch for a free, no-obligation quote on birthday decoration hire delivered to your Toowoomba party."
        relatedPages={[
          { label: "Birthday Decoration Hire Brisbane", href: "/services/birthday-decoration/brisbane" },
          { label: "Wedding Decoration Hire Toowoomba", href: "/services/wedding-decoration/toowoomba" },
          { label: "Event Decoration Hire — Gold Coast, Sunshine Coast & Toowoomba", href: "/services/regional-qld" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
