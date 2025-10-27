import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Star, Users, Calendar, Search, Filter } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// import tableRound from "@/assets/table-round.jpg";
// import gazeboWhite from "@/assets/gazebo-white.jpg";
// import ledLights from "@/assets/led-lights.jpg";
// import chiavariChairs from "@/assets/chiavari-chairs.jpg";
// import whiteLinen from "@/assets/white-linen.jpg";
// import artificialFlowers from "@/assets/artificial-flowers.jpg";
import { fetchFloatingCategories, fetchProductCategories, fetchProductData } from "../redux/slice/productSlice"
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart } from "@/redux/slice/CartSlice";




const Hire = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const dispatch = useAppDispatch()
  const { productData, floatingCategoryData, productCategoryData, } = useAppSelector((state) => state.product)
  console.log(productData, "'product Data")


  const getProducts = async () => {
    await dispatch(fetchProductData())
  }

  const getFloatingCategory = async () => {
    await dispatch(fetchFloatingCategories())
  }

  const getProductCategory=async()=>{
    await dispatch(fetchProductCategories())
  }

  useEffect(() => {
    getProducts()
    getFloatingCategory()
    getProductCategory()
  }, [dispatch])
  // Sample products data based on event rental categories
  // const products = [
  //   {
  //     id: 1,
  //     name: "Round Dining Tables",
  //     category: "TABLES",
  //     price: "$45",
  //     image: tableRound,
  //     description: "Premium round tables seating 8-10 guests",
  //     rating: 4.8,
  //     availability: "Available",
  //     features: ["Seats 8-10", "White linen available", "Elegant design"]
  //   },
  //   {
  //     id: 2,
  //     name: "White Wedding Gazebo",
  //     category: "GAZEBOS",
  //     price: "$350",
  //     image: gazeboWhite,
  //     description: "Beautiful white gazebo perfect for outdoor ceremonies",
  //     rating: 4.9,
  //     availability: "Available",
  //     features: ["Weather resistant", "Easy setup", "Elegant design"]
  //   },
  //   {
  //     id: 3,
  //     name: "LED String Lights",
  //     category: "LIGHTING",
  //     price: "$85",
  //     image: ledLights,
  //     description: "Warm LED string lights for ambient lighting",
  //     rating: 4.7,
  //     availability: "Available",
  //     features: ["Energy efficient", "Weather proof", "Warm white"]
  //   },
  //   {
  //     id: 4,
  //     name: "Chiavari Chairs",
  //     category: "CHAIRS",
  //     price: "$12",
  //     image: chiavariChairs,
  //     description: "Elegant chiavari chairs for weddings and events",
  //     rating: 4.8,
  //     availability: "Available",
  //     features: ["Comfortable seating", "Multiple colors", "Stackable"]
  //   },
  //   {
  //     id: 5,
  //     name: "Premium Table Linen",
  //     category: "LINEN",
  //     price: "$25",
  //     image: whiteLinen,
  //     description: "High-quality table linens in various colors",
  //     rating: 4.6,
  //     availability: "Available",
  //     features: ["Multiple sizes", "Wrinkle resistant", "Premium fabric"]
  //   },
  //   {
  //     id: 6,
  //     name: "Artificial Flower Arrangements",
  //     category: "ARTIFICIAL FLOWERS",
  //     price: "$75",
  //     image: artificialFlowers,
  //     description: "Beautiful artificial flower arrangements",
  //     rating: 4.5,
  //     availability: "Available",
  //     features: ["No maintenance", "Long lasting", "Various styles"]
  //   },
  //   {
  //     id: 7,
  //     name: "Crystal Candle Holders",
  //     category: "CANDLE HOLDERS",
  //     price: "$15",
  //     image: tableRound,
  //     description: "Elegant crystal candle holders for ambiance",
  //     rating: 4.7,
  //     availability: "Available",
  //     features: ["Premium crystal", "Various sizes", "Safe design"]
  //   },
  //   {
  //     id: 8,
  //     name: "Red Carpet Runner",
  //     category: "CARPETS",
  //     price: "$45",
  //     image: gazeboWhite,
  //     description: "Premium red carpet for grand entrances",
  //     rating: 4.8,
  //     availability: "Available",
  //     features: ["Various lengths", "Professional grade", "Easy installation"]
  //   }
  // ];

  // const categories = ["All", "TABLES", "GAZEBOS", "HEATING & COOLING", "LIGHTING", "LINEN", "ARTIFICIAL FLOWERS", "ACCESSORIES", "CHAIRS", "BACKDROPS"];
  // const moreCategories = ["PLINTHS", "CAKE TABLES", "FLOWER STANDS", "CARPETS", "CANDLE HOLDERS", "THEMED BACKDROPS", "WALK WAY LIGHT ARCH", "CAKE STAND", "EQUIPMENTS"];

  // const allCategories = [...categories, ...moreCategories];

  const filteredProducts = () => {
    let filtered = productData;

    if (activeCategory !== "All") {
      filtered = filtered.filter(product => product.category === activeCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };


  const handleAddToCart =async (id) => {

const product = productData?.find(p => p.id === Number(id))

      
    const payload={
      data:{
        title: product?.title,
        price: product?.price,
        image: product?.image?.id,
        category: product?.category,
        rentalDays: 1,
        quantity: product?.quantity
      }}
  
      try{
        await dispatch(addToCart(payload))
        console.log("payload before aaddting to cart",payload)
      }
      catch(error:any){
        console.log("errorInaddToCart",error)
      }
  
      // Show success message or redirect to cart
      
    };

  return (
    <div className="min-h-screen">
      {/* Enhanced Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/8 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-1/3 w-96 h-96 bg-accent/6 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent text-sm font-medium rounded-full mb-6">
              Premium Rentals
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-8 leading-tight">
            <span className="text-slate-800">Hire Our</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
              Premium Products
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-light mb-12">
            Transform your event with our carefully curated collection of premium rental items.
            From elegant decor to professional equipment, we have everything you need.
          </p>

          {/* Floating category preview */}
          <div className="flex justify-center items-center gap-3 opacity-70 flex-wrap">
            {floatingCategoryData?.map((floatingData) => (
              <div key={floatingData.id} className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm text-slate-600">{floatingData?.floatingCategory}</span>
              </div>
            ))}

          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" className="w-full h-16 text-slate-100">
            <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" fill="currentColor" />
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <div className="bg-slate-100 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Modern Search and Filter Bar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              {/* Search Bar */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search products..."
                  className="pl-10 pr-4 py-2 border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-2 justify-center lg:justify-end">
                {productCategoryData?.slice(0, 6)?.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.productCategory)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeCategory === category.productCategory
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    {category.productCategory}
                  </button>
                ))}

                {/* More Categories Dropdown */}
                <div className="relative group">
                  <button className="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all duration-200 flex items-center gap-1">
                    <Filter className="h-4 w-4" />
                    More
                  </button>
                  <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 min-w-48">
                    <div className="grid grid-cols-1 gap-1">
                      {productCategoryData?.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => setActiveCategory(category.productCategory)}
                          className={`px-3 py-2 rounded-lg text-sm text-left transition-all duration-200 ${activeCategory === category.productCategory
                            ? 'bg-primary text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                          {category.productCategory}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Active Filter Display */}
          {(activeCategory !== "All" || searchTerm) && (
            <div className="mb-6">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-sm text-gray-600">Filters:</span>
                {activeCategory !== "All" && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    {activeCategory}
                    <button
                      onClick={() => setActiveCategory("All")}
                      className="ml-1 hover:text-red-500"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {searchTerm && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    Search: "{searchTerm}"
                    <button
                      onClick={() => setSearchTerm("")}
                      className="ml-1 hover:text-red-500"
                    >
                      ×
                    </button>
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productData?.length > 0 ? (
              filteredProducts()?.map((product) => (
                <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 bg-white border-gray-200">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={`http://localhost:1337${product.image.url}`}
                      alt={product.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge
                      className={`absolute top-3 right-3 ${product.availability === 'Available'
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
                          <Link
                            to={`/hire/${product.id}`}
                            className="hover:text-primary transition-colors cursor-pointer"
                          >
                            {product.title}
                          </Link>
                        </CardTitle>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">${product.price}</div>
                        <div className="text-sm text-gray-500">per day</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 mt-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                      <span className="text-sm text-gray-500">{product.review}</span>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="space-y-2 mb-4">

                      {product.descriptionFeatures.split('\n').slice(0,3).map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span className='whitespace-pre-line'>{feature}</span>
                        </div>
                      ))}

                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => {
                          // Add to cart functionality
                          console.log(`Added ${product.title} to cart`);
                        }}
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
                        onClick={() => {
                          handleAddToCart(product?.id)
                          console.log(`Quick add ${product.title} to cart`);
                        }}
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-16">
                <div className="text-gray-400 mb-4">
                  <Search className="h-16 w-16 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-gray-600">No products found</h3>
                  <p className="text-gray-500 mt-2">Try adjusting your search or filter criteria</p>
                </div>
              </div>
            )}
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
              <Link to={'/contact'}>Contact Our Team</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hire;