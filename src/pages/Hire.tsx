import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingCart, Star, Users, Clock, Calendar } from "lucide-react";

const Hire = () => {
  // Sample products data based on typical event rental items
  const products = [
    {
      id: 1,
      name: "Elegant Wedding Arch",
      category: "Wedding Decor",
      price: "$350",
      image: "/api/placeholder/300/200",
      description: "Beautiful floral wedding arch perfect for ceremonies",
      rating: 4.9,
      availability: "Available",
      features: ["Flowers included", "Setup included", "Multiple styles"]
    },
    {
      id: 2,
      name: "Round Dining Tables",
      category: "Furniture",
      price: "$45",
      image: "/api/placeholder/300/200",
      description: "Premium round tables seating 8-10 guests",
      rating: 4.8,
      availability: "Available",
      features: ["Seats 8-10", "White linen included", "Elegant design"]
    },
    {
      id: 3,
      name: "LED Dance Floor",
      category: "Entertainment",
      price: "$650",
      image: "/api/placeholder/300/200",
      description: "Interactive LED dance floor with customizable patterns",
      rating: 5.0,
      availability: "Limited",
      features: ["Color changing", "Music responsive", "Safe surface"]
    },
    {
      id: 4,
      name: "Crystal Chandeliers",
      category: "Lighting",
      price: "$180",
      image: "/api/placeholder/300/200",
      description: "Stunning crystal chandeliers for elegant ambiance",
      rating: 4.7,
      availability: "Available",
      features: ["Premium crystals", "Dimmable", "Multiple sizes"]
    },
    {
      id: 5,
      name: "Photo Booth Setup",
      category: "Entertainment",
      price: "$420",
      image: "/api/placeholder/300/200",
      description: "Complete photo booth with props and backdrop",
      rating: 4.9,
      availability: "Available",
      features: ["Props included", "Custom backdrop", "Instant prints"]
    },
    {
      id: 6,
      name: "Cocktail Bar Setup",
      category: "Bar & Catering",
      price: "$280",
      image: "/api/placeholder/300/200",
      description: "Professional mobile bar with all equipment",
      rating: 4.8,
      availability: "Available",
      features: ["Professional setup", "Glassware included", "Portable"]
    }
  ];

  const categories = ["All", "Wedding Decor", "Furniture", "Entertainment", "Lighting", "Bar & Catering"];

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

        {/* Category Tabs */}
        <Tabs defaultValue="All" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8 bg-white shadow-sm">
            {categories.map((category) => (
              <TabsTrigger 
                key={category} 
                value={category}
                className="text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-white"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Products Grid */}
          {categories.map((category) => (
            <TabsContent key={category} value={category} className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts(category).map((product) => (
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
            </TabsContent>
          ))}
        </Tabs>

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