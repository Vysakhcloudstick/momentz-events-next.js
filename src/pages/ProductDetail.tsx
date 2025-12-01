import { useParams, useNavigate, Link } from "react-router-dom";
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
  Maximize, // Added Maximize icon for the "View in Inches" button
  RotateCw, // Added Rotate icon
} from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { fetchProductData } from "@/redux/slice/productSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart, fetchCartItems, updateCartItemQuantity } from "@/redux/slice/CartSlice";
import { useToast } from "@/components/ui/use-toast";

// 🎨 COMPATTÒ THEME MAPPING
const PRIMARY = 'bg-[#BB9D77] hover:bg-[#BB9D77]/90 text-white'; // Primary/Button Color
const PRIMARY_TEXT = 'text-[#BB9D77]'; // Text color for primary
const PRIMARY_BORDER = 'border-[#BB9D77]'; // Border color for primary
const PRIMARY_BG_LIGHT = 'bg-[#BB9D77]/10'; // Light background tint for primary
const DARK_TEXT = 'text-[#3A332C]'; // Main Text/Title Color (was text-slate-900/700/800)
const LIGHT_ACCENT_TEXT = 'text-[#8C8681]'; // Secondary Text/Subtle Text (was text-slate-500/600)
const CANVAS_BG = 'bg-[#F5F2ED]'; // Light Canvas/Background (was bg-slate-50)
const CARD_BG = 'bg-[#FFFFFF]'; // Card Background
const BORDER_COLOR = 'border-[#E5E0DA]'; // Subtle Border Color (was border-slate-100/200)

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");


  const { addItem } = useCart();
  const dispatch = useAppDispatch()
  const { productData } = useAppSelector((state) => state.product)
  const { cartData } = useAppSelector((state) => state.cart)
  const cartId = localStorage.getItem("cartId")


  const getCartItems = async () => {
    await dispatch(fetchCartItems({ cartId }))
  }



  useEffect(() => {
    dispatch(fetchProductData())
    getCartItems()
  }, [dispatch])

  // Find the product by ID
  const product = productData?.find(p => p.id === Number(id))


  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  const relatedProducts = productData
    ?.filter(p => p.category === product?.category && p.id !== product?.id)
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

        // Use Dialog instead of alert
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


        // Use Dialog instead of alert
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

  // New handler for rotation simulation


  return (
    <div className={`min-h-screen pt-20 ${CANVAS_BG}`}>
      <Dialog open={isSuccessDialogOpen} onOpenChange={setIsSuccessDialogOpen}>
        <DialogContent className={`sm:max-w-[425px] ${CANVAS_BG}`}>
          <DialogHeader className="flex items-center text-center pt-4">
            <CheckCircle className="h-8 w-8 text-green-500 mb-2" />
            <DialogTitle className={`text-2xl font-bold ${PRIMARY_TEXT}`}>Success!</DialogTitle>
            <DialogDescription className={`text-base text-center ${LIGHT_ACCENT_TEXT}`}>
              {successMessage}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <DialogClose asChild>
              <Button onClick={() => navigate('/cart')} className={`${PRIMARY}`}>
                <ShoppingCart className="h-4 w-4 mr-2" />
                View Cart
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button onClick={() => navigate('/hire')} className={`hover:bg-transparent my-2 sm:my-0 hover:${PRIMARY_TEXT} hover:${BORDER_COLOR}`} variant="outline">
                Continue Shopping
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className={`pt-10`}>
        <div className="max-w-7xl mx-auto  py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link
              to="/"
              className={`flex items-center ${LIGHT_ACCENT_TEXT} hover:${PRIMARY_TEXT} transition-colors duration-200 group`}
            >
              <Home className="h-4 w-4 mr-1 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-medium">Home</span>
            </Link>
            <ChevronRight className={`h-4 w-4 ${LIGHT_ACCENT_TEXT}`} />
            <Link
              to="/hire"
              className={`${LIGHT_ACCENT_TEXT} hover:${PRIMARY_TEXT} transition-colors duration-200 font-medium hover:underline decoration-primary decoration-2 underline-offset-4`}
            >
              Hire
            </Link>
            {/* <ChevronRight className={`h-4 w-4 ${LIGHT_ACCENT_TEXT}`} />
            <span className={`${LIGHT_ACCENT_TEXT} font-medium`}>
                {product?.category}
            </span> */}
            <ChevronRight className={`h-4 w-4 ${LIGHT_ACCENT_TEXT}`} />
            <span className={`${DARK_TEXT} font-semibold max-w-xs truncate`}>
              {product?.title}
            </span>
          </nav>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Back button - Removed as per new design style, focusing on a cleaner look */}

        {/* Main Product Section - Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-5 bg-white rounded-2xl overflow-hidden shadow-2xl shadow-gray-200">

          {/* LEFT COLUMN: Product Images & Gallery (Takes 3/5 width on large screens) */}
          <div className={`lg:col-span-3 p-10 space-y-6`}>
            <div className="flex flex-col items-center space-y-6">
              {/* Main Image View */}
              <div className={`aspect-square w-full rounded-xl overflow-hidden relative border ${BORDER_COLOR}`}>
                <img
                  src={selectedImageIndex ? `https://stapi.abhilashca.site${selectedImageIndex}` : `https://stapi.abhilashca.site${product?.image?.url}`}
                  alt={product?.title}
                  // Apply rotation style for simulation
                  className="w-full h-full object-contain transition-transform duration-500 ease-in-out"

                />
              </div>

              {/* Rotation Control and Thumbnails (Restored for functionality) */}
              <div className="flex flex-col items-center w-full">



                {/* Image thumbnails */}
                <div className="flex gap-4 overflow-x-auto pb-2 justify-center">
                  {/* Show main image as the first thumbnail */}
                  <button
                    onClick={() => setSelectedImageIndex(0)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors flex-shrink-0 ${!selectedImageIndex ? PRIMARY_BORDER : BORDER_COLOR
                      }`}
                  >
                    <img
                      src={`https://stapi.abhilashca.site${product?.image?.url}`}
                      alt={`${product?.title} thumbnail 1`}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  {/* Other thumbnails */}
                  {product?.imageThumbnail?.map((thumb, index) => (
                    <button
                      key={thumb.id || index}
                      onClick={() => setSelectedImageIndex(thumb?.url)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors flex-shrink-0 ${selectedImageIndex === thumb?.url ? PRIMARY_BORDER : BORDER_COLOR
                        }`}
                    >
                      <img
                        src={`https://stapi.abhilashca.site${thumb?.url}`}
                        alt={`${product?.title} thumbnail ${index + 2}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Product Details (Takes 2/5 width on large screens) */}
          {/* Added a subtle left border for separation and increased vertical padding/spacing */}
          <div className={`lg:col-span-2 p-10 border-l ${BORDER_COLOR} space-y-8`}>

            {/* Category, Title and Reviews */}
            <div className="space-y-3">
              {/* Using the Primary Badge style */}
              <Badge variant="outline" className={`mb-3 ${PRIMARY_BORDER} ${PRIMARY_TEXT}`}>
                {product?.category}
              </Badge>
              {/* Bolder, slightly larger title */}
              <h1 className={`text-4xl font-extrabold ${DARK_TEXT}`}>{product?.title}</h1>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className={`font-semibold ${DARK_TEXT}`}>{product?.rating}</span>
                </div>
                <span className={`${LIGHT_ACCENT_TEXT}`}>{product?.review}</span>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  {product?.availability}
                </Badge>
              </div>
            </div>

            {/* Short Description (Restored with placeholder text for modern look) */}


            {/* Price, Quantity, and Action Buttons Group - Highlighted Block */}
            <div className={`p-10 ${PRIMARY_BG_LIGHT} rounded-xl space-y-6`}>

              {/* Price Display */}
              <div className="flex justify-between items-center pb-4 border-b border-[#BB9D77]/20">
                <span className={`text-4xl font-bold ${PRIMARY_TEXT}`}>${product?.price}</span>
                <span className={`text-lg ${DARK_TEXT}`}>per day</span>
              </div>

              {/* Quantity Selection and Total Price */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className={`text-lg font-semibold ${DARK_TEXT}`}>Quantity</label>

                  {/* Cleaned-up Quantity Control */}
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={decrementQuantity}
                      disabled={quantity <= 1}
                      className="h-10 w-10 hover:bg-transparent text-xl text-[#3A332C]"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 h-10 text-center text-lg font-semibold border-y-0 border-x border-gray-300 focus-visible:ring-0 rounded-none"
                      min="1"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={incrementQuantity}
                      className="h-10 w-10 text-xl text-[#3A332C] hover:bg-transparent"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Total Price (Separate line for clarity) */}
                <div className="flex justify-between items-center pt-2">
                  <span className={`font-medium ${DARK_TEXT}`}>Total Price:</span>
                  <span className={`text-2xl font-bold ${PRIMARY_TEXT}`}>${totalPrice}</span>
                </div>
              </div>


              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  onClick={handleAddToCart}
                  // Applied the Primary theme style
                  className={`flex-1 ${PRIMARY} h-12 text-sm font-semibold`}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  ADD TO CART
                </Button>
                {/* Added a secondary action button with Primary accent */}
                <Button
                  variant="outline"
                  size="icon"
                  className={`h-12 w-12 border ${PRIMARY_BORDER} ${PRIMARY_TEXT} hover:bg-transparent hover:${PRIMARY_TEXT}`}
                >
                  <Heart className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Service Features - Retained the original structure and theming */}
            <div className={`grid grid-cols-3 gap-4 pt-8 border-t ${BORDER_COLOR}`}>
              <div className="text-center">
                <Truck className={`h-6 w-6 mx-auto mb-2 ${PRIMARY_TEXT}`} />
                <p className={`text-xs ${LIGHT_ACCENT_TEXT}`}>Free Delivery</p>
              </div>
              <div className="text-center">
                <Shield className={`h-6 w-6 mx-auto mb-2 ${PRIMARY_TEXT}`} />
                <p className={`text-xs ${LIGHT_ACCENT_TEXT}`}>Insured Items</p>
              </div>
              <div className="text-center">
                <Clock className={`h-6 w-6 mx-auto mb-2 ${PRIMARY_TEXT}`} />
                <p className={`text-xs ${LIGHT_ACCENT_TEXT}`}>24/7 Support</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs - Kept largely the same structure but outside the main white box */}
        <div className="mt-16 space-y-8">

          {/* Description & Specifications */}
          <div className="grid grid-cols-1  gap-8">
            {/* Description Card */}
            <Card className={`lg:col-span-2 ${CARD_BG} shadow-sm border ${BORDER_COLOR}`}>
              <CardHeader className={`border-b ${BORDER_COLOR}`}>
                <CardTitle className={`text-2xl font-semibold ${DARK_TEXT}`}>Description</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className={`${LIGHT_ACCENT_TEXT} leading-relaxed mb-6`}>
                  {product?.detailDescription}
                </p>
                <div className="space-y-3">
                  <h4 className={`font-semibold ${DARK_TEXT} text-lg`}>Key Features:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2"> {/* Added md:grid-cols-2 for better feature layout */}
                    {product?.descriptionFeatures.split('\n').map((feature, index) => (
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
                            <span className={`${LIGHT_ACCENT_TEXT} font-medium`}>{key}:</span>
                            <span className={`font-semibold ${DARK_TEXT} text-right`}>{String(value)}</span>
                          </div>
                        ))}
                    </div>
                  )}

                </div>
              </CardContent>
            </Card> */}
          </div>

          {/* Rental Terms Card */}
          <Card className={`${CARD_BG} shadow-sm border ${BORDER_COLOR}`}>
            <CardHeader className={`border-b ${BORDER_COLOR}`}>
              <CardTitle className={`text-2xl font-semibold ${DARK_TEXT}`}>Rental Terms</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {product?.RentalTerms.split('\n').map((term, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-[#F5F2ED] rounded-lg">
                    <Calendar className={`h-5 w-5 ${PRIMARY_TEXT} flex-shrink-0`} />
                    <span className={`${DARK_TEXT} font-medium`}>{term}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Related Products Section - Kept the same structure */}
        <div className={`mt-20 pt-12 border-t ${BORDER_COLOR}`}>
          {relatedProducts && relatedProducts.length > 0 && (
            <div className={`mt-20 pt-12 border-t ${BORDER_COLOR}`}>

              {/* Header */}
              <div className="text-center mb-12">
                <h2 className={`text-3xl font-bold ${DARK_TEXT} mb-4`}>You might also like</h2>
                <p className={`${LIGHT_ACCENT_TEXT} max-w-2xl mx-auto`}>
                  Discover more premium rental items that complement your selection
                </p>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedProducts.map((relatedProduct) => (
                  <Card
                    key={relatedProduct?.id}
                    className={`group hover:shadow-lg transition-all duration-300 ${CARD_BG} border ${BORDER_COLOR}`}
                  >
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={`https://stapi.abhilashca.site${relatedProduct?.image?.url}`}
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
                          to={`/hire/${relatedProduct?.id}`}
                          className={`hover:${PRIMARY_TEXT} transition-colors`}
                        >
                          {relatedProduct?.title}
                        </Link>
                      </CardTitle>

                      <p className={`text-sm ${LIGHT_ACCENT_TEXT} mb-3`}>
                        {relatedProduct?.description}
                      </p>

                      <div className="flex justify-between items-center">
                        <div className={`text-xl font-bold ${PRIMARY_TEXT}`}>
                          ${relatedProduct?.price}/day
                        </div>

                        <Button
                          onClick={handleAddToCart}
                          className={`hover:bg-transparent hover:${PRIMARY_TEXT} hover:border ${BORDER_COLOR}`}
                          size="sm"
                          variant="outline"
                        >
                          <ShoppingCart className="h-4 w-4 mr-1" />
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

        {/* Call to Action Footer - Kept the same structure */}
        <div className={`mt-16 mb-8 text-center bg-gradient-to-r from-[#BB9D77]/5 to-[#E5E0DA]/5 rounded-2xl p-12`}>
          <h3 className={`text-2xl font-bold ${DARK_TEXT} mb-4`}>
            Ready to make your event unforgettable?
          </h3>
          <p className={`${LIGHT_ACCENT_TEXT} mb-6 max-w-xl mx-auto`}>
            Contact our team for personalized recommendations and custom packages
          </p>
          <div className="flex gap-4 justify-center">

            <Button onClick={() => navigate('/contact')} size="lg" className={`${PRIMARY}`}>
              Get Quote
            </Button>


            <Button onClick={() => navigate('/hire')} className={`hover:bg-transparent hover:${PRIMARY_TEXT} hover:border ${BORDER_COLOR}`} size="lg" variant="outline">
              Browse More
            </Button>

          </div>
        </div>
      </div>
    </div >
  );
};

export default ProductDetail;