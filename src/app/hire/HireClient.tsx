"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star, Users, Calendar, Search, Filter, CheckCircle } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  fetchHirePage,
  fetchProductData,
} from "@/redux/slice/productSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart, fetchCartItems, updateCartItemQuantity } from "@/redux/slice/CartSlice";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  addToCheckout,
  fetchBookNowData,
  updateBookedItemQuantity,
} from "@/redux/slice/bookNowSlice";
import { useToast } from "@/components/ui/use-toast";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const PRIMARY = "bg-[#BB9D77] hover:bg-[#BB9D77]/90 text-white";
const PRIMARY_TEXT = "text-[#BB9D77]";
const PRIMARY_BG_LIGHT = "bg-[#BB9D77]/10";
const DARK_TEXT = "text-[#3A332C]";
const LIGHT_ACCENT_TEXT = "text-[#8C8681]";
const CANVAS_BG = "bg-[#F5F2ED]";
const BORDER_COLOR = "border-[#E5E0DA]";

const RenderSplitTitle = ({ text = "", gradient }) => {
  const safeText = typeof text === 'string' ? text : "";
  const words = safeText.trim().split(" ").filter(Boolean);
  const lastWord = words.pop() || "";
  const firstPart = words.join(" ");

  const isSingle = words.length === 0;

  return (
    <h1 className="text-xl  md:text-4xl leading-[0.9] tracking-tight mb-8">
      {!isSingle ? (
        <>
          <span className="block font-thin opacity-90 mb-2 text-white font-dancing">
            {firstPart}
          </span>

          <span
            className="block font-bold  font-sans text-4xl sm:text-6xl md:text-7xl  
              bg-clip-text text-transparent "
            style={{ backgroundImage: gradient }}
          >
            {lastWord}
          </span>
        </>
      ) : (
        <span
          className="block font-bold font-sans bg-clip-text text-transparent "
          style={{ backgroundImage: gradient }}
        >
          {lastWord}
        </span>
      )}
    </h1>
  );
};

