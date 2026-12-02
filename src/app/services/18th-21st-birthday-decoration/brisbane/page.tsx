import Link from "next/link";
import ConfigPage, { buildServiceMetadata, type ServicePageConfig } from "@/components/service-pages/ConfigPage";

const cfg: ServicePageConfig = {
  path: "/services/18th-21st-birthday-decoration/brisbane",
  title: "18th & 21st Birthday Decorations Brisbane | Momentz",
  description:
    "18th and 21st birthday decorations in Brisbane: neon number signs, marquee lights, a 360 photo booth and cold spark machine. Free quote.",
  breadcrumbName: "18th & 21st Birthday Decorations",
  jsonName: "18th and 21st Birthday Decoration Hire",
  eyebrow: "18TH & 21ST BIRTHDAY DECORATIONS · BRISBANE",
  headlineMain: "18th and 21st Birthday Decorations in",
  headlineAccent: "Brisbane",
  directAnswer:
    "Momentz Events hires 18th and 21st birthday decorations in Brisbane: 18 and 21 neon number signs, an Eighteen neon sign, marquee number lights, a cold spark machine and a 360 degree photo booth, delivered and set up for your party.",
  includedIntro: "Real pieces from our Brisbane hire inventory for milestone birthdays.",
  items: [
    { slug: "18th-birthday-neon-sign-hire-brisbane", description: "A warm gold LED 18 sign for the photo corner." },
    { slug: "21st-birthday-neon-sign-hire-brisbane", description: "A 21 LED neon sign for a 21st celebration." },
    { slug: "eighteen-neon-sign-hire-brisbane", description: "An Eighteen neon sign for a different look." },
    { slug: "sweet-16-neon-sign-hire-brisbane", description: "A purple Sweet 16 sign for a younger milestone." },
    { slug: "marquee-number-lights-hire-brisbane", description: "Full 0 to 9 LED number set for any age or year." },
    { slug: "360-degree-photo-booth-hire-brisbane", description: "A 360 degree video booth with a rotating camera." },
    { slug: "cold-sparkular-machine-hire-brisbane", description: "Cold spark effects for entrances and cake cutting." },
    { slug: "black-round-backdrop-hire-brisbane", description: "A plain black round backdrop for neon signs." },
    { slug: "white-round-backdrop-hire-brisbane", description: "A glossy white round backdrop for a clean look." },
    { slug: "gold-plinths-set-hire-brisbane", description: "Gold plinths for the cake, drinks or a photo display." },
  ],
  contentTitleMain: "A Brisbane Guide to",
  contentTitleAccent: "Milestone Birthdays",
  sections: [
    {
      heading: "18th and 21st birthday decorations, hired by the piece",
      body: (
        <>
          <p>
            An 18th or 21st is as much about the photos and the atmosphere as the cake. Momentz Events hires out the pieces that create that atmosphere in Brisbane, so you can style a backyard, hall or function room for one night. We deliver, set up and pack down.
          </p>
          <p>
            Planning a younger or older milestone? See our general <Link href="/services/birthday-decoration/brisbane" className="underline">party decorations in Brisbane</Link> page.
          </p>
        </>
      ),
    },
    {
      heading: "Neon number signs",
      body: (
        <>
          <p>
            The simplest way to mark the milestone is a neon sign. We hire an <Link href="/hire/18th-birthday-neon-sign-hire-brisbane" className="underline">18 neon sign</Link>, a <Link href="/hire/21st-birthday-neon-sign-hire-brisbane" className="underline">21 neon sign</Link>, an <Link href="/hire/eighteen-neon-sign-hire-brisbane" className="underline">Eighteen neon sign</Link> and a <Link href="/hire/sweet-16-neon-sign-hire-brisbane" className="underline">Sweet 16 neon sign</Link>. Stand a sign in front of a <Link href="/hire/black-round-backdrop-hire-brisbane" className="underline">black round backdrop</Link> or <Link href="/hire/white-round-backdrop-hire-brisbane" className="underline">white round backdrop</Link> and you have a photo corner.
          </p>
          <p>
            For other ages, use <Link href="/hire/marquee-number-lights-hire-brisbane" className="underline">marquee number lights</Link>, which come as a full 0 to 9 set.
          </p>
        </>
      ),
    },
    {
      heading: "Entertainment features",
      body: (
        <>
          <p>
            For a bigger party, add a feature that guests will queue for. The <Link href="/hire/360-degree-photo-booth-hire-brisbane" className="underline">360 degree photo booth</Link> records slow-motion video with a rotating camera, and the <Link href="/hire/cold-sparkular-machine-hire-brisbane" className="underline">cold sparkular machine</Link> creates spark effects for entrances, speeches and cake cutting. Check your venue's rules on effects before you book.
          </p>
        </>
      ),
    },
    {
      heading: "Our 18th vs 21st guide",
      body: (
        <>
          <p>
            Not sure how the two milestones differ in styling? Read our guide to <Link href="/blog/18th-vs-21st-birthday-decoration-hire-brisbane" className="underline">18th vs 21st birthday decoration hire in Brisbane</Link>.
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
      question: "What do I need to hire for an 18th birthday?",
      answer:
        "Many 18th parties use a neon 18 sign, a backdrop, a dessert table with plinths, and fairy lights. Add a 360 photo booth or cold spark machine for a bigger party.",
    },
    {
      question: "Can I hire a 21st neon sign in Brisbane?",
      answer:
        "Yes. We hire a 21 neon sign, and you can add marquee number lights for the year or another number.",
    },
    {
      question: "How much does 18th and 21st decoration hire cost?",
      answer:
        "Each item has its own hire price on its product page, and your total depends on the pieces, your date and delivery. Contact us for a free, no-obligation quote.",
    },
    {
      question: "Do you deliver and set up?",
      answer:
        "Yes. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
    },
    {
      question: "How far ahead should I book?",
      answer:
        "Weekend dates book out, so we suggest enquiring 6 to 8 weeks ahead where possible. We will always try to help with shorter notice where our inventory allows.",
    },
  ],
  finalCtaHeadline: "Ready to Style Your Milestone Birthday?",
  finalCtaText: "Get in touch for a free, no-obligation quote on 18th and 21st birthday decorations in Brisbane.",
  related: [
    { label: "Party Decorations Brisbane", href: "/services/birthday-decoration/brisbane" },
    { label: "Neon Sign Hire Brisbane", href: "/hire/neon-signs" },
    { label: "Photo Booth Hire Brisbane", href: "/hire/photo-booth-and-effects" },
    { label: "All Services", href: "/services" },
  ],
};

export const metadata = buildServiceMetadata(cfg);

export default function Page() {
  return <ConfigPage cfg={cfg} />;
}
