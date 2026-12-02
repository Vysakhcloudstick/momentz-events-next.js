import Link from "next/link";
import ConfigPage, { buildServiceMetadata, type ServicePageConfig } from "@/components/service-pages/ConfigPage";

const cfg: ServicePageConfig = {
  path: "/services/corporate-event-styling/brisbane",
  title: "Corporate Event Styling & Christmas Party Decor Brisbane",
  description:
    "Corporate event styling and Christmas party decorations in Brisbane: backdrops, festoon lights, cocktail tables and stage lighting. Free quote.",
  breadcrumbName: "Corporate Event Styling",
  jsonName: "Corporate Event Styling and Christmas Party Decoration Hire",
  eyebrow: "CORPORATE EVENT STYLING · CHRISTMAS PARTY DECORATIONS · BRISBANE",
  headlineMain: "Corporate Event Styling in",
  headlineAccent: "Brisbane",
  directAnswer:
    "Momentz Events hires corporate event styling and Christmas party decorations in Brisbane: backdrops, festoon lights, cocktail bar tables, a red carpet, LED stage lighting and a 360 photo booth, delivered and set up for your work function.",
  includedIntro: "Real pieces from our Brisbane hire inventory for corporate events and end-of-year parties.",
  items: [
    { slug: "white-round-backdrop-hire-brisbane", description: "A glossy white backdrop for branding, signage or a stage." },
    { slug: "festoon-lights-hire-brisbane", description: "Festoon lights for outdoor and marquee functions." },
    { slug: "cocktail-bar-table-hire-brisbane", description: "Bar tables for standing, networking and canapes." },
    { slug: "red-carpet-hire-brisbane", description: "A red carpet runner for a VIP entrance." },
    { slug: "led-stage-light-hire-brisbane", description: "LED stage lighting for a stage or dance floor." },
    { slug: "360-degree-photo-booth-hire-brisbane", description: "A 360 booth that works as a guest attraction." },
    { slug: "lets-party-neon-sign-hire-brisbane", description: "A Let's Party neon sign for the end-of-year party." },
    { slug: "happy-new-year-neon-sign-hire-brisbane", description: "A Happy New Year neon sign for the new year." },
    { slug: "snowflake-machine-hire-brisbane", description: "A snowflake machine for a Christmas atmosphere." },
    { slug: "gazebo-6x3-hire-brisbane", description: "A 6x3 gazebo for outdoor functions." },
  ],
  contentTitleMain: "A Brisbane Guide to",
  contentTitleAccent: "Corporate Styling",
  sections: [
    {
      heading: "Corporate event styling, hired by the piece",
      body: (
        <>
          <p>
            Momentz Events hires out corporate event styling in Brisbane for work functions, product launches, awards nights and end-of-year parties. You hire the pieces you need, and we deliver, set up and pack down so your team does not have to carry decor. Several of our products, such as the white round backdrop, gazebos and hot water urn, are described as suited to corporate functions.
          </p>
          <p>
            Browse the full <Link href="/hire" className="underline">party hire catalogue</Link> for tables, chairs and equipment.
          </p>
        </>
      ),
    },
    {
      heading: "Stage, entrance and photo areas",
      body: (
        <>
          <p>
            For a stage or presentation area, the <Link href="/hire/white-round-backdrop-hire-brisbane" className="underline">white round backdrop</Link> works as a clean surface for signage or lighting, and the <Link href="/hire/led-stage-light-hire-brisbane" className="underline">LED stage light</Link> adds colour. For arrivals, roll out the <Link href="/hire/red-carpet-hire-brisbane" className="underline">red carpet</Link>. The <Link href="/hire/360-degree-photo-booth-hire-brisbane" className="underline">360 degree photo booth</Link> gives guests something to do and share.
          </p>
        </>
      ),
    },
    {
      heading: "Cocktail functions and outdoor events",
      body: (
        <>
          <p>
            Cocktail-style events need bar tables, so see the <Link href="/hire/cocktail-bar-table-hire-brisbane" className="underline">cocktail bar table</Link>. For an outdoor function, add <Link href="/hire/festoon-lights-hire-brisbane" className="underline">festoon lights</Link> and a <Link href="/hire/gazebo-6x3-hire-brisbane" className="underline">6x3 gazebo</Link>, plus a <Link href="/hire/pedestal-fan-hire-brisbane" className="underline">pedestal fan</Link> if you expect heat.
          </p>
        </>
      ),
    },
    {
      heading: "Christmas party decorations",
      body: (
        <>
          <p>
            End-of-year bookings fill up in October and November, so plan early. For a festive feel, use the <Link href="/hire/snowflake-machine-hire-brisbane" className="underline">snowflake machine</Link> and <Link href="/hire/fairy-lights-hire-brisbane" className="underline">fairy lights</Link>, and a <Link href="/hire/lets-party-neon-sign-hire-brisbane" className="underline">Let's Party</Link> or <Link href="/hire/happy-new-year-neon-sign-hire-brisbane" className="underline">Happy New Year</Link> neon sign. We also hire Christmas-themed backdrops; browse the <Link href="/hire/backdrops" className="underline">backdrop hire</Link> category or ask us what is available for your date.
          </p>
          <p>
            For more planning ideas, read our <Link href="/blog/eofy-party-planning-brisbane" className="underline">EOFY party planning guide</Link>.
          </p>
        </>
      ),
    },
    {
      heading: "Planning and booking",
      body: (
        <>
          <p>
            Send us your date, venue, guest numbers and the pieces you like. We reply with a free, no-obligation quote, usually within 24 hours. Pricing depends on the pieces, your date and your delivery location, and each product page shows that item&apos;s hire price. Weekends book out, so enquire early.
          </p>
          <p>
            We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. You can find us at 41 Venner Road, Annerley QLD 4103 or call +61 411 392 930.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What corporate event decorations can I hire in Brisbane?",
      answer:
        "We hire backdrops, festoon lights, cocktail bar tables, a red carpet, LED stage lighting, neon signs, a 360 photo booth, gazebos and more. Browse the hire catalogue or tell us your event and we will suggest a combination.",
    },
    {
      question: "Can you style a Christmas party?",
      answer:
        "Yes. Use fairy lights, a snowflake machine and neon signs, and ask us about Christmas-themed backdrops for your date.",
    },
    {
      question: "How much does corporate event hire cost?",
      answer:
        "Each item has its own hire price on its product page, and your total depends on the pieces, your date and delivery. Contact us for a free, no-obligation quote.",
    },
    {
      question: "How early should I book a Christmas function?",
      answer:
        "End-of-year dates book out, so enquire as early as you can. We will always try to help with shorter notice where our inventory allows.",
    },
    {
      question: "Do you deliver and set up?",
      answer:
        "Yes. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
    },
  ],
  finalCtaHeadline: "Ready to Style Your Corporate Event?",
  finalCtaText: "Get in touch for a free, no-obligation quote on corporate event styling and Christmas party decorations in Brisbane.",
  related: [
    { label: "Party Hire Brisbane", href: "/hire" },
    { label: "Lighting Hire Brisbane", href: "/hire/lighting" },
    { label: "Photo Booth Hire Brisbane", href: "/hire/photo-booth-and-effects" },
    { label: "All Services", href: "/services" },
  ],
};

export const metadata = buildServiceMetadata(cfg);

export default function Page() {
  return <ConfigPage cfg={cfg} />;
}
