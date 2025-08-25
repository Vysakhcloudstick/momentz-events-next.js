import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Users, Calendar, Camera } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Sparkles className="h-8 w-8 text-primary" />,
      title: "Wedding Planning",
      description: "Create your perfect day with our comprehensive wedding planning services, from intimate ceremonies to grand celebrations."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Corporate Events",
      description: "Professional corporate event management for conferences, product launches, and company celebrations."
    },
    {
      icon: <Calendar className="h-8 w-8 text-primary" />,
      title: "Private Parties",
      description: "Memorable private celebrations including birthdays, anniversaries, and milestone events."
    },
    {
      icon: <Camera className="h-8 w-8 text-primary" />,
      title: "Photography & Videography",
      description: "Capture every precious moment with our professional photography and videography services."
    }
  ];

  return (
    <section className="py-24 bg-section-bg">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From intimate gatherings to grand celebrations, we bring your vision to life with meticulous attention to detail and unparalleled service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;