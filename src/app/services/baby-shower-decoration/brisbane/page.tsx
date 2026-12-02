import Link from "next/link";
import ConfigPage, { buildServiceMetadata, type ServicePageConfig } from "@/components/service-pages/ConfigPage";

const cfg: ServicePageConfig = {
  path: "/services/baby-shower-decoration/brisbane",
  title: "Baby Shower & Gender Reveal Decorations Brisbane",
  description:
    "Baby shower and gender reveal decorations in Brisbane: Oh Baby and Boy or Girl backdrops, neon signs and a BABY letter table. Free quote.",
  breadcrumbName: "Baby Shower Decorations",
  jsonName: "Baby Shower and Gender Reveal Decoration Hire",
  eyebrow: "BABY SHOWER & GENDER REVEAL DECORATIONS · BRISBANE",
  headlineMain: "Baby Shower Decorations in",
  headlineAccent: "Brisbane",
  directAnswer:
    "Momentz Events hires baby shower and gender reveal decorations in Brisbane: Oh Baby and baby shower backdrops, a Boy or Girl backdrop and neon sign, an Oh Baby neon sign and an oversized BABY letter dessert table, delivered and set up for your celebration.",
  includedIntro: "Real pieces from our Brisbane hire inventory for baby showers and gender reveals.",
  items: [
    { slug: "oh-baby-backdrop-hire-brisbane", description: "A gold Oh Baby circle framed by watercolour pink flowers." },
    { slug: "baby-shower-backdrop-hire-brisbane", description: "A watercolour blue elephant and rabbit holding balloons." },
    { slug: "crowned-baby-shower-backdrop-hire-brisbane", description: "A navy and gold crown backdrop welcoming a crowned baby." },
    { slug: "pink-teddy-bear-backdrop-hire-brisbane", description: "A pink crowned teddy bear princess set with pedestals." },
    { slug: "boy-or-girl-backdrop-hire-brisbane", description: "A pink and blue backdrop made for a playful gender reveal." },
    { slug: "boy-or-girl-neon-sign-hire-brisbane", description: "A Boy or Girl LED neon sign to light up the reveal." },
    { slug: "oh-baby-neon-sign-hire-brisbane", description: "An Oh Baby LED neon sign for the photo corner." },
    { slug: "baby-letter-dessert-table-hire-brisbane", description: "Oversized BABY letter blocks for the dessert table." },
    { slug: "white-plinth-hire-brisbane", description: "White plinths for the cake, cupcakes and keepsakes." },
  ],
  contentTitleMain: "A Brisbane Guide to",
  contentTitleAccent: "Baby Shower Styling",
  sections: [
    {
      heading: "Baby shower decorations, hired by the piece",
      body: (
        <>
          <p>
            Momentz Events hires out baby shower decorations in Brisbane so you can style the celebration without buying decor you will use once. Most baby showers are built around a backdrop, a dessert table and a photo moment. Pick one or two features, and we deliver, set up and pack down.
          </p>
          <p>
            Browse the full <Link href="/hire" className="underline">party hire catalogue</Link> for tables, chairs and linen if you are hosting a larger group.
          </p>
        </>
      ),
    },
    {
      heading: "Backdrops for a baby shower",
      body: (
        <>
          <p>
            Choose the backdrop first, since it sets the colours. The <Link href="/hire/oh-baby-backdrop-hire-brisbane" className="underline">Oh Baby backdrop</Link> has a gold circle with pink watercolour flowers, the <Link href="/hire/baby-shower-backdrop-hire-brisbane" className="underline">baby shower backdrop</Link> shows a blue elephant and rabbit with balloons, and the <Link href="/hire/crowned-baby-shower-backdrop-hire-brisbane" className="underline">crowned baby shower backdrop</Link> is navy with a gold crown. For a girl, see the <Link href="/hire/pink-teddy-bear-backdrop-hire-brisbane" className="underline">pink teddy bear backdrop</Link>.
          </p>
          <p>
            See the <Link href="/hire/backdrops" className="underline">backdrop hire</Link> category for more designs.
          </p>
        </>
      ),
    },
    {
      heading: "Gender reveal party decorations",
      body: (
        <>
          <p>
            For a gender reveal, the <Link href="/hire/boy-or-girl-backdrop-hire-brisbane" className="underline">Boy or Girl backdrop</Link> is split between pink and blue and asks the question for you. Add the <Link href="/hire/boy-or-girl-neon-sign-hire-brisbane" className="underline">Boy or Girl neon sign</Link> for a glowing feature, and set the reveal on a <Link href="/hire/white-plinth-hire-brisbane" className="underline">white plinth</Link> in front.
          </p>
          <p>
            Tell us your reveal plan when you enquire, so we can suggest the best spot for the setup.
          </p>
        </>
      ),
    },
    {
      heading: "The dessert table",
      body: (
        <>
          <p>
            The <Link href="/hire/baby-letter-dessert-table-hire-brisbane" className="underline">BABY letter table</Link> gives you an oversized, ready-made centrepiece for cake and sweets, and the <Link href="/hire/oh-baby-neon-sign-hire-brisbane" className="underline">Oh Baby neon sign</Link> sits well beside it. Add <Link href="/hire/fairy-lights-hire-brisbane" className="underline">fairy lights</Link> and <Link href="/hire/flower-wreath-hire-brisbane" className="underline">a flower wreath</Link> to soften the look.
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
            Planning a first birthday after the baby arrives? See our <Link href="/services/birthday-decoration/brisbane" className="underline">party decorations in Brisbane</Link> page. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. You can find us at 41 Venner Road, Annerley QLD 4103 or call +61 411 392 930.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What baby shower decorations can I hire in Brisbane?",
      answer:
        "We hire Oh Baby, baby shower, crowned baby and pink teddy bear backdrops, a Boy or Girl backdrop and neon sign, an Oh Baby neon sign, a BABY letter dessert table, plinths and fairy lights.",
    },
    {
      question: "Can you decorate a gender reveal party?",
      answer:
        "Yes. We hire a Boy or Girl backdrop and neon sign, and you can add plinths and lighting. Tell us your plan for the reveal when you enquire.",
    },
    {
      question: "How much does baby shower decoration hire cost?",
      answer:
        "Each item has its own hire price on its product page, and your total depends on the pieces, your date and delivery. Contact us for a free, no-obligation quote.",
    },
    {
      question: "Do you deliver and set up baby shower decorations?",
      answer:
        "Yes. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
    },
    {
      question: "How far ahead should I book?",
      answer:
        "Weekend dates book out, so we suggest enquiring 6 to 8 weeks ahead where possible. We will always try to help with shorter notice where our inventory allows.",
    },
  ],
  finalCtaHeadline: "Ready to Style Your Baby Shower?",
  finalCtaText: "Get in touch for a free, no-obligation quote on baby shower and gender reveal decorations in Brisbane.",
  related: [
    { label: "Party Decorations Brisbane", href: "/services/birthday-decoration/brisbane" },
    { label: "Balloon Arches & Garlands Brisbane", href: "/services/balloon-decoration/brisbane" },
    { label: "Christening Decorations Brisbane", href: "/services/christening-baptism-decoration/brisbane" },
    { label: "Party Hire Brisbane", href: "/hire" },
    { label: "All Services", href: "/services" },
  ],
};

export const metadata = buildServiceMetadata(cfg);

export default function Page() {
  return <ConfigPage cfg={cfg} />;
}
