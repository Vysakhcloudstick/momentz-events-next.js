"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { fetchLandingData } from "@/redux/slice/landingSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import logo from "@/public/logo.png";

// --- Reusable Split Title Renderer ---
const RenderSplitTitle = ({ text = "", gradient }) => {
  const words = text.trim().split(" ").filter(Boolean);
  const lastWord = words.pop() || "";
  const firstPart = words.join(" ");

  const isSingle = words.length === 0;

  return (
    <h1 className="text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight mb-8 ">
      {!isSingle ? (
        <>
          <span className="block mb-2 font-thin opacity-90  text-[#ffffffed] font-dancing">
            {firstPart}
          </span>{" "}

          <span
            className="block  text-6xl md:text-8xl lg:text-9xl 
              bg-clip-text text-transparent font-dancing "
            style={{ backgroundImage: gradient }}
          >
            {lastWord?.[0]?.toUpperCase() + lastWord?.slice(1)}
          </span>
        </>
      ) : (
        <span
          className="block font-bold bg-clip-text text-transparent font-dancing "
          style={{ backgroundImage: gradient }}
        >
          {lastWord?.[0]?.toUpperCase() + lastWord?.slice(1)}
        </span>
      )}
    </h1>
  );
};

const PRIMARY = "bg-[#BB9D77] hover:bg-[#BB9D77]/90 text-white";
const PRIMARY_TEXT = "text-[#BB9D77]";
const PRIMARY_BORDER = "border-[#BB9D77]";

const Hero = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { landingData } = useAppSelector((state) => state.landing);

  useEffect(() => {

    dispatch(fetchLandingData());
  }, []);





  const heroVideoPath =
    landingData?.heroSection?.video?.url || landingData?.heroSection?.herovideo?.url || landingData?.herovideo?.url;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        {heroVideoPath && (
          <video autoPlay muted loop playsInline className="w-full h-full object-cover"
            src={`https://strapi.momentzevents.com.au${heroVideoPath}`} />
        )}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">

        {/* Dynamic Split Title */}
        <RenderSplitTitle
          text="Event Styling in Brisbane"
          gradient="linear-gradient(to right, #BB9D77, #eecea6, #ece0d0)"
        />

        {/* Subtitle */}
        <p className="text-lg md:text-lg text-white/80 mb-12 max-w-2xl mx-auto font-sans leading-relaxed">
          Brisbane event stylist for weddings, birthdays, engagements and parties. Event styling, decorations and party hire, delivered and set up across Brisbane.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

          <Button
            size="lg"
            className={`${PRIMARY} px-12 py-6 text-base font-medium tracking-wide shadow-lg shadow-[#BB9D77]/40`}
            onClick={() => router.push("/gallery")}
          >
            {landingData?.heroSection?.button1 || landingData?.button1 || "Plan Your Event"}
          </Button>

          <Button
            size="lg"
            className={`bg-transparent backdrop-blur-sm border-2 ${PRIMARY_BORDER} ${PRIMARY_TEXT} 
              hover:text-white hover:bg-transparent px-12 py-6 text-base font-medium tracking-wide`}
            variant="outline"
            onClick={() => router.push("/services")}
          >
            {landingData?.heroSection?.button2 || landingData?.button2 || "Explore Our Services"}
          </Button>

        </div>


      </div>
      <a href="https://cloudhousetechnologies.com/" target="_blank" rel="noopener noreferrer" className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 hover:opacity-80 transition-opacity">
        <p className="text-white/40 text-sm tracking-widest ">Developed By CloudHouse</p>
        <img src="/logo.png" alt="CloudHouse Technologies logo" className="w-6 h-6 object-contain opacity-45" />
      </a>
    </section>
  );
};

export default Hero;