const HireClient = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const itemsPerPage = 9;

  const productsGridRef = useRef(null);

  const dispatch = useAppDispatch();
  const router = useRouter();
  const { toast } = useToast();

  const { productData, data } = useAppSelector(
    (state) => state.product
  );
  
  const productCategoryData = data?.category || [];
  const hireHero = data?.heroSection;
  const bottomCard = data?.bottomCard;

  const { cartData } = useAppSelector((state) => state.cart);
  const { bookedItemData } = useAppSelector((state) => state.book);
  const cartId = typeof window !== 'undefined' ? localStorage.getItem("cartId") : null;

  const getProducts = async () => {
    await dispatch(fetchProductData());
  };

  const getHirePageData = async () => {
    await dispatch(fetchHirePage());
  };

  const getCartItems = async () => {
    await dispatch(fetchCartItems({ cartId }));
  };

  const handleBookNow = async (id) => {
    const product = productData?.find((p) => p.id === id || p.id === Number(id)?.toString() || Number(p.id) === Number(id));

    if (!product || product.availability === "Unavailable") {
      toast({
        title: "Product Unavailable",
        description: `Sorry, ${product?.title || "this item"
          } is currently out of stock for immediate booking.`,
        variant: "destructive",
      });
      return;
    }

    const existingProduct = bookedItemData?.find(
      (p) => p.title === product?.title
    );

    if (existingProduct) {
      const newTotalQuantity = existingProduct.quantity + product?.quantity;

      dispatch(
        updateBookedItemQuantity({
          id: existingProduct.id,
          item: newTotalQuantity,
        })
      );

      toast({
        title: "Quantity Updated!",
        description: `${product.title} quantity updated to ${newTotalQuantity} in your booking.`,
      });

      return router.push("/checkout?fromPage=hire");
    }

    const itemData = {
      id: Number(product?.id),
      title: product?.title,
      price: product?.price,
      image: product?.image,
      category: product?.category,
      quantity: product?.quantity,
      rentalDays: 1,
    };

    try {
      dispatch(addToCheckout(itemData));

      toast({
        title: "Success!",
        description: "Item added to checkout.",
      });

      router.push("/checkout?fromPage=hire");
    } catch (error) {
      console.error("Error in checkout:", error);
      toast({
        title: "Order Failed",
        description: "There was an error processing your request. Please try again.",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    getProducts();
    getHirePageData();
    getCartItems();
  }, [dispatch]);

  const filteredProducts = () => {
    let filtered = productData || [];

    if (activeCategory !== "All") {
      filtered = filtered.filter(
        (product) => product?.category === activeCategory
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product?.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product?.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchTerm]);

  const filtered = filteredProducts();
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const paginatedProducts = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);

      productsGridRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
      });
    }
  };

  const handleAddToCart = async (id) => {
    const product = productData?.find((p) => p.id === id || p.id === Number(id)?.toString() || Number(p.id) === Number(id));

    if (!product || product.availability === "Unavailable") {
      toast({
        title: "Product Unavailable",
        description: `Sorry, ${product?.title || "this item"
          } is currently out of stock.`,
        variant: "destructive",
      });
      return;
    }

    const exisitingCartItem = cartData?.find(
      (p) => p.title === product?.title
    );

    try {
      if (exisitingCartItem) {
        const newTotalQuantity = exisitingCartItem.quantity + product?.quantity;

        await dispatch(
          updateCartItemQuantity({
            id: exisitingCartItem.id,
            item: newTotalQuantity,
          })
        );

        setSuccessMessage(
          `Updated quantity to ${newTotalQuantity} for ${product.title} in your cart!`
        );
        setIsSuccessDialogOpen(true);
      } else {
        const payload = {
          data: {
            cartId: typeof window !== 'undefined' ? localStorage.getItem("cartId") : null,
            title: product?.title,
            price: product?.price,
            image: product?.image?.id,
            category: product?.category,
            rentalDays: 1,
            quantity: product?.quantity,
          },
        };

        await dispatch(addToCart(payload));
        setSuccessMessage(
          `Added ${product?.quantity} ${product?.title} to your cart successfully!`
        );
        setIsSuccessDialogOpen(true);
      }

      getCartItems();
    } catch (error) {
      console.log("errorInaddToCart", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED]">
      <Dialog open={isSuccessDialogOpen} onOpenChange={setIsSuccessDialogOpen}>
        <DialogContent className={`sm:max-w-[425px] ${CANVAS_BG}`}>
          <DialogHeader className="flex items-center text-center pt-4">
            <CheckCircle className="h-8 w-8 text-green-500 mb-2" />
            <DialogTitle className={`text-2xl font-sans ${PRIMARY_TEXT}`}>
              Success!
            </DialogTitle>
            <DialogDescription
              className={`text-base text-center font-sans ${LIGHT_ACCENT_TEXT}`}
            >
              {successMessage}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <DialogClose asChild>
              <Button
                onClick={() => router.push("/cart")}
                className={`${PRIMARY}`}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                View Cart
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button
                onClick={() => router.push("/hire")}
                variant="outline"
                className={`hover:bg-transparent my-2 sm:my-0 hover:${PRIMARY_TEXT} hover:${BORDER_COLOR}`}
              >
                Continue Shopping
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <section className="relative w-full min-h-[85vh] flex items-center justify-center p-4">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={`https://strapi.momentzevents.com.au${hireHero?.Image?.url || hireHero?.heroImg?.url}`}
            alt={hireHero?.title || "Modern luxurious interior with furniture"}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#3A332C]/70"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 xl:px-8 py-16 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
            <div className="flex flex-col justify-center text-left min-h-[300px]">
              <div className="mb-4 sm:mt-4">
                <span className="text-xs lg:text-xs  md:text-sm font-sans text-[#F5F2ED] uppercase tracking-widest bg-[#BB9D77] px-2 py-1 rounded-full">
                  Premium Rentals
                </span>
              </div>

              <RenderSplitTitle
                text={hireHero?.title}
                gradient="linear-gradient(to right, #BB9D77, #eecea6, #ece0d0)"
              />

              <p className="text-xs sm:text-lg text-[#F5F2ED] leading-relaxed font-sans   opacity-90 max-w-lg">
                {hireHero?.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#F5F2ED] pb-16">
        <div className="max-w-7xl mx-auto px-6 xl:px-8">
          <div ref={productsGridRef} className="bg-white rounded-2xl shadow-lg border border-[#E5E0DA] p-4 mb-8 mt-[-30px] relative z-20">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between w-full">
              <div className="flex items-center gap-2 w-full lg:flex-1">
                <div className="relative w-full lg:max-w-xl">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#55514e] h-4 w-4" />
                  <input
                    placeholder="Search products..."
                    className="pl-10 pr-4 py-2 bg-[#e9ddd3] w-full  text-[#3A332C] rounded-lg focus:border-[#be9c70] focus:ring-1 focus:ring-[#BB9D77]"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <div className="block sm:hidden relative">
                  <button
                    onClick={() => setFilterOpen((prev) => !prev)}
                    className="p-2 rounded-lg bg-[#F5F2ED] hover:bg-[#E5E0DA] transition"
                  >
                    <Filter className="h-5 w-5 text-[#3A332C]" />
                  </button>

                  {filterOpen && (
                    <div className="absolute right-0 top-full mt-2 bg-white border border-[#E5E0DA]
                    rounded-xl shadow-lg p-2 z-50 min-w-48">
                      <div className="grid grid-cols-1 gap-1">
                        {productCategoryData?.map((category) => (
                          <button
                            key={category.id}
                            onClick={() => {
                              setActiveCategory(category.title);
                              setFilterOpen(false); 
                            }}
                            className={`px-3 py-2 rounded-lg text-sm text-left transition-all duration-200 ${activeCategory === category.title
                                ? 'bg-[#BB9D77] text-white'
                                : 'text-[#3A332C] hover:bg-[#F5F2ED]'
                              }`}
                          >
                            {category.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="hidden sm:block">
                <div className="flex flex-wrap gap-2 justify-center lg:justify-end">
                  {productCategoryData?.slice(0, 6)?.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setActiveCategory(category.title)
                        
                      }}
                      className={`px-4 py-2 rounded-lg text-sm font-sans transition-all duration-200 ${activeCategory === category.title
                        ? 'bg-[#BB9D77] text-white shadow-md'
                        : 'bg-[#F5F2ED] text-[#3A332C] hover:bg-[#E5E0DA]'
                        }`}
                    >
                      {category.title}
                    </button>
                  ))}

                  <div className="relative group">
                    <button className="px-4 py-2 rounded-lg text-sm font-sans bg-[#F5F2ED] text-[#3A332C]
                         hover:bg-[#E5E0DA] transition-all duration-200 flex items-center gap-1" onClick={()=>setMoreOpen((prev) => !prev)}>
                      <Filter className="h-4 w-4" />
                      More
                    </button>

                   { moreOpen && (
                    <div className="absolute right-0 top-full mt-2 bg-white border border-[#E5E0DA]
                      rounded-xl shadow-lg p-2 opacity-0 invisible
                      group-hover:opacity-100 group-hover:visible transition-all duration-200
                      z-50 min-w-48">
                      <div className="grid grid-cols-1 gap-1">
                        {productCategoryData?.map((category) => (
                          <button
                            key={category.id}
                            onClick={() => {setActiveCategory(category.title)
                              setMoreOpen(false)
                            }}
                            className={`px-3 py-2 rounded-lg text-sm text-left transition-all duration-200 ${activeCategory === category.title
                              ? 'bg-[#BB9D77] text-white'
                              : 'text-[#3A332C] hover:bg-[#F5F2ED]'
                              }`}
                          >
                            {category.title}
                          </button>
                        ))}
                      </div>
                    </div>
                   ) }
                  </div>
                </div>
              </div>
            </div>
          </div>

          {(activeCategory !== "All" || searchTerm) && (
            <div className="mb-6">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-sm text-[#8C8681]">Filters:</span>
                {activeCategory !== "All" && (
                  <Badge variant="secondary" className="flex items-center gap-1 bg-[#E5E0DA] text-[#3A332C] border-none rounded-lg  hover:bg-transparent cursor-pointer">
                    {activeCategory}
                    <button
                      onClick={() => setActiveCategory("All")}
                      className="ml-1"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {searchTerm && (
                  <Badge variant="secondary" className="flex items-center gap-1 bg-[#E5E0DA] text-[#3A332C] border-none rounded-lg">
                    Search: "{searchTerm}"
                    <button
                      onClick={() => setSearchTerm("")}
                      className="ml-1 hover:text-[#BB9D77]"
                    >
                      ×
                    </button>
                  </Badge>
                )}
              </div>
            </div>
          )}

          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedProducts?.length > 0 ? (
                paginatedProducts.map((product) => (
                  <Card
                    key={product?.id || Math.random()}
                    onClick={() => router.push(`/hire/${product?.slug}`)}
                    className="group rounded-xl shadow-lg bg-white border-2 border-[#E5E0DA] hover:border-[#BB9D77] overflow-hidden flex flex-col h-full transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                  >
                    <div className="relative overflow-hidden rounded-t-xl aspect-[4/3]">
                      <img
                        src={`https://strapi.momentzevents.com.au${product?.image?.url || ""}`}
                        alt={product?.title || "Product Image"}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <Badge
                        className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-sans shadow-md ${product?.availability === "Available"
                          ? "bg-green-600 text-white"
                          : "bg-red-600 text-white"
                          }`}
                      >
                        {product?.availability}
                      </Badge>
                    </div>

                    <CardHeader className="pb-3 pt-5 px-5">
                      <div className="flex justify-between items-start">
                        <div className="flex-1 min-w-0 pr-2">
                          <Badge
                            variant="outline"
                            className="text-xs mb-2 border-[#BB9D77] text-[#BB9D77] bg-white rounded-md font-sans"
                          >
                            {product?.category || "General"}
                          </Badge>
                          <CardTitle className="text-xl font-sans text-[#3A332C] leading-snug truncate">
                            <span className="group-hover:text-[#BB9D77] transition-colors">
                              {product?.title}
                            </span>
                          </CardTitle>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-2xl font-sans text-[#BB9D77]">
                            ${product.price}
                          </div>
                          <div className="text-sm text-[#8C8681] font-sans">per day</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 mt-2">
                        <Star className="h-4 w-4 fill-[#BB9D77] text-[#BB9D77]" />
                        <span className="text-sm font-sans text-[#3A332C]">
                          {product.rating}
                        </span>
                        <span className="text-sm text-[#6a6460]">
                          {product.review}
                        </span>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-0 px-5 pb-5 flex-grow flex flex-col">
                      <p className="text-[#6a6460] text-sm mb-4 leading-relaxed line-clamp-3">
                        {product.description}
                      </p>
                      
                      <div className="space-y-2 mb-6 flex-grow ">
                        {product?.descriptionFeatures?.split('\n')?.slice(0, 3)?.map((feature, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm text-[#3A332C]">
                            <CheckCircle className="h-4 w-4 text-[#BB9D77] flex-shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2 pt-2 mt-auto" onClick={(e) => e.stopPropagation()}>
                        <Button
                          onClick={() => handleBookNow(product?.id)}
                          className="flex-1 bg-[#BB9D77] hover:bg-[#A38B6B] text-white rounded-lg font-sans transition-all duration-300 shadow-md hover:shadow-lg"
                          size="sm"
                        >
                          <Calendar className="h-4 w-4 mr-2" />
                          Book Now
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="px-3 border-[#E5E0DA] bg-[#655d51] text-white hover:bg-[#3A332C] transition-colors rounded-lg group/cart"
                          onClick={() => handleAddToCart(product?.id)}
                        >
                          <ShoppingCart className="h-4 w-4 transition-transform group-hover/cart:scale-110" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="col-span-full text-center py-16">
                  <div className="text-[#8C8681] mb-4">
                    <Search className="h-16 w-16 mx-auto mb-4" />
                    <h3 className="text-xl font-sans text-[#3A332C]">
                      No products found
                    </h3>
                    <p className="text-[#8C8681] mt-2">
                      Try adjusting your search or filter criteria
                    </p>
                  </div>
                </div>
              )}
            </div>
            {totalPages > 1 && (
              <Pagination className="mt-10 flex justify-center text-black text-nowrap">
                <PaginationContent className="flex items-center gap-3">
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => handlePageChange(currentPage - 1)}
                      className={`cursor-pointer transition-all duration-300 ${currentPage === 1 ? "pointer-events-none opacity-40" : "hover:bg-gray-100"}`}
                    />
                  </PaginationItem>

                  <PaginationItem>
                    <PaginationLink
                      onClick={() => handlePageChange(1)}
                      className={`cursor-pointer ${currentPage === 1 ? "bg-black text-white hover:bg-black hover:text-white" : ""}`}
                    >
                      1
                    </PaginationLink>
                  </PaginationItem>

                  {currentPage > 3 && <span className="text-gray-500">…</span>}

                  {currentPage !== 1 && currentPage !== totalPages && (
                    <PaginationItem>
                      <PaginationLink
                        isActive
                        className="cursor-pointer bg-black text-white hover:bg-black hover:text-white"
                        onClick={() => { }}
                      >
                        {currentPage}
                      </PaginationLink>
                    </PaginationItem>
                  )}

                  {currentPage < totalPages - 2 && (
                    <span className="text-gray-500">…</span>
                  )}

                  {totalPages > 1 && (
                    <PaginationItem>
                      <PaginationLink
                        onClick={() => handlePageChange(totalPages)}
                        className={`cursor-pointer ${currentPage === totalPages ? "bg-black text-white hover:bg-black hover:text-white" : ""}`}
                      >
                        {totalPages}
                      </PaginationLink>
                    </PaginationItem>
                  )}

                  <PaginationItem>
                    <PaginationNext
                      onClick={() => handlePageChange(currentPage + 1)}
                      className={`cursor-pointer transition-all duration-300 ${currentPage === totalPages ? "pointer-events-none opacity-40" : "hover:bg-gray-100"}`}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
          </div>

          <div className="mt-16 bg-white rounded-2xl p-10 md:p-12 shadow-xl border border-[#E5E0DA]">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="text-center md:text-left md:w-3/5 mb-6 md:mb-0">
                <h2 className="text-4xl font-sans mb-2 text-[#3A332C]">
                  {bottomCard?.title?.split(' ').slice(0, -1).join(' ')}{' '}
                  <span className="font-dancing text-5xl text-[#BB9D77]">
                    {bottomCard?.title?.split(' ').pop()}
                  </span>
                </h2>
                <p className="text-md text-[#8C8681] max-w-xl my-4 mx-auto md:mx-0 font-sans whitespace-pre-line">
                  {bottomCard?.subtitle}
                </p>
              </div>
              <div className="md:w-auto flex justify-center md:justify-end">
                <Button
                  onClick={() => router.push('/contact')}
                  size="lg"
                  className="px-10 py-3 text-lg font-semibold rounded-full text-white bg-[#BB9D77] hover:bg-[#A38B6B] transition duration-300 shadow-md"
                  style={{ height: 'auto' }}
                >
                  <Users className="h-5 w-5 mr-3 font-sans" />
                  Contact Our Team
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HireClient;
