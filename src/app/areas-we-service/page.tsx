import type { Metadata } from "next";
import Link from "next/link";
import { CtaButtons, DARK_TEXT, LIGHT_ACCENT_TEXT, CANVAS_BG, CARD_BG, BORDER_COLOR, PRIMARY } from "@/components/service-pages/shared";
import FaqAccordion from "@/components/service-pages/FaqAccordion";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/servicePageSeo";

const PATH = "/areas-we-service";
const TITLE = "Areas We Service | Party Hire Delivery Brisbane & SEQ";
const DESCRIPTION =
  "Momentz Events delivers party hire and decorations across Brisbane, Logan, Ipswich, Redland, Moreton Bay, the Gold Coast, Sunshine Coast and Toowoomba.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, siteName: "Momentz Events", locale: "en_AU", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// TODO (confirm with client): delivery fee or lead time for each zone. Until they are supplied,
// every zone says the fee is confirmed in the quote, so nothing here is invented.
const ZONES = [
  { name: "Brisbane City", detail: "Our base is in Annerley, in Brisbane's inner south.", links: [["Wedding decorations", "/services/wedding-decoration/brisbane"], ["Party decorations", "/services/birthday-decoration/brisbane"]] },
  { name: "Logan", detail: "South of Brisbane. Tell us your suburb when you enquire.", links: [["Party hire", "/hire"]] },
  { name: "Ipswich", detail: "West of Brisbane. Tell us your suburb when you enquire.", links: [["Party hire", "/hire"]] },
  { name: "Redland", detail: "Bayside, east of Brisbane. Tell us your suburb when you enquire.", links: [["Party hire", "/hire"]] },
  { name: "Moreton Bay", detail: "North of Brisbane. Tell us your suburb when you enquire.", links: [["Party hire", "/hire"]] },
  { name: "Gold Coast", detail: "South of Brisbane, with a dedicated page for weddings and birthdays.", links: [["Gold Coast weddings", "/services/wedding-decoration/gold-coast"], ["Gold Coast birthdays", "/services/birthday-decoration/gold-coast"]] },
  { name: "Sunshine Coast", detail: "North of Brisbane, with a dedicated page for weddings and birthdays.", links: [["Sunshine Coast weddings", "/services/wedding-decoration/sunshine-coast"], ["Sunshine Coast birthdays", "/services/birthday-decoration/sunshine-coast"]] },
  { name: "Toowoomba", detail: "West of Brisbane up the range, with a dedicated page for weddings and birthdays.", links: [["Toowoomba weddings", "/services/wedding-decoration/toowoomba"], ["Toowoomba birthdays", "/services/birthday-decoration/toowoomba"]] },
];

const FAQS = [
  { question: "Which areas do you deliver party hire to?", answer: "We deliver, set up and pack down across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba, and we can also help in the Logan, Ipswich, Redland and Moreton Bay areas. Tell us your suburb or venue when you enquire." },
  { question: "How much does delivery cost?", answer: "Delivery depends on your venue, your date and the items you hire, so we confirm the delivery fee in your quote instead of publishing a flat figure. Contact us for a free, no-obligation quote." },
  { question: "How far ahead should I book for delivery outside Brisbane?", answer: "Weekend dates book out, so we suggest enquiring 6 to 8 weeks ahead where possible. For longer runs we also agree an arrival window with you in advance." },
];

export default function Page() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Areas we service", path: PATH }];
  const jsonLd = { "@context": "https://schema.org", "@graph": [buildBreadcrumbJsonLd(crumbs), buildFaqJsonLd(FAQS)] };
  return (
    <div className="min-h-screen pt-28 pb-20 font-sans" style={{ backgroundColor: CANVAS_BG }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-5xl mx-auto px-6 xl:px-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl mb-6" style={{ color: DARK_TEXT }}>Areas We Service</h1>
        <p className="text-base leading-relaxed max-w-3xl mb-4" style={{ color: LIGHT_ACCENT_TEXT }}>
          Momentz Events is based at 41 Venner Road, Annerley QLD 4103 and delivers party hire and event decorations across
          Brisbane and south-east Queensland. Choose your area below to see what we offer there. Delivery fees depend on your
          venue and date, so we confirm them in your quote.
        </p>
        <div className="mb-10"><CtaButtons /></div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {ZONES.map((z) => (
            <li key={z.name} className="rounded-2xl border p-6" style={{ backgroundColor: CARD_BG, borderColor: BORDER_COLOR }}>
              <h2 className="text-xl mb-2" style={{ color: DARK_TEXT }}>{z.name}</h2>
              <p className="text-sm mb-1" style={{ color: LIGHT_ACCENT_TEXT }}>{z.detail}</p>
              <p className="text-sm mb-4" style={{ color: LIGHT_ACCENT_TEXT }}>Delivery fee: confirmed in your quote.</p>
              <div className="flex flex-wrap gap-2">
                {z.links.map(([label, href]) => (
                  <Link key={href} href={href} className="px-3 py-1.5 rounded-full text-xs border hover:bg-black/5" style={{ borderColor: BORDER_COLOR, color: DARK_TEXT }}>
                    {label}
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <h2 className="text-2xl mb-6 text-center" style={{ color: DARK_TEXT }}>Frequently asked questions</h2>
        <FaqAccordion faqs={FAQS} />
        <p className="text-center text-sm mt-10" style={{ color: LIGHT_ACCENT_TEXT }}>
          Not sure if we reach you? <Link href="/contact" className="underline" style={{ color: PRIMARY }}>Send us your suburb</Link> and we will tell you.
        </p>
      </div>
    </div>
  );
}
