import { HIRE_CATEGORIES, SERVICE_LINKS, categoryFor, getCategory } from "./hireCategories";

// Categories that go well together. Used for the "Pairs well with" block on product pages.
const PAIRS: Record<string, string[]> = {
  backdrops: ["neon-signs", "plinths-and-cake-tables", "lighting", "backdrops"],
  "neon-signs": ["backdrops", "plinths-and-cake-tables", "lighting"],
  "arches-and-flower-walls": ["plinths-and-cake-tables", "lighting", "furniture-and-linen", "neon-signs"],
  "plinths-and-cake-tables": ["backdrops", "arches-and-flower-walls", "lighting", "neon-signs"],
  lighting: ["backdrops", "plinths-and-cake-tables", "neon-signs"],
  "furniture-and-linen": ["plinths-and-cake-tables", "backdrops", "lighting"],
  "photo-booth-and-effects": ["backdrops", "lighting", "neon-signs"],
  gazebos: ["furniture-and-linen", "lighting", "accessories-and-equipment"],
  "accessories-and-equipment": ["backdrops", "plinths-and-cake-tables", "lighting", "furniture-and-linen"],
};

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** 4-6 products from complementary categories. Deterministic per product, varied across products. */
export function pairsWith(product: any, all: any[], n = 6): any[] {
  const own = categoryFor(product);
  const pools = (PAIRS[own] || ["backdrops", "lighting"]).map((cat) => {
    const items = all
      .filter((p) => p.slug && p.slug !== product.slug && categoryFor(p) === cat)
      .sort((a, b) => String(a.slug).localeCompare(String(b.slug)));
    const start = items.length ? hash(product.slug + cat) % items.length : 0;
    return items.slice(start).concat(items.slice(0, start));
  });
  const out: any[] = [];
  const seen = new Set<string>();
  for (let round = 0; out.length < n && round < 6; round++) {
    for (const pool of pools) {
      const next = pool[round];
      if (next && !seen.has(next.slug) && out.length < n) {
        seen.add(next.slug);
        out.push(next);
      }
    }
  }
  return out;
}

/** 1-2 service pages this product is most popular for. */
export function popularForServices(product: any): { label: string; href: string }[] {
  const slug = String(product.slug || "").toLowerCase();
  const first: { label: string; href: string }[] = [];
  if (/baptism|christening|god-bless|communion/.test(slug)) first.push(SERVICE_LINKS.communion);
  else if (/wedding|mr-and-mrs|arbour|loveseat|red-carpet|chair-sash|walkway/.test(slug)) first.push(SERVICE_LINKS.wedding);
  else if (/engaged|love-letter/.test(slug)) first.push(SERVICE_LINKS.engagement);
  else if (/baby|boy-or-girl|crowned/.test(slug)) first.push(SERVICE_LINKS.birthday);
  else if (/18th|21st|eighteen|sweet-16|marquee-number|birthday|50th/.test(slug)) first.push(SERVICE_LINKS.birthday);
  const cat = getCategory(categoryFor(product)) || HIRE_CATEGORIES[0];
  const out = [...first];
  for (const s of cat.popularFor) {
    if (out.length >= 2) break;
    if (!out.some((o) => o.href === s.href)) out.push(s);
  }
  return out.slice(0, 2);
}
