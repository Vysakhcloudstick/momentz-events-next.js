import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import artificialFlowersImg from "@/assets/artificial-flowers.jpg";
import chiavariChairsImg from "@/assets/chiavari-chairs.jpg";
import gazeboWhiteImg from "@/assets/gazebo-white.jpg";
import ledLightsImg from "@/assets/led-lights.jpg";
import tableRoundImg from "@/assets/table-round.jpg";
import whiteLinenImg from "@/assets/white-linen.jpg";

const Portfolio = () => {
  const portfolioItems = [
    {
      image: artificialFlowersImg,
      title: "Elegant Wedding Setup",
      category: "Wedding",
      description: "Stunning floral arrangements for a romantic garden wedding"
    },
    {
      image: chiavariChairsImg,
      title: "Corporate Gala",
      category: "Corporate",
      description: "Sophisticated seating arrangement for annual company gala"
    },
    {
      image: gazeboWhiteImg,
      title: "Garden Party",
      category: "Private Event",
      description: "Beautiful outdoor celebration with white gazebo centerpiece"
    },
    {
      image: ledLightsImg,
      title: "Evening Reception",
      category: "Wedding",
      description: "Ambient lighting creating magical atmosphere"
    },
    {
      image: tableRoundImg,
      title: "Business Lunch",
      category: "Corporate",
      description: "Professional table setting for executive dining"
    },
    {
      image: whiteLinenImg,
      title: "Intimate Dinner",
      category: "Private Event",
      description: "Elegant table styling for special occasion dining"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-primary">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Take a look at some of our recent events and see how we transform ordinary spaces into extraordinary experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {portfolioItems.map((item, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-500 border-border/50">
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6">
            View Full Gallery
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;