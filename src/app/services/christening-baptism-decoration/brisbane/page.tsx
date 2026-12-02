import Link from "next/link";
import ConfigPage, { buildServiceMetadata, type ServicePageConfig } from "@/components/service-pages/ConfigPage";

const cfg: ServicePageConfig = {
  path: "/services/christening-baptism-decoration/brisbane",
  title: "Christening & Baptism Decorations Brisbane | Momentz",
  description:
    "Christening and baptism decorations in Brisbane: God Bless and Baptism backdrops, white plinths and a flower wreath. Delivery and setup. Free quote.",
  breadcrumbName: "Christening & Baptism Decorations",
  jsonName: "Christening and Baptism Decoration Hire",
  eyebrow: "CHRISTENING & BAPTISM DECORATIONS · BRISBANE",
  headlineMain: "Christening and Baptism Decorations in",
  headlineAccent: "Brisbane",
  directAnswer:
    "Momentz Events hires christening and baptism decorations in Brisbane: a Baptism backdrop, God Bless eucalyptus and blue floral backdrops, white plinths, a flower wreath and white tablecloths, delivered and set up for your celebration.",
  includedIntro: "Real pieces from our Brisbane hire inventory for christenings and baptisms.",
  items: [
    { slug: "baptism-backdrop-hire-brisbane", description: "A sage green backdrop with a white cross and botanical pedestal covers." },
    { slug: "god-bless-eucalyptus-backdrop-hire-brisbane", description: "A eucalyptus wreath backdrop with a gold cross and God Bless script." },
    { slug: "god-bless-blue-floral-backdrop-hire-brisbane", description: "A blue and white floral God Bless backdrop with a golden cross." },
    { slug: "white-plinth-hire-brisbane", description: "White plinths for the cake, sweets and keepsakes." },
    { slug: "flower-wreath-hire-brisbane", description: "A white and cream wreath for a wall, table or entrance." },
    { slug: "white-round-tablecloth-hire-brisbane", description: "A full-drop white tablecloth for guest and cake tables." },
    { slug: "fairy-lights-hire-brisbane", description: "Soft lights for an afternoon or evening celebration." },
    { slug: "gold-cake-stand-hire-brisbane", description: "A cake stand to give the cake some height." },
  ],
  contentTitleMain: "A Brisbane Guide to",
  contentTitleAccent: "Christening Styling",
  sections: [
    {
      heading: "Christening and baptism decorations, hired by the piece",
      body: (
        <>
          <p>
            Momentz Events hires out christening and baptism decorations in Brisbane for celebrations at home, in a hall or at a function centre. Hire a single backdrop or style the whole celebration, and we deliver, set up and pack down so you can focus on the family.
          </p>
          <p>
            For Holy Communion celebrations, see our <Link href="/services/holy-communion-decoration/brisbane" className="underline">Holy Communion decorations</Link> page. Many of the same pieces suit both.
          </p>
        </>
      ),
    },
    {
      heading: "Backdrops",
      body: (
        <>
          <p>
            The backdrop is usually the centrepiece. The <Link href="/hire/baptism-backdrop-hire-brisbane" className="underline">Baptism backdrop</Link> has a calm sage green tone with a white cross and botanical pedestal covers, and the listing notes it can be personalised with custom script lettering. The <Link href="/hire/god-bless-eucalyptus-backdrop-hire-brisbane" className="underline">God Bless eucalyptus backdrop</Link> has a natural wreath and a gold cross, while the <Link href="/hire/god-bless-blue-floral-backdrop-hire-brisbane" className="underline">God Bless blue floral backdrop</Link> has a soft blue palette.
          </p>
          <p>
            See more in our <Link href="/hire/backdrops" className="underline">backdrop hire</Link> category.
          </p>
        </>
      ),
    },
    {
      heading: "Table and cake styling",
      body: (
        <>
          <p>
            Set the cake on a <Link href="/hire/gold-cake-stand-hire-brisbane" className="underline">cake stand</Link> or <Link href="/hire/white-plinth-hire-brisbane" className="underline">white plinths</Link> in front of the backdrop, and dress the tables with <Link href="/hire/white-round-tablecloth-hire-brisbane" className="underline">white round tablecloths</Link>. A <Link href="/hire/flower-wreath-hire-brisbane" className="underline">flower wreath</Link> adds a soft floral accent, and <Link href="/hire/fairy-lights-hire-brisbane" className="underline">fairy lights</Link> warm the space for a late-afternoon celebration.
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
      question: "What do I need to hire for a christening or baptism party?",
      answer:
        "Most families hire a backdrop, plinths or a cake stand for the cake and sweets, and tablecloths for the guest tables. Tell us your guest numbers and venue and we will suggest a combination.",
    },
    {
      question: "Can the baptism backdrop be personalised?",
      answer:
        "The product description notes custom script lettering is possible. Contact us with your wording and date to confirm.",
    },
    {
      question: "How much does christening decoration hire cost?",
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
  finalCtaHeadline: "Ready to Style Your Christening?",
  finalCtaText: "Get in touch for a free, no-obligation quote on christening and baptism decorations in Brisbane.",
  related: [
    { label: "Holy Communion Decorations Brisbane", href: "/services/holy-communion-decoration/brisbane" },
    { label: "Baby Shower Decorations Brisbane", href: "/services/baby-shower-decoration/brisbane" },
    { label: "Party Hire Brisbane", href: "/hire" },
    { label: "All Services", href: "/services" },
  ],
};

export const metadata = buildServiceMetadata(cfg);

export default function Page() {
  return <ConfigPage cfg={cfg} />;
}
