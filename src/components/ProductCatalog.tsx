"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Star, Users, Calendar, Search, Filter } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import tableRound from "@/assets/table-round.jpg";
import gazeboWhite from "@/assets/gazebo-white.jpg";
import ledLights from "@/assets/led-lights.jpg";
import chiavariChairs from "@/assets/chiavari-chairs.jpg";
import whiteLinen from "@/assets/white-linen.jpg";
import artificialFlowers from "@/assets/artificial-flowers.jpg";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const ProductCatalog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const { addItem } = useCart();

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

  const filteredProducts = () => {
    let filtered = products;
    
    if (activeCategory !== "All") {
      filtered = filtered.filter(product => product.category === activeCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  };

  const handleQuickAdd = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      title: product.name,
      price: parseFloat(product.price.replace('$', '')),
      image: (product.image as any).src || (product.image as unknown as string),
      category: product.category,
      rentalDays: 1,
      quantity: 1
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="bg-slate-100 pb-16 pt-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
            <span className="text-slate-800">Browse Our</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
              Premium Collection
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Transform your event with our carefully curated collection of premium rental items
          </p>
        </div>

        {/* Modern Search and Filter Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                placeholder="Search products, categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 bg-slate-50 border-slate-200 focus:bg-white transition-colors"
              />
            </div>
            
            {/* Filter indicator */}
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Filter className="h-4 w-4" />
              <span>Filter by category</span>
            </div>
          </div>
          
          {/* Category Pills - Main Categories */}
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`
                  px-4 py-2 rounded-full text-sm font-medium transition-all
                  ${activeCategory === category 
                    ? 'bg-primary text-black shadow-sm' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>

          {/* More Categories - Collapsed by default */}
          <details className="mt-4">
            <summary className="cursor-pointer text-sm text-slate-500 hover:text-slate-700 font-medium">
              More Categories +
            </summary>
            <div className="mt-4 flex flex-wrap gap-2">
              {moreCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-all
                    ${activeCategory === category 
                      ? 'bg-primary text-black shadow-sm' 
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }
                  `}
                >
                  {category}
                </button>
              ))}
            </div>
          </details>
        </div>

        {/* Active filters display */}
        {(activeCategory !== "All" || searchTerm) && (
          <div className="mb-6 flex flex-wrap gap-2 items-center">
            <span className="text-sm text-slate-500">Active filters:</span>
            {activeCategory !== "All" && (
              <Badge 
                variant="secondary" 
                className="gap-2 py-1.5 px-3"
              >
                {activeCategory}
                <button 
                  onClick={() => setActiveCategory("All")}
                  className="ml-1 hover:text-destructive"
                >
                  ×
                </button>
              </Badge>
            )}
            {searchTerm && (
              <Badge 
                variant="secondary"
                className="gap-2 py-1.5 px-3"
              >
                Search: "{searchTerm}"
                <button 
                  onClick={() => setSearchTerm("")}
                  className="ml-1 hover:text-destructive"
                >
                  ×
                </button>
              </Badge>
            )}
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts().map((product) => (
            <Card key={product.id} className="group overflow-hidden border-slate-200 hover:shadow-xl transition-all duration-300 bg-white">
              {/* Product Image */}
              <div className="relative overflow-hidden aspect-square">
                <img 
                  src={(product.image as any).src || (product.image as unknown as string)} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 right-4">
                    <Button
                      size="sm"
                      onClick={() => handleQuickAdd(product)}
                      className="bg-white text-black hover:bg-white/90 shadow-lg"
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Quick Add
                    </Button>
                  </div>
                </div>
                <Badge className="absolute top-4 left-4 bg-white/95 text-slate-700 border-none">
                  {product.availability}
                </Badge>
              </div>

              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <Link href={`/hire/${product.id}`}>
                    <CardTitle className="text-lg font-semibold text-slate-800 hover:text-primary transition-colors cursor-pointer">
                      {product.name}
                    </CardTitle>
                  </Link>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-medium text-slate-700">{product.rating}</span>
                  </div>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-500">{product.category}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {product.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <span className="text-2xl font-bold text-slate-800">{product.price}</span>
                    <span className="text-sm text-slate-500 ml-1">/day</span>
                  </div>
                  <Link href={`/hire/${product.id}`}>
                    <Button size="sm" className="bg-primary text-black hover:bg-primary/90">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty state */}
        {filteredProducts().length === 0 && (
          <div className="text-center py-16">
            <div className="text-slate-400 mb-4">
              <Search className="h-16 w-16 mx-auto mb-4" />
            </div>
            <h3 className="text-xl font-medium text-slate-700 mb-2">No products found</h3>
            <p className="text-slate-500 mb-6">Try adjusting your filters or search term</p>
            <Button 
              onClick={() => {
                setActiveCategory("All");
                setSearchTerm("");
              }}
              variant="outline"
            >
              Clear all filters
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-br from-primary/10 to-accent/5 rounded-2xl p-8 md:p-12 text-center border border-primary/10">
          <h3 className="text-3xl font-semibold text-slate-800 mb-4">
            Can't find what you're looking for?
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Our team can help you find the perfect items for your event or create custom solutions tailored to your needs.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary text-black hover:bg-primary/90">
              Contact Our Team
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCatalog;
