import { Button } from "@/components/ui/button";
import heroVideoPoster from "@/assets/hero-video-poster.jpg";
import { Link, useNavigate } from "react-router-dom";

// 🎨 COMPATTÒ THEME MAPPING (Copied from the previous file for context)
const PRIMARY = 'bg-[#BB9D77] hover:bg-[#BB9D77]/90 text-white'; 
const PRIMARY_TEXT = 'text-[#BB9D77]'; 
const PRIMARY_BORDER = 'border-[#BB9D77]'; 
const PRIMARY_BG_LIGHT = 'bg-[#BB9D77]/10';
const DARK_TEXT = 'text-[#3A332C]'; 
const LIGHT_ACCENT_TEXT = 'text-[#8C8681]'; 
const CANVAS_BG = 'bg-[#F5F2ED]'; 
const CARD_BG = 'bg-[#FFFFFF]'; 
const BORDER_COLOR = 'border-[#E5E0DA]';

const Hero = () => {
  const navigate= useNavigate()
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroVideoPoster}
          className="w-full h-full object-cover"
        >
          <source src="https://videos.pexels.com/video-files/28572592/12423709_1920_1080_25fps.mp4" type="video/mp4" />
          <source src="https://videos.pexels.com/video-files/28572592/12423709_1280_720_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50" /> 
      </div>

      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-[0.9] tracking-tight">
          <span className="block font-thin opacity-90 mb-2 text-white">Creating</span>
          
          <span className="block font-normal text-white">Unforgettable</span>
          
          <span className={`block font-bold text-6xl md:text-8xl lg:text-9xl mt-4 
            bg-gradient-to-r from-[#BB9D77] via-[#eecea6] to-[#ece0d0] bg-clip-text text-transparent`}
          >
            Moments
          </span>
        </h1>

        {/* Subtitle */}
        <p className={`text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto font-light leading-relaxed`}>
          Luxury event planning across Australia
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Primary Button: Uses the defined PRIMARY class */}
          <Button 
            size="lg" 
            className={`
              ${PRIMARY} 
              px-12 py-6 text-base font-medium tracking-wide transition-all duration-300
              shadow-lg shadow-[#BB9D77]/40
            `}
            onClick={()=>navigate('/gallery')}
          >
            Plan Your Event
          </Button>
          
          {/* Secondary Button: Uses a transparent background with PRIMARY_TEXT border for theme consistency */}
          <Button 
            size="lg" 
            className={`
              bg-transparent backdrop-blur-sm 
              border-2 ${PRIMARY_BORDER} 
              ${PRIMARY_TEXT} 
              hover:text-white hover:bg-transparent 
              px-12 py-6 text-base font-medium tracking-wide transition-all duration-300
            `}
            variant="outline"
            onClick={()=>navigate('/services')}
          >
         Explore Our Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;