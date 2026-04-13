"use client";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
  ShoppingCart,
  Star,
  ArrowLeft,
  Plus,
  Minus,
  Heart,
  Share,
  Calendar,
  Shield,
  Truck,
  Clock,
  ChevronRight,
  Home,
  CheckCircle,
  Users,
  Sparkles,
  ShieldCheck,

} from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { fetchProductData } from "@/redux/slice/productSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart, fetchCartItems, updateCartItemQuantity } from "@/redux/slice/CartSlice";
import { useToast } from "@/components/ui/use-toast";

const PRIMARY = 'bg-[#BB9D77] hover:bg-[#BB9D77]/90 text-white';
const PRIMARY_TEXT = 'text-[#BB9D77]';
const PRIMARY_BORDER = 'border-[#BB9D77]';
const PRIMARY_BG_LIGHT = 'bg-[#BB9D77]/10';
const DARK_TEXT = 'text-[#3A332C]';
const LIGHT_ACCENT_TEXT = 'text-[#8C8681]';
const CANVAS_BG = 'bg-[#F5F2ED]';
const CARD_BG = 'bg-[#FFFFFF]';
const BORDER_COLOR = 'border-[#E5E0DA]';

interface ProductDetailProps {
  initialData?: any | null;
}

const ProductDetail = ({ initialData }: ProductDetailProps) => {
  const params = useParams();
  const slug = params?.slug as string;
  const router = useRouter();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState<string | 0>(0);
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");


  const { addItem } = useCart();
  const dispatch = useAppDispatch()
  const { productData } = useAppSelector((state) => state.product)
  const { cartData } = useAppSelector((state) => state.cart)
  const cartId = typeof window !== 'undefined' ? localStorage.getItem("cartId") : null;


  const getCartItems = async () => {
    await dispatch(fetchCartItems({ cartId }))
  }



  useEffect(() => {
    dispatch(fetchProductData())
    getCartItems()
  }, [dispatch, slug])

  const product = (productData?.find(p => p.slug === slug)) || initialData;


  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  const relatedProducts = productData
    ?.filter(p => p.category === product?.category && p.slug !== product?.slug)
    ?.slice(0, 3);


  const handleAddToCart = async () => {


    if (!product || product.availability === 'Unavailable') {

      toast({
        title: "Product Unavailable",
        description: `Sorry, ${product?.title || 'this item'} is currently out of stock for immediate booking.`,
        variant: "destructive",
      });

      return;
    }
    const exisitingCartItem = cartData?.find(p => p.title === product?.title);

    const itemData = {
      cartId: cartId,
      title: product?.title,
      price: product?.price,
      image: product?.image?.id,
      category: product?.category,
      rentalDays: 1,
    };

    try {
      if (exisitingCartItem) {

        const newTotalQuantity = exisitingCartItem.quantity + quantity;




        await dispatch(updateCartItemQuantity({ id: exisitingCartItem.id, item: newTotalQuantity }));
        getCartItems()

        setSuccessMessage(`Updated quantity to ${newTotalQuantity} for ${product.title} in your cart!`);
        setIsSuccessDialogOpen(true);

      } else {

        const createPayload = {
          data: {
            ...itemData,
            quantity: quantity
          }
        };

        await dispatch(addToCart(createPayload));


        setSuccessMessage(`Added ${quantity} ${product.title} to your cart successfully!`);
        setIsSuccessDialogOpen(true);
      }

      getCartItems()

      addItem({
        id: Number(product.id),
        title: product?.title,
        price: product?.price,
        image: product?.image?.url,
        category: product?.category,
        rentalDays: 1,
        quantity: quantity
      });

    } catch (error: any) {
      console.error("Error in handleAddToCart:", error);
      toast({
        title: "Failed",
        description: `Failed to add item to cart`,
        variant: "destructive",
      });
    }
  };

  const totalPrice = product?.price * quantity;



  return (
    <div className={`min-h-screen pt-20 ${CANVAS_BG}`}>
      <Dialog open={isSuccessDialogOpen} onOpenChange={setIsSuccessDialogOpen}>
        <DialogContent className={`sm:max-w-[425px] ${CANVAS_BG}`}>
          <DialogHeader className="flex items-center text-center pt-4">
            <CheckCircle className="h-8 w-8 text-green-500 mb-2" />
            <DialogTitle className={`text-2xl font-sans ${PRIMARY_TEXT}`}>Success!</DialogTitle>
            <DialogDescription className={`text-base text-center font-sans ${LIGHT_ACCENT_TEXT}`}>
              {successMessage}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <DialogClose asChild>
              <Button onClick={() => router.push('/cart')} className={`${PRIMARY}`}>
                <ShoppingCart className="h-4 w-4 mr-2" />
                View Cart
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button onClick={() => router.push('/hire')} className={`hover:bg-transparent my-2 sm:my-0 hover:${PRIMARY_TEXT} hover:${BORDER_COLOR}`} variant="outline">
                Continue Shopping
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className={`pt-10`}>
        <div className="max-w-7xl mx-auto px-6 xl:px-8 py-6">
          <nav className="flex items-center space-x-2 text-sm">
            <Link
              href="/"
              className={`flex items-center ${LIGHT_ACCENT_TEXT} hover:${PRIMARY_TEXT} transition-colors duration-200 group`}
            >
              <Home className="h-4 w-4 mr-1 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-sans">Home</span>
            </Link>
            <ChevronRight className={`h-4 w-4 ${LIGHT_ACCENT_TEXT}`} />
            <Link
              href="/hire"
              className={`${LIGHT_ACCENT_TEXT} hover:${PRIMARY_TEXT} transition-colors duration-200 font-sans hover:underline decoration-primary decoration-2 underline-offset-4`}
            >
              Hire
            </Link>
            {/* <ChevronRight className={`h-4 w-4 ${LIGHT_ACCENT_TEXT}`} />
            <span className={`${LIGHT_ACCENT_TEXT} font-medium`}>
                {product?.category}
            </span> */}
            <ChevronRight className={`h-4 w-4 ${LIGHT_ACCENT_TEXT}`} />
            <span className={`${DARK_TEXT} font-sans max-w-xs truncate`}>
              {product?.title}
            </span>
          </nav>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 xl:px-8 py-1">

        <div className="space-y-3 w-full mb-8">
          <h1 className={`text-2xl sm:text-3xl font-sans ${DARK_TEXT}`}>{product?.title}</h1>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className={`font-sans ${DARK_TEXT}`}>{product?.rating}</span>
            </div>
            <span className={`${LIGHT_ACCENT_TEXT}`}>{product?.review}</span>
            <Badge className="bg-green-100 text-green-800 border-green-200">
              {product?.availability}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 bg-white rounded-2xl overflow-hidden shadow-2xl shadow-gray-200">


          <div className={`lg:col-span-3 p-10 space-y-6`}>
            <div className="flex flex-col space-y-6">

              <div className={`aspect-square w-full rounded-xl overflow-hidden relative border ${BORDER_COLOR}`}>
                <img
                  src={selectedImageIndex 
                    ? (selectedImageIndex.startsWith("http") ? selectedImageIndex : `https://strapi.momentzevents.com.au${selectedImageIndex}`)
                    : (product?.image?.url?.startsWith("http") ? product.image.url : `https://strapi.momentzevents.com.au${product?.image?.url}`)}
                  alt={product?.title}
                  className="w-full h-full object-contain transition-transform duration-500 ease-in-out"
                />
              </div>

            </div>
          </div>



          <div className={`lg:col-span-2 p-10 border-l ${BORDER_COLOR} space-y-2`}>

            <div className="space-y-2">
              <Badge variant="outline" className={`mb-3 ${PRIMARY_BORDER} ${PRIMARY_TEXT}`}>
                {product?.category}
              </Badge>
            </div>

            <div className="flex flex-col w-full">
              <div className="flex gap-4 overflow-x-auto pb-2 justify-start">
                <button
                  onClick={() => setSelectedImageIndex(0)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors flex-shrink-0 ${!selectedImageIndex ? PRIMARY_BORDER : BORDER_COLOR
                    }`}
                >
                  <img
                    src={product?.image?.url?.startsWith("http") 
                      ? product.image.url 
                      : `https://strapi.momentzevents.com.au${product?.image?.url}`}
                    alt={`${product?.title} thumbnail 1`}
                    className="w-full h-full object-cover"
                  />
                </button>

                {product?.imageThumbnail?.url?.map((thumb, index) => (
                  <button
                    key={thumb.id || index}
                    onClick={() => setSelectedImageIndex(thumb?.url)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors flex-shrink-0 ${selectedImageIndex === thumb?.url ? PRIMARY_BORDER : BORDER_COLOR
                      }`}
                  >
                    <img
                      src={thumb?.url?.startsWith("http")
                        ? thumb.url
                        : `https://strapi.momentzevents.com.au${thumb?.url}`}
                      alt={`${product?.title} thumbnail ${index + 2}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>





            <div className={`p-10 ${PRIMARY_BG_LIGHT} rounded-xl space-y-6`}>


              <div className="flex justify-between items-center pb-4 border-b border-[#BB9D77]/20">
                <span className={`text-4xl font-sans ${PRIMARY_TEXT}`}>${product?.price}</span>
                <span className={`text-lg ${DARK_TEXT}`}>Per day</span>
              </div>


              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-center   text-center">
                  <label className={`text-lg font-sans  my-2 ${DARK_TEXT}`}>Quantity</label>

                  <div className="flex items-center border my-2 border-gray-300 rounded-lg overflow-hidden bg-transparent">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={decrementQuantity}
                      disabled={quantity <= 1}
                      className="h-10 w-10 hover:bg-black/5 text-xl text-[#3A332C]"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className={`w-16 h-10 text-center text-lg font-sans border-y-0 border-x border-gray-300 focus-visible:ring-0 rounded-none bg-transparent ${PRIMARY_TEXT}`}
                      min="1"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={incrementQuantity}
                      className="h-10 w-10 text-xl text-[#3A332C] hover:bg-black/5"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>


                <div className="flex justify-between items-center pt-2">
                  <span className={`font-sans ${DARK_TEXT}`}>Total Price:</span>
                  <span className={`text-2xl font-sans ${PRIMARY_TEXT}`}>${totalPrice}</span>
                </div>
              </div>



              <div className="flex gap-4 pt-4">
                <Button
                  onClick={handleAddToCart}

                  className={`flex-1 ${PRIMARY} h-12 text-sm font-sans`}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  ADD TO CART
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className={`hidden sm:flex h-12 w-12 border ${PRIMARY_BORDER} ${PRIMARY_TEXT} bg-transparent hover:bg-transparent hover:${PRIMARY_TEXT} group/heart transition-all duration-300`}
                >
                  <Heart className="h-5 w-5 transition-all duration-300 group-hover/heart:fill-[#BB9D77] group-hover/heart:text-[#BB9D77]" />
                </Button>
              </div>
            </div>


            <div className={`grid grid-cols-3 gap-4 pt-8 border-t ${BORDER_COLOR}`}>
              <div className="text-center">
                <Star className={`h-6 w-6 mx-auto mb-2 ${PRIMARY_TEXT}`} />
                <p className={`text-xs ${LIGHT_ACCENT_TEXT}`}>Quality</p>
              </div>
              <div className="text-center">
                <Users className={`h-6 w-6 mx-auto mb-2 ${PRIMARY_TEXT}`} />
                <p className={`text-xs ${LIGHT_ACCENT_TEXT}`}>Expertise</p>
              </div>

              <div className="text-center">
                <ShieldCheck className={`h-6 w-6 mx-auto mb-2 ${PRIMARY_TEXT}`} />
                <p className={`text-xs ${LIGHT_ACCENT_TEXT}`}>Trust</p>
              </div>

            </div>
          </div>
        </div>

        <div className="mt-16 space-y-8">

          <div className="grid grid-cols-1  gap-8">
            <Card className={`lg:col-span-2 ${CARD_BG} shadow-sm border ${BORDER_COLOR}`}>
              <CardHeader className={`border-b ${BORDER_COLOR}`}>
                <CardTitle className={`text-2xl font-sans ${DARK_TEXT}`}>Description</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className={`${LIGHT_ACCENT_TEXT} leading-relaxed mb-6`}>
                  {product?.detailDescription}
                </p>
                <div className="space-y-3">
                  <h4 className={`font-sans ${DARK_TEXT} text-lg`}>Key Features:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2"> 
                    {product?.descriptionFeatures?.split('\n')?.map((feature, index) => (
                      <div key={index} className={`flex items-start gap-3 text-sm ${LIGHT_ACCENT_TEXT} bg-[#F5F2ED] p-3 rounded-lg`}>
                        <div className={`w-2 h-2 mt-1 ${PRIMARY} rounded-full flex-shrink-0`}></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Specifications Card */}
            {/* <Card className={`${CARD_BG} shadow-sm border ${BORDER_COLOR}`}>
              <CardHeader className={`border-b ${BORDER_COLOR}`}>
                <CardTitle className={`text-2xl font-semibold ${DARK_TEXT}`}>Specifications</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {product?.specifications && (
                    <div className="space-y-4">
                      {Object.entries(product.specifications)
                        .filter(([key]) => key !== "id")
                        .map(([key, value]) => (
                          <div
                            key={key}
                            className={`flex justify-between items-center py-3 border-b ${BORDER_COLOR} last:border-b-0`}
                          >
                            <span className={`${LIGHT_ACCENT_TEXT} font-medium`}:</span>
                            <span className={`font-semibold ${DARK_TEXT} text-right`}>{String(value)}</span>
                          </div>
                        ))}
                    </div>
                  )}

                </div>
              </CardContent>
            </Card> */}
          </div>

          <Card className={`${CARD_BG} shadow-sm border ${BORDER_COLOR}`}>
            <CardHeader className={`border-b ${BORDER_COLOR}`}>
              <CardTitle className={`text-2xl font-sans ${DARK_TEXT}`}>Rental Terms</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {product?.RentalTerms?.split('\n')?.map((term, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-[#F5F2ED] rounded-lg">
                    <Calendar className={`h-5 w-5 ${PRIMARY_TEXT} flex-shrink-0`} />
                    <span className={`${DARK_TEXT} font-sans`}>{term}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className={`mt-20 pt-12 border-t ${BORDER_COLOR}`}>
          {relatedProducts && relatedProducts.length > 0 && (
            <div className={`mt-20 pt-12 border-t ${BORDER_COLOR}`}>

              <div className="text-center mb-12">
                <h2 className={`text-3xl font-sans ${DARK_TEXT} mb-4`}>You might also like</h2>
                <p className={`${LIGHT_ACCENT_TEXT} max-w-2xl mx-auto font-sans`}>
                  Discover more premium rental items that complement your selection
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedProducts.map((relatedProduct) => (
                  <Card
                    key={relatedProduct?.id}
                    className={`group hover:shadow-lg transition-all duration-300 ${CARD_BG} border ${BORDER_COLOR}`}
                  >
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={relatedProduct?.image?.url?.startsWith("http")
                          ? relatedProduct.image.url
                          : `https://strapi.momentzevents.com.au${relatedProduct?.image?.url}`}
                        alt={relatedProduct?.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge className="absolute top-3 right-3 bg-green-500 hover:bg-green-600">
                        Available
                      </Badge>
                    </div>

                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="outline" className={`text-xs ${PRIMARY_BORDER} ${PRIMARY_TEXT}`}>
                          {relatedProduct?.category}
                        </Badge>

                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className={`text-sm ${LIGHT_ACCENT_TEXT}`}>
                            {relatedProduct?.rating}
                          </span>
                        </div>
                      </div>

                      <CardTitle className={`text-lg mb-2 ${DARK_TEXT}`}>
                        <Link
                          href={`/hire/${relatedProduct?.slug}`}
                          className={`hover:${PRIMARY_TEXT} transition-colors`}
                        >
                          {relatedProduct?.title}
                        </Link>
                      </CardTitle>

                      <p className={`text-sm ${LIGHT_ACCENT_TEXT} mb-3`}>
                        {relatedProduct?.description}
                      </p>

                      <div className="flex justify-between items-center">
                        <div className={`text-xl font-sans ${PRIMARY_TEXT}`}>
                          ${relatedProduct?.price}/day
                        </div>

                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart();
                          }}
                          className={`bg-transparent border ${PRIMARY_BORDER} ${PRIMARY_TEXT} hover:bg-transparent hover:${PRIMARY_TEXT} group/cart transition-all duration-300 px-2`}
                          size="sm"
                          variant="ghost"
                        >
                          <ShoppingCart className="h-4 w-4 mr-1 transition-all duration-300 group-hover/cart:fill-[#BB9D77]" />
                          Add
                        </Button>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>

            </div>
          )}


        </div>

        <div className={`mt-16 mb-8 text-center bg-gradient-to-r from-[#BB9D77]/5 to-[#E5E0DA]/5 rounded-2xl p-12`}>
          <h3 className={`text-3xl font-dancing ${DARK_TEXT} mb-4`}>
            Ready to make your event unforgettable?
          </h3>
          <p className={`${LIGHT_ACCENT_TEXT} mb-6 max-w-xl mx-auto font-sans`}>
            Contact our team for personalized recommendations and custom packages
          </p>
          <div className="flex gap-4 justify-center">

            <Button onClick={() => router.push('/contact')}  className={` py-5 px-6 text-md ${PRIMARY}`}>
              Get Quote
            </Button>


            <Button onClick={() => router.push('/hire')} className={`py-5 px-6 text-md bg-transparent border ${PRIMARY_BORDER} ${PRIMARY_TEXT} hover:bg-transparent hover:${PRIMARY_TEXT} `}  variant="outline">
              Browse More
            </Button>

          </div>
        </div>
      </div>
    </div >
  );
};

export default ProductDetail;
