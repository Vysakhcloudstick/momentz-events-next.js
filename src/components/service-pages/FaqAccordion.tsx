import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/servicePageSeo";

const DARK_TEXT = "#3A332C";
const LIGHT_ACCENT_TEXT = "#8C8681";
const BORDER_COLOR = "#E5E0DA";

// Native <details> keeps every answer in the server-rendered HTML (crawlable)
// while still collapsing visually for visitors.
const FaqAccordion = ({ faqs }: { faqs: FaqItem[] }) => {
  return (
    <div className="w-full max-w-3xl mx-auto">
      {faqs.map((faq, index) => (
        <details
          key={index}
          className="group border-b"
          style={{ borderColor: BORDER_COLOR }}
        >
          <summary
            className="flex cursor-pointer list-none items-center justify-between py-4 font-sans text-base text-left font-medium [&::-webkit-details-marker]:hidden"
            style={{ color: DARK_TEXT }}
          >
            {faq.question}
            <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <div
            className="pb-4 font-sans leading-relaxed text-sm text-left"
            style={{ color: LIGHT_ACCENT_TEXT }}
          >
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  );
};

export default FaqAccordion;
