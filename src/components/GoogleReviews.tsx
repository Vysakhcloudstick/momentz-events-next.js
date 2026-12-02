import { Star } from "lucide-react";
import {
  GOOGLE_RATING_VALUE,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS,
  GOOGLE_REVIEWS_URL,
} from "@/lib/googleReviews";
import { PRIMARY, DARK_TEXT, LIGHT_ACCENT_TEXT, CARD_BG, BORDER_COLOR } from "@/components/service-pages/shared";

const Stars = ({ value, size = 18 }: { value: number; size?: number }) => (
  <span className="inline-flex" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        width={size}
        height={size}
        fill={i <= Math.round(value) ? "#F5B301" : "none"}
        stroke="#F5B301"
      />
    ))}
  </span>
);

const GoogleReviews = ({
  className = "",
  limit = 6,
  topics,
}: {
  className?: string;
  limit?: number;
  /** Show only reviews tagged with one of these event types (in the order given). */
  topics?: string[];
}) => {
  const pool = GOOGLE_REVIEWS.filter((r) => !r.hideOnPages);
  const matched = topics?.length
    ? topics.flatMap((t) => pool.filter((r) => r.tags?.includes(t))).filter((r, i, a) => a.indexOf(r) === i)
    : pool;
  const shown = matched.slice(0, limit);
  return (
  <section className={`max-w-7xl mx-auto px-6 xl:px-8 py-16 ${className}`}>
    <div className="text-center mb-10">
      <h2 className="text-2xl sm:text-3xl font-sans mb-3" style={{ color: DARK_TEXT }}>
        Loved by our{" "}
        <span
          className="bg-clip-text text-transparent"
          style={{ backgroundImage: `linear-gradient(to right, ${PRIMARY}, ${DARK_TEXT})` }}
        >
          clients
        </span>
      </h2>
      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm hover:underline"
        style={{ color: LIGHT_ACCENT_TEXT }}
      >
        <Stars value={GOOGLE_RATING_VALUE} />
        <span>
          <strong style={{ color: DARK_TEXT }}>{GOOGLE_RATING_VALUE.toFixed(1)}</strong> · {GOOGLE_REVIEW_COUNT} reviews on Google
        </span>
      </a>
    </div>

    {shown.length > 0 && (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((r, i) => (
          <figure
            key={i}
            className="rounded-xl border p-6 flex flex-col gap-3"
            style={{ backgroundColor: CARD_BG, borderColor: BORDER_COLOR }}
          >
            <Stars value={r.rating} />
            <blockquote className="text-sm leading-relaxed whitespace-pre-line" style={{ color: DARK_TEXT }}>
              “{r.text}”
            </blockquote>
            <figcaption className="text-sm mt-auto" style={{ color: LIGHT_ACCENT_TEXT }}>
              <span style={{ color: DARK_TEXT }}>{r.author}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    )}

    <div className="text-center mt-8">
      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm underline"
        style={{ color: PRIMARY }}
      >
        Read all reviews on Google
      </a>
    </div>
  </section>
  );
};

export default GoogleReviews;
