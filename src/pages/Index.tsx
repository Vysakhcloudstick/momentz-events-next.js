import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <div id="services">
        <Services />
      </div>
      <Portfolio />
      <Testimonials />
    </main>
  );
};

export default Index;
