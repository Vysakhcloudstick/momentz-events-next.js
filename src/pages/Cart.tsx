import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  ShoppingBag, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowLeft,
  Calendar,
  CreditCard,
  Shield,
  Truck
} from "lucide-react";
// Removed: import { useCart } from "@/contexts/CartContext"; 
import { useEffect, useState, useMemo } from "react";
import { 
  addOrderSummary,
  fetchCartItems, 
  updateCartItemQuantity, 
  // updateCartItemRentalDays, // Must be defined in CartSlice.ts
  // removeCartItem, // Must be defined in CartSlice.ts
  // clearAllCartItems // Must be defined in CartSlice.ts
} from "@/redux/slice/CartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";



const Cart = () => {
  // Removed: const { state, updateQuantity, updateRentalDays, removeItem, clearCart } = useCart();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { cartData, } = useAppSelector((state) => state.cart);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // --- Calculations based on Redux data (replaces context 'state.total' and 'state.itemCount') ---
 const subtotal = useMemo(() => {
  console.log("cartData in Cart component:", cartData);
  if (!Array.isArray(cartData)) return 0;
  return cartData.reduce(
    (acc, item) => acc + item.price * item.quantity * item.rentalDays,
    0
  );
}, [cartData]);

  // const itemCount = useMemo(() => 
  //   cartData?.reduce((acc, item) => acc + item.quantity, 0), 
  //   [cartData]
  // );
  // -----------------------------------------------------------------------------------------------

  useEffect(() => {
    dispatch(fetchCartItems());
  }, [dispatch]);

 

  const handleQuantityChange = (id: number, newQuantity: number) => {
    const item = Math.max(1, newQuantity);
    dispatch(updateCartItemQuantity({ id, item }));
  };

  const handleRentalDaysChange = (id: number, newDays: number) => {
    const rentalDays = Math.max(1, newDays);
    dispatch(updateCartItemRentalDays({ id, rentalDays })); // Dispatches Redux Thunk
  };

  const handleRemoveItem = (id: number) => {
    dispatch(removeCartItem(id)); // Dispatches Redux Thunk
  };

  const handleClearCart = () => {
    dispatch(clearAllCartItems()); // Dispatches Redux Thunk
  };
  

const handleCheckout = async () => {
  setIsCheckingOut(true);

  const payload = {
    data: {
      Subtotal: subtotal,
      Total: subtotal, 
    },
  };

  try {
    await dispatch(addOrderSummary(payload));
    console.log("Order summary dispatched:", payload);

    setTimeout(() => {
      setIsCheckingOut(false);
      navigate("/checkout");
    }, 2000);
  } catch (error) {
    console.error("Error while adding order summary:", error);
    setIsCheckingOut(false);
  }
};


  // Check for empty cart using Redux data
  if (cartData.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 pt-20">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center">
            <ShoppingBag className="h-24 w-24 mx-auto text-slate-300 mb-6" />
            <h1 className="text-3xl font-bold text-slate-800 mb-4">Your Cart is Empty</h1>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any items to your cart yet. Browse our products and find something perfect for your event.
            </p>
            <Link to="/hire">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Shopping Cart</h1>
            <p className="text-slate-600">
              {cartData?.length} {cartData?.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
          <Link to="/hire">
            <Button variant="outline" className="border-gray-300 hover:bg-gray-50">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Iterates over Redux data */}
            {cartData?.map((item) => (
              <Card key={item.id} className="bg-white shadow-sm border border-slate-200">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                      <img
                        src={`http://localhost:1337${item?.image?.url}`}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Badge variant="outline" className="text-xs mb-2 border-primary text-primary">
                            {item.category}
                          </Badge>
                          <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                          <p className="text-slate-600">${item.price}/day</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveItem(item.id)} // Uses Redux handler
                          className="text-slate-400 hover:text-red-500 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Quantity and Rental Days Controls */}
                      <div className="flex flex-wrap gap-4 items-center">
                        {/* Quantity */}
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-slate-600">Qty:</span>
                          <div className="flex items-center border border-slate-300 rounded-lg">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)} 
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="h-4 w-4 text-black" />
                            </Button>
                            <Input
                              type="number"
                              value={item?.quantity}
                              onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)} // Uses Redux handler
                              className="w-16 h-8 text-center border-none focus-visible:ring-0"
                              min="1"
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => handleQuantityChange(item.id, item?.quantity + 1)} // Uses Redux handler
                            >
                              <Plus className="h-4 w-4 text-black" />
                            </Button>
                          </div>
                        </div>

                        {/* Rental Days */}
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-slate-600">Days:</span>
                          <div className="flex items-center border border-slate-300 rounded-lg">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => handleRentalDaysChange(item.id, item.rentalDays - 1)} // Uses Redux handler
                              disabled={item.rentalDays <= 1}
                            >
                              <Minus className="h-4 w-4 text-black" />
                            </Button>
                            <Input
                              type="number"
                              value={item?.rentalDays}
                              onChange={(e) => handleRentalDaysChange(item.id, parseInt(e.target.value) || 1)} // Uses Redux handler
                              className="w-16 h-8 text-center border-none focus-visible:ring-0"
                              min="1"
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => handleRentalDaysChange(item.id, item.rentalDays + 1)} // Uses Redux handler
                            >
                              <Plus className="h-4 w-4 text-black" />
                            </Button>
                          </div>
                        </div>

                        {/* Item Total */}
                        <div className="ml-auto">
                          <p className="text-lg font-bold text-primary">
                            ${(item.price * item.quantity * item.rentalDays).toFixed(2)}
                          </p>
                          <p className="text-xs text-slate-500">
                            ${item.price} × {item.quantity} × {item.rentalDays} days
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Clear Cart Button */}
            <div className="pt-4">
              <Button
                variant="outline"
                onClick={handleClearCart} // Uses Redux handler
                className="text-red-600 border-red-300 hover:bg-red-50 hover:border-red-400"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear Cart
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Summary Card */}
            <Card className="bg-white shadow-sm border border-slate-200 sticky top-24">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-slate-900">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-slate-600">
                    {/* Uses calculated itemCount and subtotal */}
                    <span>Subtotal ({cartData?.length} items)</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Insurance</span>
                    <span>Included</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2">
                    <div className="flex justify-between text-lg font-bold text-slate-900">
                      <span>Total</span>
                      {/* Uses calculated subtotal */}
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg"
                >
                  {isCheckingOut ? (
                    "Processing..."
                  ) : (
                    <>
                      <CreditCard className="h-5 w-5 mr-2" />
                      Proceed to Checkout
                    </>
                  )}
                </Button>

                {/* Service Features */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-200">
                  <div className="text-center">
                    <Truck className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-xs text-slate-600">Free Delivery</p>
                  </div>
                  <div className="text-center">
                    <Shield className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-xs text-slate-600">Insured</p>
                  </div>
                  <div className="text-center">
                    <Calendar className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-xs text-slate-600">Flexible</p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="bg-slate-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-slate-600 mb-2">Need help with your order?</p>
                  <Link to="/contact">
                    <Button variant="outline" size="sm">
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;