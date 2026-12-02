"use client";
import { useAppSelector } from "@/redux/hooks";
import { motion, type Variants } from "framer-motion";
import {
  Calendar,
  Music,
  Camera,
  Utensils,
  Sparkles,
  Users,
  Star,
  Heart,
  Mic2,
  Flower2,
  PartyPopper,
  Building2,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Calendar,
  Music,
  Camera,
  Utensils,
  Sparkles,
  Users,
  Star,
  Heart,
  Mic2,
  Flower2,
  PartyPopper,
  Building2,
};

const DEFAULT_SERVICE_CARDS = [
  {
    id: 1,
    icon: "Building2",
    title: "Corporate Events",
    description:
      "Elevate your brand with meticulously planned corporate gatherings, conferences, and product launches that leave a lasting impression on every attendee.",
  },
  {
    id: 2,
    icon: "Heart",
    title: "Weddings & Celebrations",
    description:
      "Your love story deserves a perfect setting. We craft bespoke wedding experiences — from intimate ceremonies to grand receptions across Brisbane and beyond.",
  },
  {
    id: 3,
    icon: "PartyPopper",
    title: "Private Parties",
    description:
      "Birthdays, anniversaries, engagements — every milestone is an occasion to celebrate. We design one-of-a-kind parties that reflect your unique personality.",
  },
  {
    id: 4,
    icon: "Music",
    title: "Live Entertainment",
    description:
      "From curated live music to spectacular performances, we source and coordinate world-class entertainment tailored perfectly to your event's atmosphere.",
  },
  {
    id: 5,
    icon: "Camera",
    title: "Photo & Video",
    description:
      "Professional photography and videography to capture every cherished moment of your special event in stunning, cinematic detail you will treasure forever.",
  },
  {
    id: 6,
    icon: "Calendar",
    title: "Full Event Coordination",
    description:
      "End-to-end event management so you can be fully present on your special day. Our expert team handles every detail with precision, care, and creativity.",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

const AboutSection = () => {
  const { landingData } = useAppSelector((state) => state.landing);
  const aboutData = landingData?.aboutSection;

  const badge = aboutData?.badge || "Brisbane, Queensland";
  const title = aboutData?.title || "Creating Extraordinary Moments";
  const description =
    aboutData?.description ||
    "MomentzEvents is Brisbane's premier event management company, dedicated to transforming your vision into unforgettable experiences. With deep roots in Queensland and a passion for perfection, we bring creativity, precision, and heart to every occasion — from intimate gatherings to large-scale corporate affairs. Whether you are planning a dream wedding, a milestone celebration, or a high-impact corporate event, our team delivers seamless, stylish, and stress-free experiences that you and your guests will remember for years to come.";

  const serviceCards =
    aboutData?.serviceCards && aboutData.serviceCards.length > 0
      ? aboutData.serviceCards
      : DEFAULT_SERVICE_CARDS;

  const titleWords = title.trim().split(" ");
  const titleLast = titleWords.pop() || "";
  const titleFirst = titleWords.join(" ");

  return (
    <section className="relative bg-[#050505] py-24 md:py-32 px-4 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#BB9D77]/[0.06] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-[#BB9D77]/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          custom={0}
        >
          <span className="inline-block text-[#BB9D77] text-xs tracking-[0.3em] uppercase font-medium mb-5 border border-[#BB9D77]/30 px-5 py-2 rounded-full bg-[#BB9D77]/[0.06]">
            {badge}
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-dancing leading-tight mt-2 mb-6">
            {titleFirst && (
              <span className="text-white/90">{titleFirst} </span>
            )}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #BB9D77, #eecea6, #ece0d0)",
              }}
            >
              {titleLast}
            </span>
          </h2>

          <p className="text-white/55 text-base md:text-lg max-w-3xl mx-auto leading-relaxed font-sans">
            {description}
          </p>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mt-10">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#BB9D77]/50" />
            <Sparkles className="w-4 h-4 text-[#BB9D77]/70" />
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#BB9D77]/50" />
          </div>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {serviceCards.map((card, index) => {
            const IconComponent = ICON_MAP[card.icon] || Sparkles;
            return (
              <motion.div
                key={card.id ?? index}
                className="group relative bg-white/[0.025] border border-white/[0.08] rounded-2xl p-7 md:p-8 hover:border-[#BB9D77]/40 hover:bg-white/[0.05] transition-all duration-400 cursor-default"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                custom={index + 1}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 bg-gradient-to-br from-[#BB9D77]/[0.05] to-transparent pointer-events-none" />

                {/* Icon */}
                <div className="relative w-11 h-11 rounded-xl bg-[#BB9D77]/[0.08] border border-[#BB9D77]/20 flex items-center justify-center mb-5 group-hover:bg-[#BB9D77]/[0.15] group-hover:border-[#BB9D77]/40 transition-all duration-300">
                  <IconComponent className="w-5 h-5 text-[#BB9D77]" />
                </div>

                <h3 className="text-white font-sans text-base font-semibold tracking-wide mb-3 group-hover:text-[#eecea6] transition-colors duration-300">
                  {card.title}
                </h3>

                <p className="text-white/45 text-sm leading-relaxed font-sans group-hover:text-white/60 transition-colors duration-300">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          className="mt-20 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          custom={8}
        >
          <p className="text-white/40 text-sm tracking-widest uppercase font-sans mb-5">
            Ready to start planning?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-[#BB9D77] border border-[#BB9D77]/40 hover:border-[#BB9D77] hover:bg-[#BB9D77]/10 px-8 py-3 rounded-full text-sm tracking-wide font-medium transition-all duration-300"
          >
            <Sparkles className="w-4 h-4" />
            Get in Touch
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;
