// Crawlable hire category pages (/hire/<slug>). Each Strapi product is assigned to exactly
// one category by categoryFor(), so every product is linked from exactly one category page.
export interface HireCategory {
  slug: string;
  /** Short label for nav chips and breadcrumbs. */
  label: string;
  title: string; // <title>, 60 characters or fewer
  h1: string;
  description: string; // meta description, 155 characters or fewer
  intro: string[]; // 150-300 words in total
  faqs: { question: string; answer: string }[];
  /** Service pages this category is most often hired for. */
  popularFor: { label: string; href: string }[];
}

const SVC = {
  wedding: { label: "Wedding Decorations Brisbane", href: "/services/wedding-decoration/brisbane" },
  birthday: { label: "Party Decorations Brisbane", href: "/services/birthday-decoration/brisbane" },
  engagement: { label: "Engagement Party Decorations Brisbane", href: "/services/engagement-party-decoration/brisbane" },
  communion: { label: "Holy Communion Decorations Brisbane", href: "/services/holy-communion-decoration/brisbane" },
  graduation: { label: "Graduation Decorations Brisbane", href: "/services/graduation-decoration/brisbane" },
  anniversary: { label: "Anniversary Decorations Brisbane", href: "/services/anniversary-decoration/brisbane" },
};
export const SERVICE_LINKS = SVC;

