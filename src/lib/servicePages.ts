// Single source of truth for the Brisbane service pages, so the footer, home page,
// /services hub and sitemap all link to the same set (no orphan pages).
export interface ServicePageLink {
  path: string;
  /** Short label used in the footer. */
  footerLabel: string;
  /** Anchor text used in body copy and the home/hub link lists. */
  label: string;
}

export const SERVICE_PAGES: ServicePageLink[] = [
  { path: "/services/wedding-decoration/brisbane", footerLabel: "Wedding Decoration", label: "Wedding decorations Brisbane" },
  { path: "/services/birthday-decoration/brisbane", footerLabel: "Birthday Decoration", label: "Birthday decorations Brisbane" },
  { path: "/services/anniversary-decoration/brisbane", footerLabel: "Anniversary Decoration", label: "Anniversary decorations Brisbane" },
  { path: "/services/holy-communion-decoration/brisbane", footerLabel: "Holy Communion Decoration", label: "Holy communion decorations Brisbane" },
  { path: "/services/graduation-decoration/brisbane", footerLabel: "Graduation Decoration", label: "Graduation decorations Brisbane" },
  { path: "/services/engagement-party-decoration/brisbane", footerLabel: "Engagement Party Decoration", label: "Engagement party decorations Brisbane" },
  { path: "/services/balloon-decoration/brisbane", footerLabel: "Balloon Arches & Garlands", label: "Balloon arches and garlands Brisbane" },
  { path: "/services/baby-shower-decoration/brisbane", footerLabel: "Baby Shower Decoration", label: "Baby shower decorations Brisbane" },
  { path: "/services/christening-baptism-decoration/brisbane", footerLabel: "Christening & Baptism Decoration", label: "Christening decorations Brisbane" },
  { path: "/services/18th-21st-birthday-decoration/brisbane", footerLabel: "18th & 21st Birthday Decoration", label: "18th and 21st birthday decorations Brisbane" },
  { path: "/services/corporate-event-styling/brisbane", footerLabel: "Corporate Event Styling", label: "Corporate event styling Brisbane" },
];

export const REGIONAL_PAGES: ServicePageLink[] = [
  { path: "/services/regional-qld", footerLabel: "Regional Queensland", label: "Regional Queensland" },
];
