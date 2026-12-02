import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, BIRTHDAY_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/birthday-decoration/brisbane";
const HERO_IMAGE = BIRTHDAY_HERO_SLIDES[0].src;
const TITLE = "Party Decorations Brisbane | Birthday Decor Hire";
const DESCRIPTION =
  "Party decorations in Brisbane: themed backdrops, neon signs, fairy lights and plinths for kids' and milestone birthdays. Delivery and setup. Free quote.";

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
  { name: "Party & Birthday Decorations", path: PATH },
];

const FAQS = [
  {
    question: "What party decorations can I hire in Brisbane?",
    answer:
      "We hire birthday party decorations including themed and Happy Birthday backdrops, milestone neon signs, marquee number lights, fairy lights, plinths, flower wreaths, round backdrops, welcome signs and table linen. Every piece is listed with photos on our hire page.",
  },
  {
    question: "What birthday decoration hire items do you have in Brisbane?",
    answer:
      "Our range covers kids' themed backdrops, milestone neon signs (18th, Sweet 16 and more), fairy lights and plinths — over 40 backdrop designs and a wide range of themed props across our Brisbane inventory.",
  },
  {
    question: "Do you have themed backdrops for kids' birthday parties?",
    answer:
      "Yes — we carry a wide range of themed backdrops for popular children's party themes. Browse our full hire catalogue or tell us the theme when you enquire and we'll confirm what's available.",
  },
  {
    question: "Can you decorate an 18th or 21st birthday party?",
    answer:
      "Absolutely — our milestone neon signs, gold plinths and backdrop options are popular for 18th, 21st and other milestone birthdays. Let us know the milestone and we'll suggest a styling package.",
  },
  {
    question: "How much does party decoration hire cost in Brisbane?",
    answer:
      "Each item has its own hire price on its product page, and your total depends on the pieces you choose, your date and your delivery location. Send us your date, venue and theme for a free, no-obligation quote, usually within 24 hours.",
  },
  {
    question: "How far ahead should I book party decorations?",
    answer:
      "Weekend dates book out, so enquire as early as you can. Our guide to booking event decoration hire in Brisbane covers timing in more detail, and we will always try to help with shorter notice where our inventory allows.",
  },
  {
    question: "Do you deliver birthday decorations outside Brisbane?",
    answer:
      "Yes, we deliver and set up birthday decoration hire across Brisbane, Gold Coast, Sunshine Coast and Toowoomba. Mention your suburb when you enquire and we'll confirm delivery.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Birthday Decoration Hire",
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
        eyebrow="PARTY DECORATIONS · BRISBANE"
        headlineMain="Party Decorations in"
        headlineAccent="Brisbane"
        directAnswer="Momentz Events supplies party decorations in Brisbane, hired by the piece or as a full birthday setup, for kids' parties and milestone celebrations alike — themed backdrops, neon signs, fairy lights and plinths from our own local inventory. From a first birthday to an 18th or 21st, we'll help you style a party worth remembering."
        heroImageSrc={HERO_IMAGE}
        heroImageAlt={BIRTHDAY_HERO_SLIDES[0].alt}
        heroSlides={BIRTHDAY_HERO_SLIDES}
        trustPoints={[
          "Locally owned Brisbane event hire business",
          "Delivery & setup across Brisbane, Gold Coast, Sunshine Coast & Toowoomba",
          "40+ themed backdrop designs in stock",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our Brisbane hire inventory, ready to style any birthday celebration."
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
            name: "Bluey Backdrop",
            description: "A hugely popular character backdrop for young fans.",
            href: hireHref(HIRE_ITEMS.BLUEY_BACKDROP.slug),
            image: HIRE_ITEMS.BLUEY_BACKDROP.image,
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
            name: "Marquee Number Lights",
            description: "Light-up numbers for a first, 30th, 40th or any milestone birthday.",
            href: hireHref(HIRE_ITEMS.MARQUEE_NUMBER_LIGHTS.slug),
            image: HIRE_ITEMS.MARQUEE_NUMBER_LIGHTS.image,
          },
          {
            name: "White Round Backdrop",
            description: "A clean round backdrop that works with balloons, florals or signage.",
            href: hireHref(HIRE_ITEMS.WHITE_ROUND_BACKDROP.slug),
            image: HIRE_ITEMS.WHITE_ROUND_BACKDROP.image,
          },
          {
            name: "White Plinth",
            description: "Display height for cakes, desserts and decor pieces.",
            href: hireHref(HIRE_ITEMS.WHITE_PLINTH.slug),
            image: HIRE_ITEMS.WHITE_PLINTH.image,
          },
          {
            name: "Golden Plinths",
            description: "A gold plinth set for a cake table or dessert display.",
            href: hireHref(HIRE_ITEMS.GOLD_PLINTHS_SET.slug),
            image: HIRE_ITEMS.GOLD_PLINTHS_SET.image,
          },
          {
            name: "Flower Wreath",
            description: "A soft floral accent for a backdrop or welcome area.",
            href: hireHref(HIRE_ITEMS.FLOWER_WREATH.slug),
            image: HIRE_ITEMS.FLOWER_WREATH.image,
          },
          {
            name: "Gold Welcome Sign Stand",
            description: "A welcome sign stand to greet guests at the entrance.",
            href: hireHref(HIRE_ITEMS.GOLD_WELCOME_SIGN_STAND.slug),
            image: HIRE_ITEMS.GOLD_WELCOME_SIGN_STAND.image,
          },
        ]}
        contentTitleMain="A Brisbane Guide to"
        contentTitleAccent="Party Decorations"
        contentSections={[
          {
            heading: "Party decorations in Brisbane, hired by the piece",
            body: (
              <>
                <p>
                  Momentz Events hires out party decorations in Brisbane so you can style a birthday without buying
                  decor you will use once. Pick a backdrop, add a neon sign, light it with fairy lights and set the cake
                  on a plinth. We deliver, set up and pack down, and you get your weekend back.
                </p>
                <p>
                  You can hire one item or a full setup. Browse the whole{" "}
                  <Link href="/hire" className="underline">party hire in Brisbane</Link> catalogue, or start with the pieces
                  below and send us your date and venue.
                </p>
              </>
            ),
          },
          {
            heading: "Kids' birthday party decorations",
            body: (
              <>
                <p>
                  For children&apos;s parties the backdrop does most of the work. We hold themed backdrops for popular
                  characters and themes, including the{" "}
                  <Link href="/hire/bluey-backdrop-hire-brisbane" className="underline">Bluey backdrop</Link> and the{" "}
                  <Link href="/hire/unicorn-backdrop-hire-brisbane" className="underline">unicorn backdrop</Link>, plus the
                  classic <Link href="/hire/happy-birthday-backdrop-hire-brisbane" className="underline">Happy Birthday backdrop</Link>{" "}
                  when you want something simple. Add{" "}
                  <Link href="/hire/fairy-lights-hire-brisbane" className="underline">fairy lights</Link> and a{" "}
                  <Link href="/hire/white-plinth-hire-brisbane" className="underline">white plinth</Link> for the cake and the
                  table looks finished.
                </p>
                <p>
                  Not sure which theme to pick? Our guide to{" "}
                  <Link href="/blog/kids-birthday-backdrop-themes-brisbane" className="underline">kids&apos; birthday backdrop themes in Brisbane</Link>{" "}
                  walks through popular choices.
                </p>
              </>
            ),
          },
          {
            heading: "18th, 21st and milestone birthday decorations",
            body: (
              <>
                <p>
                  Milestone birthdays suit bolder, more grown-up styling. An{" "}
                  <Link href="/hire/18th-birthday-neon-sign-hire-brisbane" className="underline">18th birthday neon sign</Link>{" "}
                  or a <Link href="/hire/sweet-16-neon-sign-hire-brisbane" className="underline">Sweet 16 neon sign</Link>{" "}
                  gives guests a photo moment, and{" "}
                  <Link href="/hire/marquee-number-lights-hire-brisbane" className="underline">marquee number lights</Link>{" "}
                  mark any age you like. Pair them with{" "}
                  <Link href="/hire/gold-plinths-set-hire-brisbane" className="underline">gold plinths</Link> and a{" "}
                  <Link href="/hire/white-round-backdrop-hire-brisbane" className="underline">white round backdrop</Link> for a
                  clean, modern look. We compare the two big milestones in our guide to{" "}
                  <Link href="/blog/18th-vs-21st-birthday-decoration-hire-brisbane" className="underline">18th vs 21st birthday decoration hire</Link>.
                </p>
              </>
            ),
          },
          {
            heading: "Setting up the party table and entrance",
            body: (
              <>
                <p>
                  Guests see the entrance first, so a{" "}
                  <Link href="/hire/gold-welcome-sign-stand-hire-brisbane" className="underline">gold welcome sign stand</Link>{" "}
                  sets the tone. At the dessert table, a{" "}
                  <Link href="/hire/flower-wreath-hire-brisbane" className="underline">flower wreath</Link> softens a backdrop,
                  and plinths at different heights stop the table looking flat. Tell us how many guests you expect and the
                  size of your space and we will suggest how many pieces you need.
                </p>
              </>
            ),
          },
          {
            heading: "How booking works",
            body: (
              <>
                <p>
                  Send us your date, venue, theme and the pieces you like. We reply with a free, no-obligation quote, usually
                  within 24 hours. Pricing depends on the pieces, your date and your delivery location, and each product page
                  shows that item&apos;s hire price. Weekends fill up, so enquire early. Our guide to{" "}
                  <Link href="/blog/how-far-in-advance-book-event-decoration-hire-brisbane" className="underline">how far in advance to book event decoration hire</Link>{" "}
                  explains timing.
                </p>
                <p>
                  We deliver across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Planning a birthday outside
                  Brisbane? See our{" "}
                  <Link href="/services/birthday-decoration/gold-coast" className="underline">Gold Coast</Link>,{" "}
                  <Link href="/services/birthday-decoration/sunshine-coast" className="underline">Sunshine Coast</Link> and{" "}
                  <Link href="/services/birthday-decoration/toowoomba" className="underline">Toowoomba</Link> birthday pages.
                  You can also find us at 41 Venner Road, Annerley QLD 4103, or call +61 411 392 930.
                </p>
              </>
            ),
          },
        ]}
        whyTitleMain="Why Choose"
        whyTitleAccent="Momentz Events"
        whyPoints={[
          {
            title: "Huge Theme Range",
            description: "Dozens of themed backdrops in stock, from kids' characters to milestone neon signs.",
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
            description: "Tell us the theme and date, and we'll reply within 24 hours.",
          },
        ]}
        faqs={FAQS}
        finalCtaHeadline="Ready to Plan an Unforgettable Birthday?"
        finalCtaText="Get in touch for a free, no-obligation quote on birthday decoration hire in Brisbane."
        relatedPages={[
          { label: "18th & 21st Birthday Decorations Brisbane", href: "/services/18th-21st-birthday-decoration/brisbane" },
          { label: "Balloon Arches & Garlands Brisbane", href: "/services/balloon-decoration/brisbane" },
          { label: "Baby Shower Decorations Brisbane", href: "/services/baby-shower-decoration/brisbane" },
          { label: "Christening Decorations Brisbane", href: "/services/christening-baptism-decoration/brisbane" },
          { label: "Wedding Decoration Hire Brisbane", href: "/services/wedding-decoration/brisbane" },
          { label: "Anniversary Decoration Hire Brisbane", href: "/services/anniversary-decoration/brisbane" },
          { label: "Birthday Decoration Hire Gold Coast", href: "/services/birthday-decoration/gold-coast" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