export const HIRE_CATEGORIES: HireCategory[] = [
  {
    slug: "backdrops",
    label: "Backdrops",
    title: "Backdrop Hire Brisbane | Themed & Party Backdrops",
    h1: "Backdrop Hire Brisbane",
    description:
      "Backdrop hire in Brisbane: kids' themed, birthday, baby shower, Christening and gold backdrops. Delivery and setup across Brisbane. Free quote.",
    intro: [
      "Momentz Events hires out party and event backdrops in Brisbane, from character-themed backdrops for children's birthdays to clean round and gold backdrops for adult celebrations. A backdrop is the quickest way to give a party a focal point: guests gather in front of it, photos are taken against it and the cake table usually sits beside it.",
      "The range includes themed backdrops for popular kids' characters and themes, Happy Birthday and milestone birthday backdrops, Oh Baby and baby shower backdrops, Baptism and God Bless backdrops, and plain round backdrops in white and black. For a more formal look, browse the acrylic gold backdrop.",
      "Every backdrop on this page has its own photos, hire price and minimum rental period. Hire one on its own, or pair it with plinths, a neon sign or fairy lights from the rest of our catalogue. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
    ],
    faqs: [
      {
        question: "How much does backdrop hire cost in Brisbane?",
        answer:
          "Each backdrop lists its own hire price per day on its product page. Your total depends on the backdrop, your date and your delivery location, so contact us for a free, no-obligation quote.",
      },
      {
        question: "Can I hire a themed backdrop for a kids' birthday party?",
        answer:
          "Yes. We hire themed backdrops for popular children's characters and themes, as well as Happy Birthday and milestone backdrops. Browse this page or tell us the theme when you enquire and we will confirm what is available.",
      },
      {
        question: "Do you deliver and set up backdrops?",
        answer:
          "Yes. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Tell us your suburb or venue when you enquire and we will confirm delivery for your date.",
      },
      {
        question: "How far ahead should I book a backdrop?",
        answer:
          "Weekend dates book out, so we suggest enquiring 6 to 8 weeks ahead where you can. We will always try to help with shorter notice where our inventory allows.",
      },
    ],
    popularFor: [SVC.birthday, SVC.engagement],
  },
  {
    slug: "neon-signs",
    label: "Neon Signs",
    title: "Neon Sign Hire Brisbane | Wedding & Birthday Signs",
    h1: "Neon Sign Hire Brisbane",
    description:
      "Neon sign hire in Brisbane: Mr & Mrs, Engaged, Happy Birthday, 18th, 21st and Oh Baby signs. Delivery and setup across Brisbane. Free quote.",
    intro: [
      "A neon sign gives a celebration an instant photo moment. Momentz Events hires LED neon signs in Brisbane for weddings, engagement parties, birthdays and baby showers, so you can light up your event without buying a sign you will use once.",
      "Our neon sign range includes Mr & Mrs and Happy Wedding for weddings, an Engaged sign for engagement parties, Happy Birthday, Let's Party and ONE signs for parties, number signs for 18th and 21st birthdays, a Sweet 16 sign, Oh Baby and Boy or Girl signs for baby showers and gender reveals, and a Happy New Year sign.",
      "Neon signs work best in front of a plain backdrop, such as a white round backdrop or a gold acrylic backdrop, and they look strongest once the room is dim. Pair a sign with fairy lights or a plinth display and you have a full photo corner. We deliver and set up across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
    ],
    faqs: [
      {
        question: "How much does neon sign hire cost in Brisbane?",
        answer:
          "Each neon sign lists its own hire price per day on its product page, and your total depends on the sign, your date and your delivery location. Contact us for a free, no-obligation quote.",
      },
      {
        question: "Which neon sign should I hire for a wedding or engagement?",
        answer:
          "For weddings, the Mr & Mrs and Happy Wedding signs are the usual choices. For an engagement party, the Engaged neon sign is made for it. Browse the signs on this page to see each one.",
      },
      {
        question: "Do neon signs need a power point?",
        answer:
          "Our signs are LED neon and need a power source. Tell us about your venue when you enquire and we will confirm what you need for setup.",
      },
      {
        question: "Can I get a custom neon sign?",
        answer:
          "This page lists the signs we hire. If you want a different message, contact us with your idea and we will tell you whether it is something we can help with.",
      },
    ],
    popularFor: [SVC.wedding, SVC.engagement, SVC.birthday],
  },
  {
    slug: "arches-and-flower-walls",
    label: "Arches & Flower Walls",
    title: "Arch & Flower Wall Hire Brisbane | Momentz Events",
    h1: "Arch and Flower Wall Hire Brisbane",
    description:
      "Wedding arch, walkway arch and flower wall hire in Brisbane. Ceremony and reception styling with delivery and setup. Get a free quote.",
    intro: [
      "Arches and flower walls give a ceremony or a stage its shape. Momentz Events hires wedding arches, a lit walkway arch, golden and acrylic arch backdrops and artificial flower walls in Brisbane, delivered and set up for your event.",
      "A walkway arch with lights frames the aisle or a grand entrance. The golden wedding arbour, with its mirrored panels and sheer white drapery, suits a ceremony. Heart and circle arches work as a backdrop for the couple, and the artificial rose flower wall, flower runner and flower wreath add colour and texture without the cost or fragility of fresh flowers.",
      "Most couples use the same arch at the ceremony and again behind the head table at the reception. Tell us your venue when you enquire, since indoor halls, gardens and backyards each affect what size and style will work. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
    ],
    faqs: [
      {
        question: "How much does wedding arch hire cost in Brisbane?",
        answer:
          "Each arch and flower wall lists its own hire price per day on its product page. Your total depends on the pieces you choose, your date and your venue, so contact us for a free, no-obligation quote.",
      },
      {
        question: "Can you set up an arch at an outdoor venue?",
        answer:
          "Yes. We deliver and set up at venues across Brisbane and the surrounding regions. Tell us whether your ceremony is indoors or outdoors and we will suggest pieces that suit the space.",
      },
      {
        question: "Are the flowers real?",
        answer:
          "The flower walls, runner and wreath on this page are artificial, so they look the same on the day and do not wilt in the heat.",
      },
      {
        question: "Can I use the same arch for the ceremony and reception?",
        answer:
          "Yes. Many couples hire one arch or backdrop and move it from the ceremony to the reception. Tell us your plan for the day and we will help you get the most from your hire.",
      },
    ],
    popularFor: [SVC.wedding, SVC.engagement, SVC.anniversary],
  },
  {
    slug: "plinths-and-cake-tables",
    label: "Plinths & Cake Tables",
    title: "Plinth & Cake Table Hire Brisbane | Momentz Events",
    h1: "Plinth and Cake Table Hire Brisbane",
    description:
      "Plinth, cake stand and cake table hire in Brisbane: gold, white, black, pink and clear. Weddings and parties. Delivery and setup. Free quote.",
    intro: [
      "Plinths and cake tables add height and structure to a dessert table, a welcome area or a ceremony. Momentz Events hires plinths and cake stands in Brisbane in gold, white, black, pink, clear and stainless steel, plus round and glass-top cake tables.",
      "Set a few plinths at different heights and the cake, florals and signage stop looking flat. Gold plinths suit weddings, anniversaries and milestone birthdays. White and clear plinths keep a kids' party or baby shower light and clean. The spiral stands and cake tables are made for the cake and sweets.",
      "Each plinth, stand and table has its own photos and hire price on this page. Hire a set for a full display or a single piece for a small party. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Not sure how many pieces you need? Send us your table size or venue plan and we will suggest a layout.",
    ],
    faqs: [
      {
        question: "How much does plinth hire cost in Brisbane?",
        answer:
          "Each plinth, cake stand and cake table lists its own hire price per day on its product page. Your total depends on the pieces, your date and delivery location. Contact us for a free, no-obligation quote.",
      },
      {
        question: "How many plinths do I need for a dessert table?",
        answer:
          "Three to five plinths at different heights suit most dessert tables, but it depends on your space and the number of items you want to display. Tell us your table size and we will suggest a combination.",
      },
      {
        question: "Do you hire cake stands as well as plinths?",
        answer:
          "Yes. This page includes cake stands, spiral stands and round and glass-top cake tables as well as plinths.",
      },
      {
        question: "Can I mix colours of plinths?",
        answer:
          "Yes. Many clients mix gold and white or clear plinths. Browse the colours on this page and let us know your colour scheme if you would like suggestions.",
      },
    ],
    popularFor: [SVC.wedding, SVC.birthday, SVC.anniversary],
  },
  {
    slug: "lighting",
    label: "Lighting",
    title: "Event Lighting Hire Brisbane | Fairy & Festoon Lights",
    h1: "Event Lighting Hire Brisbane",
    description:
      "Event lighting hire in Brisbane: fairy lights, festoon lights, marquee number lights, LED stage lights and candelabras. Free quote.",
    intro: [
      "Lighting changes how an event looks and feels once the sun goes down. Momentz Events hires event lighting in Brisbane: fairy lights, commercial grade fairy lights, festoon lights, marquee number lights, an LED stage light and gold and rose gold candle holders.",
      "Fairy lights behind a backdrop give a soft glow, and festoon lights suit an outdoor party, a marquee or a backyard. Marquee number lights spell out a milestone age, and candelabras add warmth to ceremony aisles and reception tables. The LED stage light is useful for a dance floor or stage area.",
      "Browse the lighting on this page and add it to a backdrop, plinth display or neon sign from the rest of the catalogue. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Tell us your venue and whether you have power available when you enquire. If you are unsure what suits your venue, send us a photo of the space and we will suggest where each light should go.",
    ],
    faqs: [
      {
        question: "How much does event lighting hire cost in Brisbane?",
        answer:
          "Each lighting item lists its own hire price per day on its product page. Your total depends on what you choose, your date and your venue. Contact us for a free, no-obligation quote.",
      },
      {
        question: "What lighting works for an outdoor party?",
        answer:
          "Festoon lights and commercial grade fairy lights are the usual choices for outdoor events. Tell us about your space and we will suggest what suits it.",
      },
      {
        question: "Do you hire lights for milestone birthdays?",
        answer:
          "Yes. Marquee number lights spell out ages and numbers, and our number neon signs for 18th and 21st birthdays are on the neon sign page.",
      },
      {
        question: "Can you set the lighting up for me?",
        answer:
          "Yes. We deliver, set up and pack down lighting across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Confirm your venue and power access when you enquire.",
      },
    ],
    popularFor: [SVC.wedding, SVC.birthday, SVC.anniversary],
  },
  {
    slug: "furniture-and-linen",
    label: "Tables, Chairs & Linen",
    title: "Table, Chair & Linen Hire Brisbane | Momentz Events",
    h1: "Table, Chair and Linen Hire Brisbane",
    description:
      "Party table, chair and linen hire in Brisbane: trestle and bar tables, white chairs, loveseat, round tablecloths and sashes. Free quote.",
    intro: [
      "The practical pieces make a party work. Momentz Events hires tables, chairs and linen in Brisbane alongside our decor, so you can order your styling and your furniture from one supplier.",
      "The range includes trestle tables, a cocktail bar table, letter dessert tables spelling BABY, LOVE and ONE, white plastic chairs, a wedding loveseat chair for the couple, white round tablecloths and chair sashes and bands. Dress the chairs with sashes, set the tables with white linen and finish the display with plinths or a backdrop.",
      "Each item on this page has its own photos and hire price. Hire a few tables for a backyard birthday or build a full reception setup. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Tell us your guest numbers when you enquire and we will help you work out quantities. If you are planning a larger event, send us your floor plan and we will help you check that everything fits.",
    ],
    faqs: [
      {
        question: "How much does table and chair hire cost in Brisbane?",
        answer:
          "Each table, chair and linen item lists its own hire price on its product page. Your total depends on the quantities, your date and your delivery location. Contact us for a free, no-obligation quote.",
      },
      {
        question: "How many chairs and tables do I need?",
        answer:
          "It depends on your guest numbers, whether people will sit or stand, and your space. Tell us your guest count and layout and we will suggest quantities.",
      },
      {
        question: "Do you hire tablecloths and chair sashes?",
        answer:
          "Yes. We hire white round tablecloths and chair sashes and bands, so you can dress tables and guest chairs in your colours.",
      },
      {
        question: "Do you deliver and collect furniture?",
        answer:
          "Yes. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
      },
    ],
    popularFor: [SVC.wedding, SVC.birthday, SVC.engagement],
  },
  {
    slug: "photo-booth-and-effects",
    label: "Photo Booth & Effects",
    title: "360 Photo Booth & Effects Hire Brisbane | Momentz",
    h1: "360 Photo Booth and Special Effects Hire Brisbane",
    description:
      "360 degree photo booth, cold spark machine and snowflake machine hire in Brisbane for weddings and parties. Delivery and setup. Free quote.",
    intro: [
      "Photo booths and special effects turn a good party into the one people talk about afterwards. Momentz Events hires a 360 degree photo booth, a cold sparkular machine and a snowflake machine in Brisbane for weddings, birthdays and other celebrations.",
      "The 360 degree video photo booth uses a rotating camera and an illuminated LED platform, with slow-motion video effects and instant video sharing. The cold sparkular machine creates spark effects for wedding entrances, first dances, cake cutting and stage moments, and is low-smoke and suitable for indoor events. The snowflake machine adds a falling-snow effect for the right occasion.",
      "Each item has its own photos, hire price and minimum rental period on this page. Tell us your venue, ceiling height and timing when you enquire so we can confirm the effect suits the space. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
    ],
    faqs: [
      {
        question: "How much does 360 photo booth hire cost in Brisbane?",
        answer:
          "The 360 degree photo booth lists its hire price per day on its product page. Your total depends on your date and delivery location, so contact us for a free, no-obligation quote.",
      },
      {
        question: "Can the cold spark machine be used indoors?",
        answer:
          "The cold sparkular machine is low-smoke and low-residue and is listed as suitable for indoor events. Confirm your venue's rules and ceiling height with us when you enquire.",
      },
      {
        question: "Is there a minimum hire period for effects machines?",
        answer:
          "Each product page lists its minimum rental period. Check the item you are interested in or ask us when you enquire.",
      },
      {
        question: "Do you set up the photo booth and effects?",
        answer:
          "Yes. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
      },
    ],
    popularFor: [SVC.wedding, SVC.birthday, SVC.graduation],
  },
  {
    slug: "gazebos",
    label: "Gazebos",
    title: "Gazebo Hire Brisbane | Party & Event Gazebos",
    h1: "Gazebo Hire Brisbane",
    description:
      "Gazebo hire in Brisbane: 3x3 and 6x3 gazebos and a water base for parties, weddings and outdoor events. Delivery and setup. Free quote.",
    intro: [
      "A gazebo gives an outdoor party shade, shelter and a place to gather. Momentz Events hires gazebos in Brisbane in 3x3 and 6x3 sizes, plus fillable water base weights to anchor a gazebo.",
      "The 3x3 gazebo is listed as a durable, easy setup party shelter with UV protection and a water resistant, portable design with adjustable legs. Use it over a food table, a dessert display or a seating area at a backyard birthday, a christening or a family gathering. The larger 6x3 covers more guests, and the fillable water base weights clamp around the gazebo legs to hold it steady.",
      "Each gazebo on this page has its own photos, hire price and minimum rental period. Gazebos pair well with tables, chairs, tablecloths and festoon lights from the rest of the catalogue. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. If you are unsure which size suits your guest list or your yard, tell us your numbers and we will recommend one.",
    ],
    faqs: [
      {
        question: "How much does gazebo hire cost in Brisbane?",
        answer:
          "Each gazebo lists its own hire price per day on its product page. Your total depends on the size, your date and delivery location. Contact us for a free, no-obligation quote.",
      },
      {
        question: "Is there a minimum hire period?",
        answer:
          "Yes. Each product page lists its minimum rental period, and the 3x3 gazebo currently lists a minimum 2 day rental. Check the item you want or ask us when you enquire.",
      },
      {
        question: "What is a gazebo water base for?",
        answer:
          "The water base is a fillable weight that clamps around a gazebo leg and fills with water or sand, so the gazebo stays steady in wind.",
      },
      {
        question: "Do you set up the gazebo?",
        answer:
          "Yes. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
      },
    ],
    popularFor: [SVC.birthday, SVC.communion, SVC.wedding],
  },
  {
    slug: "accessories-and-equipment",
    label: "Accessories & Equipment",
    title: "Welcome Sign & Party Equipment Hire Brisbane",
    h1: "Welcome Sign, Carpet and Party Equipment Hire Brisbane",
    description:
      "Welcome sign, red carpet, ladder, fan, esky and hot water urn hire in Brisbane to finish your event. Delivery and setup. Free quote.",
    intro: [
      "The finishing touches and the practical gear are what make an event run smoothly. Momentz Events hires welcome signs, a red carpet, a gold wedding welcome sign stand, a ladder, a pedestal fan, an esky, a hot water urn and rubbish bins in Brisbane.",
      "Greet guests with a wedding welcome sign or a gold welcome sign stand, or order a customised welcome sign print. Roll out the red carpet for a grand entrance. Keep guests comfortable with a pedestal fan, keep drinks cold in the esky and keep tea and coffee flowing from the hot water urn.",
      "Each item has its own photos and hire price on this page. Add them to a styling order from the rest of the catalogue, or hire the equipment on its own. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. If you are not sure what you need for your venue, tell us the event and guest numbers and we will suggest a list.",
    ],
    faqs: [
      {
        question: "How much does party equipment hire cost in Brisbane?",
        answer:
          "Each item lists its own hire price on its product page. Your total depends on the items, your date and delivery location. Contact us for a free, no-obligation quote.",
      },
      {
        question: "Can I get a customised welcome sign?",
        answer:
          "We list a customised welcome sign printing option on this page. Open it for details, or contact us with your wording and event date.",
      },
      {
        question: "Can I hire equipment without any decorations?",
        answer:
          "Yes. You can hire a fan, urn, esky or ladder on its own, or add it to a styling order.",
      },
      {
        question: "Do you deliver and collect?",
        answer:
          "Yes. We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba.",
      },
    ],
    popularFor: [SVC.wedding, SVC.birthday, SVC.communion],
  },
];

