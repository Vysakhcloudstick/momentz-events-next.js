import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, BIRTHDAY_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/birthday-decoration/gold-coast";
const HERO_IMAGE = BIRTHDAY_HERO_SLIDES[0].src;
const TITLE = "Birthday Decoration Hire Gold Coast | Momentz Events";
const DESCRIPTION =
  "Birthday party decorations on the Gold Coast: themed backdrops, neon signs and fairy lights, delivered and set up. Free quote.";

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
  { name: "Gold Coast", path: PATH },
];

const FAQS = [
  {
    question: "Do you deliver birthday decoration hire to the Gold Coast?",
    answer:
      "Yes — we deliver, set up and pack down birthday decoration hire across the Gold Coast, from home parties to hired venues. Let us know your suburb when you enquire.",
  },
  {
    question: "What birthday decoration hire items are available on the Gold Coast?",
    answer:
      "Our full range travels to the Gold Coast — themed kids' backdrops, milestone neon signs, fairy lights and plinths, the same inventory we use for our Brisbane parties.",
  },
  {
    question: "Can you decorate an 18th or 21st birthday on the Gold Coast?",
    answer:
      "Absolutely — our milestone neon signs, gold plinths and backdrop options suit 18th, 21st and other milestone birthdays. Tell us the milestone and we'll suggest a styling package.",
  },
  {
    question: "How far ahead should I book birthday decoration hire on the Gold Coast?",
    answer:
      "We recommend enquiring 2–3 weeks ahead where possible, especially for weekend parties, though we'll try to accommodate shorter notice where our inventory allows.",
  },
  {
    question: "Can you set up at a Gold Coast park or beach reserve?",
    answer:
      "We can deliver and set up where the venue or council allows it. Check the rules for your site first, then tell us the location so we can suggest freestanding pieces for the conditions.",
  },
  {
    question: "Do you set up at apartments or units on the Gold Coast?",
    answer:
      "Yes, where access allows. Tell us about parking, lifts and stairs when you enquire so we can plan the delivery.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Birthday Decoration Hire",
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
        eyebrow="BIRTHDAY DECORATION HIRE · GOLD COAST"
        headlineMain="Birthday Decoration Hire on the"
        headlineAccent="Gold Coast"
        directAnswer="Momentz Events delivers birthday decoration hire across the Gold Coast for kids' parties and milestone celebrations — themed backdrops, neon signs, fairy lights and plinths from our own inventory, delivered and set up at your home or venue."
        heroImageSrc={HERO_IMAGE}
        heroImageAlt={BIRTHDAY_HERO_SLIDES[0].alt}
        heroSlides={BIRTHDAY_HERO_SLIDES}
        trustPoints={[
          "Delivery & setup across the Gold Coast",
          "40+ themed backdrop designs in stock",
          "Milestone neon signs & fairy lights available",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our hire inventory, delivered to your Gold Coast party."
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
        contentTitleAccent="Gold Coast Parties"
        contentSections={[
          {
            heading: "Birthday party decorations for the Gold Coast",
            body: (
              <>
                <p>
                  Momentz Events hires out birthday party decorations to the Gold Coast from our base in Annerley, Brisbane. Choose a backdrop, a neon sign or a set of plinths and we deliver, set up and pack down, whether your party is in a backyard, a hall or a function room.
                </p>
                <p>
                  We confirm the delivery fee for your address and date in your quote.
                </p>
              </>
            ),
          },
          {
            heading: "Kids' parties",
            body: (
              <>
                <p>
                  Children's parties on the Gold Coast usually start with the backdrop. We hire character and theme backdrops such as the <Link href="/hire/bluey-backdrop-hire-brisbane" className="underline">Bluey backdrop</Link>, the <Link href="/hire/mermaid-backdrop-hire-brisbane" className="underline">mermaid backdrop</Link> and the <Link href="/hire/dinosaur-backdrop-hire-brisbane" className="underline">dinosaur backdrop</Link>, plus a simple <Link href="/hire/happy-birthday-backdrop-hire-brisbane" className="underline">Happy Birthday backdrop</Link>.
                </p>
                <p>
                  Browse the full <Link href="/hire/backdrops" className="underline">backdrop hire</Link> category for more themes.
                </p>
              </>
            ),
          },
          {
            heading: "Teen and milestone birthdays",
            body: (
              <>
                <p>
                  For an 18th, 21st or Sweet 16, number and name signs do the work. Hire the <Link href="/hire/18th-birthday-neon-sign-hire-brisbane" className="underline">18th birthday neon sign</Link>, the <Link href="/hire/21st-birthday-neon-sign-hire-brisbane" className="underline">21st birthday neon sign</Link> or the <Link href="/hire/sweet-16-neon-sign-hire-brisbane" className="underline">Sweet 16 neon sign</Link>, and add <Link href="/hire/marquee-number-lights-hire-brisbane" className="underline">marquee number lights</Link> for any other age.
                </p>
                <p>
                  For an outdoor party, a <Link href="/hire/gazebo-3x3-hire-brisbane" className="underline">3x3 gazebo</Link> gives shade over the food table, which helps in the Queensland sun.
                </p>
              </>
            ),
          },
          {
            heading: "Booking a Gold Coast party",
            body: (
              <>
                <p>
                  Send us your date, address, theme and the pieces you like for a free, no-obligation quote, usually within 24 hours. Weekends book out, so enquire early. See our <Link href="/services/birthday-decoration/brisbane" className="underline">Brisbane party decorations</Link> page for the full range, or our <Link href="/services/wedding-decoration/gold-coast" className="underline">Gold Coast wedding decorations</Link> if you are planning a bigger celebration.
                </p>
              </>
            ),
          },
          {
            heading: "Setting up your Gold Coast party",
            body: (
              <>
                <p>
                  Parties on the Gold Coast often take place in backyards, units with shared access, parks and function rooms. Tell us your address type, parking and where you want the backdrop to go, and we will plan how to bring the pieces in and set them up.
                </p>
                <p>
                  For a beach reserve or park party, check with the venue or local council about what is allowed before you book, since rules differ between sites. We can suggest freestanding pieces and weights for windy spots.
                </p>
                <p>
                  Choosing between a few themes? Send us a photo of your space and a line about the birthday person and we will suggest a backdrop and sign that suit the theme and the room.
                </p>
              </>
            ),
          },
          {
            heading: "A simple Gold Coast party plan",
            body: (
              <>
                <p>
                  If you want a plan to follow, start with one focal point, such as a backdrop with a sign, then add a dessert table with a couple of plinths. Finish with lighting if the party runs past dusk. That three-step formula covers most backyard and function room birthdays without cluttering the space.
                </p>
                <p>
                  Allow time on the morning of the party for setup, and keep the area clear of furniture so we can place the pieces quickly. Our team will walk you through the final layout before we leave.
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
            description: "Full delivery, setup and pack-down across the Gold Coast.",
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
        finalCtaHeadline="Planning a Gold Coast Birthday Party?"
        finalCtaText="Get in touch for a free, no-obligation quote on birthday decoration hire delivered to your Gold Coast party."
        relatedPages={[
          { label: "Birthday Decoration Hire Brisbane", href: "/services/birthday-decoration/brisbane" },
          { label: "Wedding Decoration Hire Gold Coast", href: "/services/wedding-decoration/gold-coast" },
          { label: "Event Decoration Hire — Gold Coast, Sunshine Coast & Toowoomba", href: "/services/regional-qld" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
