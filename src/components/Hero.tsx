import { Button } from "@/components/ui/button";
import momentzLogo from "@/assets/momentz-logo.png";
import heroVideoPoster from "@/assets/hero-video-poster.jpg";

const Hero = () => {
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
          {/* Using a beautiful elegant wedding/event video */}
          <source src="https://videos.pexels.com/video-files/6893008/6893008-hd_1920_1080_25fps.mp4" type="video/mp4" />
          <source src="https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4" type="video/mp4" />
          {/* Fallback to poster image if video fails to load */}
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background/80" />
        <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Logo */}
        <div className="mb-8 animate-fade-in-up">
          <img
            src={momentzLogo}
            alt="Momentz Events"
            className="h-20 md:h-28 mx-auto animate-float"
          />
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up [animation-delay:0.2s] leading-tight">
          <span className="block text-foreground mb-2">Creating</span>
          <span className="block bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent animate-glow">
            Unforgettable
          </span>
          <span className="block text-foreground">Moments</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-12 max-w-4xl mx-auto animate-fade-in-up [animation-delay:0.4s] leading-relaxed">
          Luxury event planning and production services across Australia
          <br />
          <span className="text-primary font-medium">
            Where every detail tells your story
          </span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up [animation-delay:0.6s]">
          <Button variant="hero" size="lg" className="group">
            Plan Your Event
            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </Button>
          <Button variant="outline-hero" size="lg">
            View Our Portfolio
          </Button>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float [animation-delay:1s] opacity-60" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-accent rounded-full animate-float [animation-delay:2s] opacity-40" />
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-primary-glow rounded-full animate-float [animation-delay:3s] opacity-50" />
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-fade-in-up [animation-delay:1s]">
        <div className="flex flex-col items-center text-muted-foreground">
          <span className="text-sm mb-2 tracking-wider uppercase">Scroll</span>
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center">
            <div className="w-1 h-3 bg-current rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;