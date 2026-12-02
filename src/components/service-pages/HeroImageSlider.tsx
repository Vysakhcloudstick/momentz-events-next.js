"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PRIMARY } from "./shared";

export interface HeroSlide {
  src: string;
  alt: string;
}

const AUTO_ADVANCE_MS = 5000;

export default function HeroImageSlider({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <>
      {/* Every slide is always rendered with its real alt text — only visibility
          is toggled — so crawlers and link-preview bots see all the real photos,
          not just whichever one is currently showing. */}
      {slides.map((slide, index) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={index === 0}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-opacity duration-700 ease-in-out"
          style={{ opacity: index === active ? 1 : 0 }}
        />
      ))}
      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show photo ${index + 1} of ${slides.length}`}
              aria-current={index === active}
              className="h-2 w-2 rounded-full transition-all duration-300"
              style={{
                backgroundColor: index === active ? PRIMARY : "rgba(255,255,255,0.6)",
                transform: index === active ? "scale(1.3)" : "scale(1)",
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}
