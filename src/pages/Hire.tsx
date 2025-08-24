import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingCart, Star, Users, Clock, Calendar } from "lucide-react";
import tableRound from "@/assets/table-round.jpg";
import gazeboWhite from "@/assets/gazebo-white.jpg";
import ledLights from "@/assets/led-lights.jpg";
import chiavariChairs from "@/assets/chiavari-chairs.jpg";
import whiteLinen from "@/assets/white-linen.jpg";
import artificialFlowers from "@/assets/artificial-flowers.jpg";

const Hire = () => {
  // Sample products data based on event rental categories
  const products = [
    {
      id: 1,
      name: "Round Dining Tables",
      category: "TABLES",
      price: "$45",
      image: tableRound,
      description: "Premium round tables seating 8-10 guests",
      rating: 4.8,
      availability: "Available",
      features: ["Seats 8-10", "White linen available", "Elegant design"]
    },
    {
      id: 2,
      name: "White Wedding Gazebo",
      category: "GAZEBOS",
      price: "$350",
      image: gazeboWhite,
      description: "Beautiful white gazebo perfect for outdoor ceremonies",
      rating: 4.9,
      availability: "Available",
      features: ["Weather resistant", "Easy setup", "Elegant design"]
    },
    {
      id: 3,
      name: "LED String Lights",
      category: "LIGHTING",
      price: "$85",
      image: ledLights,
      description: "Warm LED string lights for ambient lighting",
      rating: 4.7,
      availability: "Available",
      features: ["Energy efficient", "Weather proof", "Warm white"]
    },
    {
      id: 4,
      name: "Chiavari Chairs",
      category: "CHAIRS",
      price: "$12",
      image: chiavariChairs,
      description: "Elegant chiavari chairs for weddings and events",
      rating: 4.8,
      availability: "Available",
      features: ["Comfortable seating", "Multiple colors", "Stackable"]
    },
    {
      id: 5,
      name: "Premium Table Linen",
      category: "LINEN",
      price: "$25",
      image: whiteLinen,
      description: "High-quality table linens in various colors",
      rating: 4.6,
      availability: "Available",
      features: ["Multiple sizes", "Wrinkle resistant", "Premium fabric"]
    },
    {
      id: 6,
      name: "Artificial Flower Arrangements",
      category: "ARTIFICIAL FLOWERS",
      price: "$75",
      image: artificialFlowers,
      description: "Beautiful artificial flower arrangements",
      rating: 4.5,
      availability: "Available",
      features: ["No maintenance", "Long lasting", "Various styles"]
    },
    {
      id: 7,
      name: "Crystal Candle Holders",
      category: "CANDLE HOLDERS",
      price: "$15",
      image: tableRound,
      description: "Elegant crystal candle holders for ambiance",
      rating: 4.7,
      availability: "Available",
      features: ["Premium crystal", "Various sizes", "Safe design"]
    },
    {
      id: 8,
      name: "Red Carpet Runner",
      category: "CARPETS",
      price: "$45",
      image: gazeboWhite,
      description: "Premium red carpet for grand entrances",
      rating: 4.8,
      availability: "Available",
      features: ["Various lengths", "Professional grade", "Easy installation"]
    }
  ];

  const categories = ["All", "TABLES", "GAZEBOS", "HEATING & COOLING", "LIGHTING", "LINEN", "ARTIFICIAL FLOWERS", "ACCESSORIES", "CHAIRS", "BACKDROPS"];
  const moreCategories = ["PLINTHS", "CAKE TABLES", "FLOWER STANDS", "CARPETS", "CANDLE HOLDERS", "THEMED BACKDROPS", "WALK WAY LIGHT ARCH", "CAKE STAND", "EQUIPMENTS"];

  const allCategories = [...categories, ...moreCategories];
  
  const filteredProducts = (category: string) => {
    if (category === "All") return products;
    return products.filter(product => product.category === category);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">
            Hire Our <span className="text-primary font-normal">Premium Products</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            Transform your event with our carefully curated collection of premium rental items. 
            From elegant decor to professional equipment, we have everything you need.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className="text-xs md:text-sm"
              >
                {category}
              </Button>
            ))}
          </div>
          
          {/* More Categories - Collapsible */}
          <details className="mt-4">
            <summary className="cursor-pointer text-center text-sm text-gray-600 hover:text-primary">
              + Show More Categories ({moreCategories.length})
            </summary>
            <div className="flex flex-wrap gap-2 justify-center mt-3">
              {moreCategories.map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  size="sm"
                  className="text-xs md:text-sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </details>
        </div>

        {/* Products Grid - Show All Products for now */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 bg-white border-gray-200">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge 
                  className={`absolute top-3 right-3 ${
                    product.availability === 'Available' 
                      ? 'bg-green-500 hover:bg-green-600' 
                      : 'bg-orange-500 hover:bg-orange-600'
                  }`}
                >
                  {product.availability}
                </Badge>
              </div>
              
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <Badge variant="outline" className="text-xs mb-2 border-primary text-primary">
                      {product.category}
                    </Badge>
                    <CardTitle className="text-xl font-semibold text-gray-900 group-hover:text-primary transition-colors">
                      {product.name}
                    </CardTitle>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{product.price}</div>
                    <div className="text-sm text-gray-500">per day</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 mt-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                  <span className="text-sm text-gray-500">(24+ reviews)</span>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button 
                    className="flex-1 bg-primary hover:bg-primary/90 text-white"
                    size="sm"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Now
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="px-3 border-gray-300 hover:bg-gray-50"
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-white rounded-2xl p-12 shadow-sm">
          <h2 className="text-3xl font-light mb-4 text-gray-900">
            Need Something <span className="text-primary font-normal">Custom?</span>
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Can't find exactly what you're looking for? Our team can source or create custom pieces for your special event.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8">
            <Users className="h-5 w-5 mr-2" />
            Contact Our Team
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hire;