import { Button } from "@/components/ui/button";
import heroVideoPoster from "@/assets/hero-video-poster.jpg";

const Hero = () => {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    servicesSection?.scrollIntoView({ behavior: 'smooth' });
  };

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
        {/* Enhanced gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-5xl mx-auto animate-fade-in-up">
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 text-white leading-[0.9] tracking-tight">
          <span className="block font-light opacity-95 mb-2 text-4xl md:text-6xl lg:text-7xl">Creating</span>
          <span className="block font-medium text-5xl md:text-7xl lg:text-8xl">Unforgettable</span>
          <span className="block font-bold text-6xl md:text-8xl lg:text-9xl bg-gradient-to-r from-primary via-white to-primary bg-clip-text text-transparent mt-4 animate-glow">
            Moments
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
          Luxury event planning and design services across Australia. 
          <span className="block mt-2 text-lg md:text-xl text-white/60">From intimate celebrations to grand occasions, we bring your vision to life.</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg font-medium tracking-wide transition-all duration-300 hover:scale-105 shadow-xl"
            onClick={() => window.location.href = '/hire'}
          >
            Plan Your Event
          </Button>
          <Button 
            size="lg" 
            className="bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white/20 px-12 py-6 text-lg font-light tracking-wide transition-all duration-300 hover:scale-105"
            variant="outline"
            onClick={scrollToServices}
          >
            Explore Our Services
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;