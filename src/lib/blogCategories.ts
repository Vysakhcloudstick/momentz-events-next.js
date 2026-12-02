export const BLOG_AUTHOR_NAME = "Anoop";
export const BLOG_AUTHOR_BYLINE = "Anoop, Momentz Events";

export interface BlogCategory {
  slug: string;
  label: string;
  title: string; // <= 60 chars
  h1: string;
  description: string; // <= 155 chars
  intro: string;
  match: (post: { title?: string; category?: string }) => boolean;
}

const has = (s: string | undefined, re: RegExp) => re.test(s || "");

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: "weddings",
    label: "Weddings",
    title: "Wedding Decoration Ideas & Guides Brisbane | Blog",
    h1: "Wedding Decoration Ideas and Guides",
    description: "Wedding decoration ideas, themes and hire guides for Brisbane couples, from the Momentz Events team.",
    intro: "Ideas, themes and practical guides for styling a Brisbane wedding or engagement party with hired decorations.",
    match: (p) => has(p.category, /wedding|anniversary/i) || has(p.title, /wedding|engagement|anniversary|romantic/i),
  },
  {
    slug: "birthdays",
    label: "Birthdays",
    title: "Birthday Party Decoration Ideas Brisbane | Blog",
    h1: "Birthday Party Decoration Ideas",
    description: "Birthday decoration ideas for Brisbane parties: kids' backdrop themes, 18th and 21st birthdays and more.",
    intro: "Backdrop themes, milestone birthday ideas and hire tips for birthday parties in Brisbane.",
    match: (p) => has(p.category, /birthday/i) || has(p.title, /birthday|18th|21st/i),
  },
  {
    slug: "religious-celebrations",
    label: "Religious celebrations",
    title: "Holy Communion & Christening Decoration Ideas | Blog",
    h1: "Holy Communion and Religious Celebration Ideas",
    description: "Decoration ideas for Holy Communions and other religious celebrations in Brisbane, from Momentz Events.",
    intro: "Decoration ideas and hire tips for Holy Communions, christenings and other religious celebrations in Brisbane.",
    match: (p) => has(p.category, /communion|baptism|christening/i) || has(p.title, /communion|baptism|christening/i),
  },
  {
    slug: "guides",
    label: "Guides",
    title: "Event Decoration Hire Guides Brisbane | Blog",
    h1: "Event Decoration Hire Guides",
    description: "Practical guides to event decoration hire in Brisbane: how far ahead to book, what to hire and how to plan.",
    intro: "Practical planning guides for hiring event decorations in Brisbane: timing, checklists and what to hire.",
    match: (p) =>
      has(p.category, /event decor hire|party planning|multi sensory/i) ||
      has(p.title, /guide|how far|checklist|101|cost|planning/i),
  },
  {
    slug: "regional",
    label: "Regional",
    title: "Gold Coast, Sunshine Coast & Toowoomba Decor | Blog",
    h1: "Event Decoration in Regional Queensland",
    description: "Event and wedding decoration hire guides for the Gold Coast, Sunshine Coast and Toowoomba from Momentz Events.",
    intro: "Guides to event and wedding decoration hire on the Gold Coast, Sunshine Coast and Toowoomba.",
    match: (p) => has(p.title, /gold coast|sunshine coast|toowoomba|regional/i),
  },
];

export function getBlogCategory(slug: string) {
  return BLOG_CATEGORIES.find((c) => c.slug === slug);
}

/** Service page each post should point to (the posts live in Strapi, so the link is added in code). */
export const BLOG_SERVICE_LINKS: Record<string, { label: string; href: string }> = {
  "18th-vs-21st-birthday-decoration-hire-brisbane": { label: "18th and 21st birthday decorations in Brisbane", href: "/services/18th-21st-birthday-decoration/brisbane" },
  "engagement-party-decoration-hire-brisbane": { label: "Engagement party decorations in Brisbane", href: "/services/engagement-party-decoration/brisbane" },
  "eofy-party-planning-brisbane": { label: "Corporate event styling in Brisbane", href: "/services/corporate-event-styling/brisbane" },
  "holy-communion-decoration-ideas-brisbane": { label: "Holy Communion decorations in Brisbane", href: "/services/holy-communion-decoration/brisbane" },
  "graduation-decoration-hire-checklist-brisbane": { label: "Graduation decorations in Brisbane", href: "/services/graduation-decoration/brisbane" },
  "anniversary-decoration-ideas-brisbane": { label: "Anniversary decorations in Brisbane", href: "/services/anniversary-decoration/brisbane" },
  "kids-birthday-backdrop-themes-brisbane": { label: "Party decorations in Brisbane", href: "/services/birthday-decoration/brisbane" },
  "wedding-decoration-hire-cost-brisbane": { label: "Wedding decorations in Brisbane", href: "/services/wedding-decoration/brisbane" },
  "wedding-decoration-hire-sunshine-coast-guide": { label: "Sunshine Coast wedding decorations", href: "/services/wedding-decoration/sunshine-coast" },
  "wedding-event-decoration-hire-toowoomba": { label: "Toowoomba wedding decorations", href: "/services/wedding-decoration/toowoomba" },
  "gold-coast-event-decoration-hire-delivery-setup": { label: "Gold Coast wedding decorations", href: "/services/wedding-decoration/gold-coast" },
  "backdrop-hire-101-brisbane": { label: "Backdrop hire in Brisbane", href: "/hire/backdrops" },
};
