import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL, WHATSAPP_URL } from "@/lib/servicePageSeo";

export const PRIMARY = "#BB9D77";
export const DARK_TEXT = "#3A332C";
export const LIGHT_ACCENT_TEXT = "#8C8681";
export const CANVAS_BG = "#F5F2ED";
export const CARD_BG = "#FFFFFF";
export const BORDER_COLOR = "#E5E0DA";

export interface IncludedItem {
  name: string;
  description: string;
  href: string;
  image: string;
}

export function GradientHeading({
  main,
  accent,
  as: Tag = "h1",
  className = "",
}: {
  main: string;
  accent: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Tag className={`font-sans leading-tight ${className}`} style={{ color: DARK_TEXT }}>
      {main}{" "}
      <span
        className="bg-clip-text text-transparent"
        style={{ backgroundImage: `linear-gradient(to right, ${PRIMARY}, ${DARK_TEXT})` }}
      >
        {accent}
      </span>
    </Tag>
  );
}

export function CtaButtons({ primaryLabel = "Get a Free Quote" }: { primaryLabel?: string }) {
  return (
    <div className="flex flex-wrap gap-4">
      <Link
        href="/contact"
        className="inline-flex items-center gap-2 px-7 py-3 rounded-lg font-sans text-sm tracking-wide text-white shadow-lg transition-all duration-300 hover:opacity-90"
        style={{ backgroundColor: PRIMARY }}
      >
        {primaryLabel}
        <ArrowRight className="h-4 w-4" />
      </Link>
      <a
        href={`tel:${BUSINESS_PHONE_TEL}`}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-sans text-sm border transition-all duration-300 hover:bg-black/5"
        style={{ borderColor: PRIMARY, color: PRIMARY, backgroundColor: "transparent" }}
      >
        <Phone className="h-4 w-4" />
        {BUSINESS_PHONE_DISPLAY}
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-sans text-sm border transition-all duration-300 hover:bg-black/5"
        style={{ borderColor: BORDER_COLOR, color: DARK_TEXT, backgroundColor: "transparent" }}
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp Us
      </a>
    </div>
  );
}

export function IncludedCard({ item }: { item: IncludedItem }) {
  return (
    <Link
      href={item.href}
      className="group rounded-xl overflow-hidden shadow-sm border transition-all duration-300 hover:shadow-lg block"
      style={{ backgroundColor: CARD_BG, borderColor: BORDER_COLOR }}
    >
      <div className="h-40 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h4 className="font-sans text-base mb-1" style={{ color: DARK_TEXT }}>
          {item.name}
        </h4>
        <p className="text-sm leading-relaxed" style={{ color: LIGHT_ACCENT_TEXT }}>
          {item.description}
        </p>
        <span className="inline-flex items-center gap-1 mt-2 text-sm font-sans" style={{ color: PRIMARY }}>
          View hire details <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
