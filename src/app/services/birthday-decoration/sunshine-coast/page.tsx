import { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/service-pages/ServicePageTemplate";
import { buildServicePageJsonLd, BIRTHDAY_HERO_SLIDES } from "@/lib/servicePageSeo";
import { HIRE_ITEMS, hireHref } from "@/components/service-pages/productImages";

const PATH = "/services/birthday-decoration/sunshine-coast";
const HERO_IMAGE = BIRTHDAY_HERO_SLIDES[0].src;
const TITLE = "Birthday Decoration Hire Sunshine Coast | Momentz Events";
const DESCRIPTION =
  "Hire birthday party decorations on the Sunshine Coast — themed backdrops, neon signs & fairy lights for kids' and milestone birthdays. Enquire today!";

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
  { name: "Sunshine Coast", path: PATH },
];

const FAQS = [
  {
    question: "Do you deliver birthday decoration hire to the Sunshine Coast?",
    answer:
      "Yes — we deliver, set up and pack down birthday decoration hire across the Sunshine Coast, from home parties to hired venues. Let us know your suburb when you enquire.",
  },
  {
    question: "What birthday decoration hire items are available on the Sunshine Coast?",
    answer:
      "Our full range travels to the Sunshine Coast — themed kids' backdrops, milestone neon signs, fairy lights and plinths, the same inventory we use for our Brisbane parties.",
  },
  {
    question: "Can you decorate a milestone birthday on the Sunshine Coast?",
    answer:
      "Yes — our milestone neon signs, gold plinths and backdrop options suit 18th, 21st and other milestone birthdays. Tell us the milestone and we'll suggest a styling package.",
  },
  {
    question: "How far ahead should I book birthday decoration hire on the Sunshine Coast?",
    answer:
      "We recommend enquiring 2–3 weeks ahead where possible, especially for weekend parties, though we'll try to accommodate shorter notice where our inventory allows.",
  },
  {
    question: "Do you set up in time for an afternoon Sunshine Coast party?",
    answer:
      "Yes. We agree a delivery and setup window with you in advance and aim to finish well before guests arrive.",
  },
  {
    question: "Can you set up on a sloping or windy Sunshine Coast yard?",
    answer:
      "Tell us about your yard when you enquire. We can suggest which backdrops and signs stand best on uneven or exposed ground.",
  },
];

