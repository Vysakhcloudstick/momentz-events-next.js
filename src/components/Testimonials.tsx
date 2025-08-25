import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah & Michael Thompson",
      event: "Wedding Celebration",
      rating: 5,
      text: "Momentz Events made our dream wedding come true! Every detail was perfect, from the stunning floral arrangements to the seamless coordination. Our guests are still talking about how magical it was."
    },
    {
      name: "David Chen",
      event: "Corporate Launch Event",
      rating: 5,
      text: "Professional, creative, and incredibly organized. The team delivered an exceptional product launch event that exceeded all our expectations. Highly recommend for any corporate event."
    },
    {
      name: "Emily Rodriguez",
      event: "Birthday Celebration",
      rating: 5,
      text: "They transformed my vision into reality for my milestone birthday party. The attention to detail and personal touch made it an unforgettable celebration for me and my guests."
    }
  ];

  return (
    <section className="py-24 bg-section-bg">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our clients have to say about their experience with Momentz Events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-primary">
                    {testimonial.event}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;