export function getCategory(slug: string): HireCategory | undefined {
  return HIRE_CATEGORIES.find((c) => c.slug === slug);
}

interface CategorizableProduct {
  slug?: string;
  productSlug?: string;
  title?: string;
  category?: string;
}

/** Map one Strapi product to exactly one hire category slug. */
export function categoryFor(p: CategorizableProduct): string {
  const slug = (p.slug || p.productSlug || "").toLowerCase();
  const cat = (p.category || "").toUpperCase();
  const title = (p.title || "").toLowerCase();

  if (cat === "GAZEBOS") return "gazebos";
  if (cat === "PHOTO BOOTH" || cat === "SPECIAL EFFECTS") return "photo-booth-and-effects";
  if (cat === "LIGHTING" && (title.includes("neon") || slug.includes("neon"))) return "neon-signs";
  if (
    cat === "WALK WAY LIGHT ARCH" ||
    cat === "ARTIFICIAL FLOWERS" ||
    /(^|-)arch(-|$)|arbour|walkway/.test(slug)
  ) {
    return "arches-and-flower-walls";
  }
  if (cat === "BACKDROPS" || cat === "THEMED BACKDROPS") return "backdrops";
  if (cat === "PLINTHS" || cat === "CAKE TABLES" || /cake-stand|spiral-plinth/.test(slug)) return "plinths-and-cake-tables";
  if (cat === "LIGHTING" || cat === "CANDLE HOLDERS") return "lighting";
  if (cat === "CHAIRS" || cat === "TABLES" || cat === "LINEN") return "furniture-and-linen";
  return "accessories-and-equipment";
}
