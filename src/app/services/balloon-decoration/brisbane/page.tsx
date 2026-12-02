import Link from "next/link";
import ConfigPage, { buildServiceMetadata, type ServicePageConfig } from "@/components/service-pages/ConfigPage";
import { BIRTHDAY_HERO_SLIDES } from "@/lib/servicePageSeo";

// TODO (confirm with client): balloon price tiers, sizes and add-ons, and dedicated balloon photos.
// Until then the page says pricing is confirmed in the quote and uses our real birthday styling photos.
const cfg: ServicePageConfig = {
  path: "/services/balloon-decoration/brisbane",
  title: "Balloon Arch & Garland Brisbane | Momentz Events",
  description:
    "Balloon arches and garlands in Brisbane for birthdays and baby showers, styled with backdrop hire. Delivery and setup. Get a free quote.",
  breadcrumbName: "Balloon Arches & Garlands",
  jsonName: "Balloon Arch and Garland Styling",
  eyebrow: "BALLOON ARCHES & GARLANDS · BRISBANE",
  headlineMain: "Balloon Arches and Garlands in",
  headlineAccent: "Brisbane",
  directAnswer:
    "Momentz Events styles balloon arches and garlands in Brisbane for birthdays, baby showers and parties, on their own or with a backdrop hire. We deliver and set up, and confirm pricing in your quote.",
  heroSlides: BIRTHDAY_HERO_SLIDES,
  includedIntro: "Backdrops and display pieces that go with balloon styling, from our Brisbane hire inventory.",
  items: [
    { slug: "white-round-backdrop-hire-brisbane", description: "A glossy white backdrop that suits a garland in any colour." },
    { slug: "black-round-backdrop-hire-brisbane", description: "A black round backdrop for metallic or neon-style garlands." },
    { slug: "happy-birthday-backdrop-hire-brisbane", description: "A black and gold Happy Birthday backdrop with pedestal covers." },
    { slug: "white-plinth-hire-brisbane", description: "White plinths for the cake and desserts." },
    { slug: "gold-plinths-set-hire-brisbane", description: "Gold plinths for a glamorous dessert display." },
    { slug: "fairy-lights-hire-brisbane", description: "Soft lights to finish the photo corner." },
  ],
  contentTitleMain: "A Brisbane Guide to",
  contentTitleAccent: "Balloon Styling",
  sections: [
    {
      heading: "Balloon garlands and arches in Brisbane",
      body: (
        <>
          <p>
            Momentz Events styles balloon garlands and balloon arches for parties in Brisbane. A garland frames a backdrop or a dessert table, and an arch makes an entrance or a photo spot. Our own birthday photos on this page show balloon garlands on 10th, 21st and other birthday backdrops.
          </p>
          <p>
            You can add balloon styling to a backdrop hire, or ask for balloons on their own. Pricing depends on the size, the colours and the design, so we confirm it in your quote.
          </p>
        </>
      ),
    },
    {
      heading: "Balloon garlands with a backdrop",
      body: (
        <>
          <p>
            The most popular combination is a backdrop with a garland around it. A <Link href="/hire/white-round-backdrop-hire-brisbane" className="underline">white round backdrop</Link> or <Link href="/hire/black-round-backdrop-hire-brisbane" className="underline">black round backdrop</Link> is a clean base for a garland in your colours, and a <Link href="/hire/happy-birthday-backdrop-hire-brisbane" className="underline">Happy Birthday backdrop</Link> suits a metallic garland.
          </p>
          <p>
            Add <Link href="/hire/white-plinth-hire-brisbane" className="underline">white plinths</Link> for the cake and a <Link href="/hire/fairy-lights-hire-brisbane" className="underline">set of fairy lights</Link> for evening photos.
          </p>
        </>
      ),
    },
    {
      heading: "Balloons for baby showers and birthdays",
      body: (
        <>
          <p>
            Balloons suit baby showers, first birthdays and milestone parties. See our <Link href="/services/baby-shower-decoration/brisbane" className="underline">baby shower decorations</Link> for backdrops and a BABY letter table, or our <Link href="/services/birthday-decoration/brisbane" className="underline">party decorations in Brisbane</Link> for themed backdrops and neon signs. Tell us your colours and theme when you enquire.
          </p>
        </>
      ),
    },
    {
      heading: "Planning and booking",
      body: (
        <>
          <p>
            Send us your date, venue, colours and the size of space you want to fill. We reply with a free, no-obligation quote, usually within 24 hours. Balloons are best set up close to the event, so we agree a delivery and setup time with you. Weekends book out, so enquire early.
          </p>
          <p>
            We deliver across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. You can find us at 41 Venner Road, Annerley QLD 4103 or call +61 411 392 930.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do you do balloon arches and garlands in Brisbane?",
      answer:
        "Yes. We style balloon garlands and arches for parties, including birthdays and baby showers. Tell us your colours, date and venue for a quote.",
    },
    {
      question: "Can I add balloons to a backdrop hire?",
      answer:
        "Yes. Many clients add a balloon garland around a hired backdrop. Ask us when you enquire.",
    },
    {
      question: "How much does a balloon arch or garland cost?",
      answer:
        "Pricing depends on the size, colours and design, so we confirm it in your quote. Contact us for a free, no-obligation quote.",
    },
    {
      question: "How far ahead should I book balloon styling?",
      answer:
        "Weekend dates book out, so we suggest enquiring 6 to 8 weeks ahead where possible. We will always try to help with shorter notice.",
    },
    {
      question: "Do you deliver and set up balloons?",
      answer:
        "Yes. We deliver and set up across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. We agree the setup time with you in advance.",
    },
  ],
  finalCtaHeadline: "Ready to Style Your Party with Balloons?",
  finalCtaText: "Get in touch for a free, no-obligation quote on balloon arches and garlands in Brisbane.",
  related: [
    { label: "Party Decorations Brisbane", href: "/services/birthday-decoration/brisbane" },
    { label: "Baby Shower Decorations Brisbane", href: "/services/baby-shower-decoration/brisbane" },
    { label: "Backdrop Hire Brisbane", href: "/hire/backdrops" },
    { label: "All Services", href: "/services" },
  ],
};

export const metadata = buildServiceMetadata(cfg, BIRTHDAY_HERO_SLIDES[0].src);

export default function Page() {
  return <ConfigPage cfg={cfg} />;
}
