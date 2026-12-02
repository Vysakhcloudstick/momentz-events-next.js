import type { FaqItem } from "./servicePageSeo";
import { PRODUCT_EXTRA } from "./productContent";

// Many CMS titles are ALL CAPS ("GAZEBO 3X3"); read naturally in a sentence.
export function displayName(title: string) {
  const t = title.trim().replace(/\s+/g, " ");
  if (t !== t.toUpperCase()) return t;
  return t
    .toLowerCase()
    .replace(/\b[a-z]/g, (c) => c.toUpperCase())
    .replace(/(\d)X(\d)/g, "$1x$2");
}

export function buildProductFaqs(product: { title?: string; price?: string | number; slug?: string } | null | undefined): FaqItem[] {
  if (!product?.title) return [];
  const name = displayName(product.title);
  const price = Number(product.price);

  const extra = product.slug ? PRODUCT_EXTRA[product.slug]?.faq : undefined;

  return [
    {
      question: `Where can I hire ${name} in Brisbane?`,
      answer: `Momentz Events hires ${name} in Brisbane, with delivery, setup and pack down available across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. We're based in Annerley and rated 5.0 from 35 Google reviews.`,
    },
    {
      question: `How much does it cost to hire ${name}?`,
      answer: `${
        price > 0 ? `${name} is $${price} per day to hire. ` : ""
      }Delivery, setup and your final total depend on your date and venue, so contact us for a free, no-obligation quote.`,
    },
    {
      question: `Do you deliver and set up ${name}?`,
      answer: `Yes, we can deliver, set up and pack down ${name}. Tell us your suburb or venue when you enquire and we'll confirm delivery details for your date.`,
    },
    {
      question: `How far in advance should I book ${name}?`,
      answer: `Weekend dates book out ahead of time, so we recommend enquiring 6–8 weeks before your event where possible. We'll always try to help with shorter notice where our inventory allows.`,
    },
    ...(extra ? [extra] : []),
  ];
}

// Short, quotable answer shown under the H1 (also what AI answer engines tend to lift).
export function buildProductSummary(product: { title?: string; price?: string | number } | null | undefined) {
  if (!product?.title) return "";
  const name = displayName(product.title);
  const price = Number(product.price);
  return `Hire ${name} in Brisbane from Momentz Events${
    price > 0 ? ` for $${price} per day` : ""
  }. Delivery, setup and pack down available across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. Rated 5.0 from 35 Google reviews.`;
}
