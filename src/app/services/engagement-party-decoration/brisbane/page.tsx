import Link from "next/link";
import ConfigPage, { buildServiceMetadata, type ServicePageConfig } from "@/components/service-pages/ConfigPage";

const cfg: ServicePageConfig = {
  path: "/services/engagement-party-decoration/brisbane",
  title: "Engagement Party Decorations Brisbane | Momentz",
  description:
    "Engagement party decorations in Brisbane: neon signs, backdrops, love letter tables and florals. Delivery and setup across Brisbane. Free quote.",
  breadcrumbName: "Engagement Party Decorations",
  jsonName: "Engagement Party Decoration Hire",
  eyebrow: "ENGAGEMENT PARTY DECORATIONS · BRISBANE",
  headlineMain: "Engagement Party Decorations in",
  headlineAccent: "Brisbane",
  directAnswer:
    "Momentz Events hires engagement party decorations in Brisbane: an Engaged neon sign, backdrops, a love letter table, florals, plinths and fairy lights, delivered and set up for your celebration. Hire one statement piece or a full setup.",
  includedIntro: "Real pieces from our Brisbane hire inventory, ready to style an engagement party.",
  items: [
    { slug: "engaged-neon-sign-hire-brisbane", description: "An Engaged neon sign: the photo moment of the night." },
    { slug: "love-letter-table-hire-brisbane", description: "A LOVE letter dessert table for cake, sweets and florals." },
    { slug: "acrylic-gold-backdrop-hire-brisbane", description: "A polished gold backdrop for the couple's photos." },
    { slug: "artificial-rose-flower-wall-hire-brisbane", description: "A lush floral wall for a romantic backdrop." },
    { slug: "gold-heart-arch-hire-brisbane", description: "A heart-shaped arch that frames the couple." },
    { slug: "white-round-backdrop-hire-brisbane", description: "A clean round backdrop for a modern, minimal look." },
    { slug: "gold-plinths-set-hire-brisbane", description: "Gold plinths for florals, cake or a framed photo." },
    { slug: "fairy-lights-hire-brisbane", description: "Soft lighting for an evening engagement party." },
    { slug: "gold-welcome-sign-stand-hire-brisbane", description: "A welcome sign stand to greet guests at the door." },
  ],
  contentTitleMain: "A Brisbane Guide to",
  contentTitleAccent: "Engagement Party Styling",
  sections: [
    {
      heading: "Engagement party decorations, hired by the piece",
      body: (
        <>
          <p>
            An engagement party is usually smaller and more personal than a wedding, so you rarely need a full ceremony
            setup. Momentz Events hires out engagement party decorations in Brisbane by the piece: pick the items that
            suit your space and guest list, and we deliver and set them up.
          </p>
          <p>
            Most engagement parties are built around two or three features: a backdrop for photos, a table for the cake
            or sweets, and some lighting. Browse our full{" "}
            <Link href="/hire" className="underline">party hire in Brisbane</Link> catalogue if you want to add more.
          </p>
        </>
      ),
    },
    {
      heading: "The photo backdrop",
      body: (
        <>
          <p>
            Guests will take most of their photos in front of one spot, so choose that spot first. The{" "}
            <Link href="/hire/engaged-neon-sign-hire-brisbane" className="underline">Engaged neon sign</Link> is the
            obvious focal point. For a warmer, floral look, try the{" "}
            <Link href="/hire/artificial-rose-flower-wall-hire-brisbane" className="underline">artificial rose flower wall</Link>.
            For something modern, the{" "}
            <Link href="/hire/acrylic-gold-backdrop-hire-brisbane" className="underline">acrylic gold backdrop</Link>,{" "}
            <Link href="/hire/gold-heart-arch-hire-brisbane" className="underline">gold heart arch</Link> or{" "}
            <Link href="/hire/white-round-backdrop-hire-brisbane" className="underline">white round backdrop</Link> give
            you a clean frame.
          </p>
        </>
      ),
    },
    {
      heading: "Dessert table and display pieces",
      body: (
        <>
          <p>
            The{" "}
            <Link href="/hire/love-letter-table-hire-brisbane" className="underline">love letter table</Link> gives you a
            ready-made dessert table, and{" "}
            <Link href="/hire/gold-plinths-set-hire-brisbane" className="underline">gold plinths</Link> add height for the
            cake, florals or a framed photo of the couple. Greet guests with the{" "}
            <Link href="/hire/gold-welcome-sign-stand-hire-brisbane" className="underline">gold welcome sign stand</Link>{" "}
            at the entrance.
          </p>
        </>
      ),
    },
    {
      heading: "Lighting for an evening party",
      body: (
        <>
          <p>
            If your party runs into the evening, lighting changes the room.{" "}
            <Link href="/hire/fairy-lights-hire-brisbane" className="underline">Fairy lights</Link> behind a backdrop or
            along a table give a soft glow, and neon signs look best once it is dark.
          </p>
        </>
      ),
    },
    {
      heading: "How to book",
      body: (
        <>
          <p>
            Send us your date, venue, guest numbers and the pieces you like. We reply with a free, no-obligation quote,
            usually within 24 hours. Pricing depends on the items, your date and your delivery location, and each product
            page lists that item&apos;s hire price. Weekends fill up, so enquire early.
          </p>
          <p>
            Our guide to{" "}
            <Link href="/blog/engagement-party-decoration-hire-brisbane" className="underline">engagement party decoration hire in Brisbane</Link>{" "}
            has more ideas. Planning the wedding too? See our{" "}
            <Link href="/services/wedding-decoration/brisbane" className="underline">wedding decorations in Brisbane</Link>.
            We deliver across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba, and we are at 41 Venner Road,
            Annerley QLD 4103 (+61 411 392 930).
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What engagement party decorations can I hire in Brisbane?",
      answer:
        "We hire an Engaged neon sign, a love letter dessert table, backdrops, a flower wall, a heart arch, gold plinths, fairy lights and a welcome sign stand. You can hire a single piece or combine several for a full setup.",
    },
    {
      question: "Do you deliver and set up engagement party decorations?",
      answer:
        "Yes. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Tell us your venue or suburb when you enquire and we will confirm delivery for your date.",
    },
    {
      question: "How much does engagement party decoration hire cost?",
      answer:
        "Each item has its own hire price on its product page, and your total depends on the pieces you choose, your date and where we are delivering. Contact us for a free, no-obligation quote.",
    },
    {
      question: "How far ahead should I book engagement party decorations?",
      answer:
        "Weekend dates book out ahead of time, so we suggest enquiring 6 to 8 weeks before your party where possible. We will always try to help with shorter notice where our inventory allows.",
    },
    {
      question: "Can I use the same pieces for my wedding later?",
      answer:
        "Yes. Many of the pieces we hire for engagement parties, such as backdrops, plinths and neon signs, also suit weddings, so you can hire a similar look again. See our wedding decorations page for more.",
    },
  ],
  finalCtaHeadline: "Ready to Style Your Engagement Party?",
  finalCtaText: "Get in touch for a free, no-obligation quote on engagement party decorations in Brisbane.",
  related: [
    { label: "Wedding Decorations Brisbane", href: "/services/wedding-decoration/brisbane" },
    { label: "Anniversary Decorations Brisbane", href: "/services/anniversary-decoration/brisbane" },
    { label: "Birthday Decorations Brisbane", href: "/services/birthday-decoration/brisbane" },
    { label: "Party Hire Brisbane", href: "/hire" },
    { label: "All Services", href: "/services" },
  ],
};

export const metadata = buildServiceMetadata(cfg);

export default function Page() {
  return <ConfigPage cfg={cfg} />;
}
