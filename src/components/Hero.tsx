import { Button } from "@/components/ui/button";
import heroVideoPoster from "@/assets/hero-video-poster.jpg";
import { Link, useNavigate } from "react-router-dom";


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
        {/* Minimal overlay */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 text-white leading-[0.9] tracking-tight">
          <span className="block font-thin opacity-90 mb-2">Creating</span>
          <span className="block font-normal">Unforgettable</span>
          <span className="block font-bold text-6xl md:text-8xl lg:text-9xl bg-gradient-to-r from-primary via-white to-accent bg-clip-text text-transparent mt-4">
            Moments
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Luxury event planning across Australia
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-primary text-black hover:bg-primary/90 px-12 py-6 text-base font-medium tracking-wide transition-all duration-300"
            onClick={()=>navigate('/gallery')}
          >
            Plan Your Event
          </Button>
          <Button 
            size="lg" 
            className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 px-12 py-6 text-base font-light tracking-wide transition-all duration-300"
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