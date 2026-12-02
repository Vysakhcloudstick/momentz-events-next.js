import {
  ORG_ID,
  SERVICE_AREAS,
  absoluteUrl,
  buildAggregateRating,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  type FaqItem,
} from "./servicePageSeo";

export const HIRE_PATH = "/hire";
export const HIRE_TITLE = "Party Hire Brisbane | Backdrops, Neon & Decor Hire";
export const HIRE_DESCRIPTION =
  "Party hire in Brisbane: backdrops, neon signs, plinths, gazebos and a 360 photo booth. 5.0 from 35 Google reviews. Delivery and setup. Free quote.";
export const HIRE_KEYWORDS =
  "party equipment rental brisbane, party equipment hire brisbane, party hire brisbane, event hire brisbane, backdrop hire brisbane, neon sign hire brisbane, gazebo hire brisbane, photo booth hire brisbane";

export const HIRE_FAQS: FaqItem[] = [
  {
    question: "Where can I hire party equipment in Brisbane?",
    answer:
      "Momentz Events is a Brisbane party equipment rental service based in Annerley, rated 5.0 from 35 Google reviews. You can browse and book backdrops, neon signs, plinths, gazebos, lighting, tables, chairs, a 360 degree photo booth and more on this page, with delivery, setup and pack down available across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
  },
  {
    question: "Which company offers party equipment rental with delivery and setup in Brisbane?",
    answer:
      "Momentz Events delivers, sets up and packs down party equipment and decor hire across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Clients in our Google reviews describe the team as professional, creative and easy to work with, with affordable pricing.",
  },
  {
    question: "Is Momentz Events a good party equipment rental company in Brisbane?",
    answer:
      "Momentz Events holds a 5.0 rating from 35 Google reviews. Reviewers mention professional service, creative styling, clear communication and good value for engagement parties, weddings and birthdays. You can read every review on our Google Business Profile.",
  },
  {
    question: "Where is Momentz Events located and how do I contact you?",
    answer:
      "We are based at 41 Venner Road, Annerley QLD 4103, in Brisbane's inner south. Call or WhatsApp +61 411 392 930, or use the contact page with your date, venue and the items you'd like to hire.",
  },
  {
    question: "How much does party equipment hire cost in Brisbane?",
    answer:
      "Each item on this page has its own hire price on its product page. Your total depends on the items you choose, your date and your venue or delivery location. Contact us for a free, no-obligation quote.",
  },
  {
    question: "What party equipment can I rent from Momentz Events in Brisbane?",
    answer:
      "Our rental catalogue covers party and event styling equipment: standard and themed backdrops, neon signs and fairy lights, plinths, cake tables and stands, gazebos, tables, chairs and linen, artificial flower pieces, welcome signs, a 360 degree photo booth, and special effects such as cold spark and snowflake machines. Every item is listed with photos on this page.",
  },
  {
    question: "Do you deliver and set up party equipment hire in Brisbane?",
    answer:
      "Yes, we deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Tell us your suburb or venue when you enquire and we'll confirm delivery details for your date.",
  },
  {
    question: "Can I hire a single item, or do I have to book a full package?",
    answer:
      "You can hire a single backdrop or a full setup, whichever suits your space and budget. Add the items you like to your booking, or contact us and we'll help you choose what works together.",
  },
  {
    question: "How do I get a quote for party equipment rental?",
    answer:
      "Add your items to the booking cart or contact us with your date, venue and the pieces you're interested in. We'll reply with a free, no-obligation quote, usually within 24 hours.",
  },
  {
    question: "How far in advance should I book party equipment hire?",
    answer:
      "Weekend dates book out ahead of time, so we recommend enquiring 6–8 weeks before your event where possible. We'll always try to help with shorter notice where our inventory allows.",
  },
  {
    question: "What events do you hire party equipment for?",
    answer:
      "Weddings, engagement parties, birthdays, holy communions, graduations and anniversaries, as well as private and community celebrations across Brisbane and south-east Queensland.",
  },
  {
    question: "What if I can't find the item I need?",
    answer:
      "Contact our team. We can source or create custom pieces for your event, including customised welcome signs and themed backdrops.",
  },
];

interface HireProductLike {
  title?: string;
  productSlug?: string;
}

export function buildHirePageJsonLd(products: HireProductLike[]) {
  const url = absoluteUrl(HIRE_PATH);
  const items = products.filter((p) => p?.title && p?.productSlug);

  const graph: any[] = [
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: HIRE_TITLE.replace(" | Momentz Events", ""),
      description: HIRE_DESCRIPTION,
      about: { "@id": `${url}#service` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      ...(items.length ? { mainEntity: { "@id": `${url}#catalogue` } } : {}),
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      serviceType: "Party equipment rental",
      name: "Party Hire Brisbane",
      description: HIRE_DESCRIPTION,
      provider: { "@id": ORG_ID },
      areaServed: SERVICE_AREAS.map((a) => ({
        "@type": "City",
        name: a,
        containedInPlace: { "@type": "State", name: "Queensland" },
      })),
      url,
      aggregateRating: buildAggregateRating(),
    },
    { ...buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Hire", path: HIRE_PATH }]), "@id": `${url}#breadcrumb` },
    buildFaqJsonLd(HIRE_FAQS),
  ];

  if (items.length) {
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#catalogue`,
      name: "Party equipment hire catalogue",
      numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: String(p.title).trim(),
        url: absoluteUrl(`/hire/${p.productSlug}`),
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
