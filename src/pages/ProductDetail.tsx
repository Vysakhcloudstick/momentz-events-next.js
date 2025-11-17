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
} from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { fetchProductData } from "@/redux/slice/productSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart, fetchCartItems, updateCartItemQuantity } from "@/redux/slice/CartSlice";
import { useToast } from "@/components/ui/use-toast";



const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  // State for Success Dialog
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  console.log("selectedimage",selectedImageIndex)
  const { addItem } = useCart();
  const dispatch = useAppDispatch()
  const { productData } = useAppSelector((state) => state.product)
  const { cartData } = useAppSelector((state) => state.cart)
  const cartId = localStorage.getItem("cartId")


  const getCartItems=async()=>{
    await dispatch(fetchCartItems({cartId}))
  }



  useEffect(() => {
    dispatch(fetchProductData())
    getCartItems()
  }, [dispatch])

  // Find the product by ID
   const product = productData?.find(p => p.id === Number(id))
  console.log("product", product)


  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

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
      cartId:cartId,
      title: product?.title,
      price: product?.price,
      image: product?.image?.id, 
      category: product?.category,
      rentalDays: 1, 
    };

    try {
      if (exisitingCartItem) {
        
        const newTotalQuantity = exisitingCartItem.quantity + quantity;
        console.log("newTOtalQuantity",newTotalQuantity)

       
        

        await dispatch(updateCartItemQuantity({id:exisitingCartItem.id , item:newTotalQuantity}));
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

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Success Dialog Component */}
      <Dialog open={isSuccessDialogOpen} onOpenChange={setIsSuccessDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader className="flex items-center text-center pt-4">
            <CheckCircle className="h-10 w-10 text-green-500 mb-2" />
            <DialogTitle className="text-2xl font-bold text-slate-400">Success!</DialogTitle>
            <DialogDescription className="text-base text-slate-300">
              {successMessage}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <DialogClose asChild>
              <Button onClick={() => navigate('/cart')} className="bg-primary hover:bg-primary/90">
                <ShoppingCart className="h-4 w-4 mr-2" />
                View Cart
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button onClick={()=>navigate('/hire')} variant="outline">
                Continue Shopping
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link
              to="/"
              className="flex items-center text-slate-500 hover:text-primary transition-colors duration-200 group"
            >
              <Home className="h-4 w-4 mr-1 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-medium">Home</span>
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-300" />
            <Link
              to="/hire"
              className="text-slate-500 hover:text-primary transition-colors duration-200 font-medium hover:underline decoration-primary decoration-2 underline-offset-4"
            >
              Hire
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-300" />
            <span className="text-slate-400 font-medium">
              {product?.category}
            </span>
            <ChevronRight className="h-4 w-4 text-slate-300" />
            <span className="text-slate-700 font-semibold max-w-xs truncate">
              {product?.title}
            </span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Back button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 hover:bg-slate-100"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-xl overflow-hidden shadow-sm">
              <img
                src={selectedImageIndex? `https://stapi.abhilashca.site${selectedImageIndex}` :`https://stapi.abhilashca.site${product?.image?.url}`}
                alt={product?.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Image thumbnails */}
            
              <div className="flex gap-3">
                {product?.imageThumbnail?.map((thumb, index) => (
                  <button
                    key={thumb.id || index}
                    onClick={() => setSelectedImageIndex(thumb?.url)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${selectedImageIndex === thumb?.url ? 'border-primary' : 'border-slate-200'
                      }`}
                  >
                    <img
                      src={`https://stapi.abhilashca.site${thumb?.url}`}
                      alt={`${product?.title} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <Badge variant="outline" className="mb-3 border-primary text-primary">
                {product?.category}
              </Badge>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{product?.title}</h1>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium text-slate-700">{product?.rating}</span>
                </div>
                <span className="text-slate-500">{product?.review}</span>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  {product?.availability}
                </Badge>
              </div>
            </div>

            {/* Price */}
            <div className="bg-slate-100 rounded-xl p-6">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-bold text-primary">${product?.price}</span>
                <span className="text-slate-600">per day</span>
              </div>
              <p className="text-sm text-slate-600">Minimum 1-day rental</p>
            </div>

            {/* Quantity Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">Quantity</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  className="h-10 w-10"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 text-center"
                  min="1"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={incrementQuantity}
                  className="h-10 w-10"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Total Price */}
            <div className="bg-primary/5 rounded-xl p-4">
              <div className="flex justify-between items-center">
                <span className="font-medium text-slate-700">Total ({quantity} item{quantity > 1 ? 's' : ''})</span>
                <span className="text-2xl font-bold text-primary">${totalPrice}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                className="flex-1 bg-primary hover:bg-primary/90 text-white h-12"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12">
                <Share className="h-5 w-5" />
              </Button>
            </div>

            {/* Service Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-xs text-slate-600">Free Delivery</p>
              </div>
              <div className="text-center">
                <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-xs text-slate-600">Insured Items</p>
              </div>
              <div className="text-center">
                <Clock className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-xs text-slate-600">24/7 Support</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Description */}
            <Card className="lg:col-span-2 bg-white shadow-sm border border-slate-200">
              <CardHeader className="border-b border-slate-100">
                <CardTitle className="text-2xl font-semibold text-slate-900">Description</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-slate-600 leading-relaxed mb-6">
                  {product?.detailDescription}
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-800 text-lg">Key Features:</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {product?.descriptionFeatures.split('\n').map((feature, index) => (
                      <div key={index} className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
                        <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Specifications */}
            <Card className="bg-white shadow-sm border border-slate-200">
              <CardHeader className="border-b border-slate-100">
                <CardTitle className="text-2xl font-semibold text-slate-900">Specifications</CardTitle>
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
                            className="flex justify-between items-center py-3 border-b border-slate-100 last:border-b-0"
                          >
                            <span className="text-slate-600 font-medium">{key}:</span>
                            <span className="font-semibold text-slate-800 text-right">{String(value)}</span>
                          </div>
                        ))}
                    </div>
                  )}

                </div>
              </CardContent>
            </Card>
          </div>

          {/* Rental Terms */}
          <Card className="bg-white shadow-sm border border-slate-200">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="text-2xl font-semibold text-slate-900">Rental Terms</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {product?.RentalTerms.split('\n').map((term, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-slate-700 font-medium">{term}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Related Products Section - Moved to bottom */}
        <div className="mt-20 pt-12 border-t border-slate-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">You might also like</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Discover more premium rental items that complement your selection
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {productData?.slice(1, 4).map((relatedProduct) => {


              return (
                <Card
                  key={relatedProduct?.id}
                  className="group hover:shadow-lg transition-all duration-300 bg-white border-none"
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
                      <Badge variant="outline" className="text-xs border-primary text-primary">
                        {relatedProduct?.category}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-slate-600">{relatedProduct?.rating}</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg mb-2">
                      <Link
                        to={`/hire/${relatedProduct?.id}`}
                        className="hover:text-primary transition-colors"
                      >
                        {relatedProduct?.title}
                      </Link>
                    </CardTitle>
                    <p className="text-sm text-slate-600 mb-3">{relatedProduct?.description}</p>
                    <div className="flex justify-between items-center">
                      <div className="text-xl font-bold text-primary">${relatedProduct?.price}/day</div>
                      <Button onClick={handleAddToCart} size="sm" variant="outline">
                        <ShoppingCart className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>

        </div>

        {/* Call to Action Footer */}
        <div className="mt-16 mb-8 text-center bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            Ready to make your event unforgettable?
          </h3>
          <p className="text-slate-600 mb-6 max-w-xl mx-auto">
            Contact our team for personalized recommendations and custom packages
          </p>
          <div className="flex gap-4 justify-center">
           
              <Button onClick={()=>navigate('/contact')} size="lg" className="bg-primary hover:bg-primary/90 text-white">
                Get Quote
              </Button>
           
         
              <Button onClick={()=>navigate('/hire')} size="lg" variant="outline">
                Browse More
              </Button>
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;