export default function Page() {
  const jsonLd = buildServicePageJsonLd({
    path: PATH,
    name: "Birthday Decoration Hire",
    description: DESCRIPTION,
    areaServed: ["Sunshine Coast"],
    image: HERO_IMAGE,
    breadcrumbs: BREADCRUMBS,
    faqs: FAQS,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicePageTemplate
        breadcrumbs={BREADCRUMBS}
        eyebrow="BIRTHDAY DECORATION HIRE · SUNSHINE COAST"
        headlineMain="Birthday Decoration Hire on the"
        headlineAccent="Sunshine Coast"
        directAnswer="Momentz Events delivers birthday decoration hire across the Sunshine Coast for kids' parties and milestone celebrations — themed backdrops, neon signs, fairy lights and plinths from our own inventory, delivered and set up at your home or venue."
        heroImageSrc={HERO_IMAGE}
        heroImageAlt={BIRTHDAY_HERO_SLIDES[0].alt}
        heroSlides={BIRTHDAY_HERO_SLIDES}
        trustPoints={[
          "Delivery & setup across the Sunshine Coast",
          "40+ themed backdrop designs in stock",
          "Milestone neon signs & fairy lights available",
          "Simple online enquiry — we reply within 24 hours",
        ]}
        includedTitleMain="What's"
        includedTitleAccent="Included"
        includedIntro="Real pieces from our hire inventory, delivered to your Sunshine Coast party."
        includedItems={[
          {
            name: "Happy Birthday Backdrop",
            description: "A classic celebratory backdrop that suits any birthday theme.",
            href: hireHref(HIRE_ITEMS.HAPPY_BIRTHDAY_BACKDROP.slug),
            image: HIRE_ITEMS.HAPPY_BIRTHDAY_BACKDROP.image,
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
            name: "Golden Plinths",
            description: "A set of gold plinths for cake, gifts or party signage.",
            href: hireHref(HIRE_ITEMS.GOLD_PLINTHS_SET.slug),
            image: HIRE_ITEMS.GOLD_PLINTHS_SET.image,
          },
        ]}
        contentTitleMain="Planning Guide:"
        contentTitleAccent="Sunshine Coast Parties"
        contentSections={[
          {
            heading: "Birthday decorations for the Sunshine Coast",
            body: (
              <>
                <p>
                  Momentz Events delivers birthday party decorations to the Sunshine Coast from Annerley, Brisbane. Hire one backdrop or a full setup and we deliver, set up and pack down at your home, hall or venue. Because the Sunshine Coast is a longer drive from Brisbane, we agree a delivery window with you in advance.
                </p>
                <p>
                  Your quote confirms the delivery fee for your address and date.
                </p>
              </>
            ),
          },
          {
            heading: "Themes for kids",
            body: (
              <>
                <p>
                  Popular choices for Sunshine Coast kids' parties include the <Link href="/hire/unicorn-backdrop-hire-brisbane" className="underline">unicorn backdrop</Link>, the <Link href="/hire/safari-backdrop-hire-brisbane" className="underline">safari backdrop</Link> and the <Link href="/hire/paw-patrol-backdrop-hire-brisbane" className="underline">Paw Patrol backdrop</Link>. For a first birthday, the <Link href="/hire/one-neon-sign-hire-brisbane" className="underline">ONE neon sign</Link> and <Link href="/hire/one-letter-table-hire-brisbane" className="underline">ONE letter table</Link> make a ready-made dessert corner.
                </p>
                <p>
                  Our guide to <Link href="/blog/kids-birthday-backdrop-themes-brisbane" className="underline">kids' birthday backdrop themes</Link> has more ideas.
                </p>
              </>
            ),
          },
          {
            heading: "Adult parties and outdoor gatherings",
            body: (
              <>
                <p>
                  For adult birthdays, a <Link href="/hire/happy-birthday-neon-sign-hire-brisbane" className="underline">Happy Birthday neon sign</Link> or <Link href="/hire/lets-party-neon-sign-hire-brisbane" className="underline">Let's Party neon sign</Link> works in front of a <Link href="/hire/black-round-backdrop-hire-brisbane" className="underline">black round backdrop</Link> or <Link href="/hire/white-round-backdrop-hire-brisbane" className="underline">white round backdrop</Link>. Add <Link href="/hire/festoon-lights-hire-brisbane" className="underline">festoon lights</Link> for a backyard or deck.
                </p>
                <p>
                  If you are hosting outside, ask about gazebo hire to give guests shade and shelter.
                </p>
              </>
            ),
          },
          {
            heading: "Booking a Sunshine Coast party",
            body: (
              <>
                <p>
                  Send us your date, address, theme and wish list for a free, no-obligation quote, usually within 24 hours. Weekends book out, so enquire early. See our <Link href="/services/birthday-decoration/brisbane" className="underline">Brisbane party decorations</Link> or our <Link href="/services/wedding-decoration/sunshine-coast" className="underline">Sunshine Coast wedding decorations</Link> for more.
                </p>
              </>
            ),
          },
          {
            heading: "Making the delivery work on the Sunshine Coast",
            body: (
              <>
                <p>
                  Because delivery to the Sunshine Coast takes longer than a local run, we agree an arrival window with you before the day and aim to finish setup well before your guests arrive. For afternoon parties we usually suggest a morning setup, and for evening parties an early afternoon setup.
                </p>
                <p>
                  Backyard parties are common here. Tell us about the ground surface, power and any steps or gates so that we can bring the right pieces and plan how to position them. If your yard is windy or sloping, we can suggest which backdrops will stand best.
                </p>
                <p>
                  Pack down is part of the service, so you do not need to clear anything away at the end of the party.
                </p>
              </>
            ),
          },
          {
            heading: "Choosing pieces for your Sunshine Coast party",
            body: (
              <>
                <p>
                  Match the scale of the pieces to the space. A small unit courtyard suits one round backdrop and a single plinth, while a large garden can handle a wide backdrop, signage, a dessert table and festoon lighting overhead. Tell us the approximate size of the area and the number of guests and we will recommend a combination.
                </p>
                <p>
                  Colour matters too. If you already have balloons, a cake or outfits chosen, send us the colours and we will help you pick backdrops and plinths that complement them.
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
            description: "Full delivery, setup and pack-down across the Sunshine Coast.",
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
        finalCtaHeadline="Planning a Sunshine Coast Birthday Party?"
        finalCtaText="Get in touch for a free, no-obligation quote on birthday decoration hire delivered to your Sunshine Coast party."
        relatedPages={[
          { label: "Birthday Decoration Hire Brisbane", href: "/services/birthday-decoration/brisbane" },
          { label: "Wedding Decoration Hire Sunshine Coast", href: "/services/wedding-decoration/sunshine-coast" },
          { label: "Event Decoration Hire — Gold Coast, Sunshine Coast & Toowoomba", href: "/services/regional-qld" },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
