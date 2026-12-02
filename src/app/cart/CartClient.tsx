"use client";
import { strapiUrl } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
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

import { useEffect, useState, useMemo } from "react";
import {
  fetchCartItems,
  fetchCartSeo,
  removeAllCartItems,
  removeCartItem,
  updateCartItemQuantity,
  updateCartItemRentalDays,
} from "@/redux/slice/CartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

// 🎨 Compattō Theme Colors
const primaryColor = '#BB9D77'; // Highlight/Button Color (Earthy Gold/Taupe)
const darkTextColor = '#3A332C'; // Main Text/Title (Dark Brown/Charcoal)
const lightAccentColor = '#8C8681'; // Secondary Text (Muted Gray/Stone)
const canvasColor = '#F5F2ED'; // Light Canvas/Background (Creamy Off-White)
const cardBgColor = '#FFFFFF'; // Card Background
const borderColor = '#E5E0DA'; // Subtle Border Color

const CartClient = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { cartData } = useAppSelector((state) => state.cart);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Calculates subtotal using local state derivation (useMemo + reduce)
  const subtotal = useMemo(() => {
    if (!Array.isArray(cartData)) return 0;
    return cartData.reduce(
      (acc, item) => acc + item.price * item.quantity * item.rentalDays,
      0
    );
  }, [cartData]);

  const cartId = typeof window !== 'undefined' ? localStorage.getItem("cartId") : null;

  useEffect(() => {
    dispatch(fetchCartItems({ cartId: cartId || "" }));
    dispatch(fetchCartSeo());
  }, [dispatch, cartId]);

  const handleQuantityChange = async (id: number, newQuantity: number) => {
    const item = Math.max(1, newQuantity);
    await dispatch(updateCartItemQuantity({ id, item }));
  };

  const handleRentalDaysChange = async (id: number, newDays: number) => {
    const day = Math.max(1, newDays);
    await dispatch(updateCartItemRentalDays({ id, day }));
  };

  const handleRemoveItem = async (id: number) => {
    await dispatch(removeCartItem({ id }));
  };

  const handleClearCart = async () => {
    await dispatch(removeAllCartItems());
    console.warn("clearAllCartItems is not fully implemented. Manual deletion required.");
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      router.push("/checkout");
    }, 2000);
  }

  if (!Array.isArray(cartData) || cartData.length === 0) {
    return (
      <div className="min-h-screen pt-20" style={{ backgroundColor: canvasColor }}>
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center">
            <ShoppingBag className="h-24 w-24 mx-auto mb-6" style={{ color: lightAccentColor }} />
            <h1 className="text-3xl font-sans mb-4" style={{ color: darkTextColor }}>Your Cart is Empty</h1>
            <p className="mb-8 max-w-lg mx-auto font-sans" style={{ color: lightAccentColor }}>
              Looks like you haven't added any items to your cart yet. Browse our products and find something perfect for your event.
            </p>
            <Button
              onClick={() => router.push('/hire')}
              size="lg"
              className="text-white hover:opacity-90"
              style={{ backgroundColor: primaryColor }}
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: canvasColor }}>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-lg sm:text-3xl font-sans mb-2" style={{ color: darkTextColor }}>Shopping Cart</h1>
            <p className="text-xs sm:text-md" style={{ color: lightAccentColor }}>
              {cartData?.length} {cartData?.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
          <Button
            onClick={() => router.push('/hire')}
            variant="outline"
            className="hover:bg-opacity-5"
            style={{
              borderColor: borderColor,
              color: darkTextColor,
              backgroundColor: cardBgColor
            }}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Continue Shopping
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartData?.map((item) => (
              <Card
                key={item.id}
                className="shadow-md"
                style={{
                  backgroundColor: cardBgColor,
                  border: `1px solid ${borderColor}`
                }}
              >
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0" style={{ backgroundColor: canvasColor }}>
                      <img
                        src={strapiUrl(item?.image?.url)}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Badge
                            variant="outline"
                            className="text-xs mb-2"
                            style={{
                              borderColor: primaryColor,
                              color: primaryColor,
                              backgroundColor: cardBgColor
                            }}
                          >
                            {item.category}
                          </Badge>
                          <h3 className="text-lg font-sans" style={{ color: darkTextColor }}>{item.title}</h3>
                          <p style={{ color: lightAccentColor }}>${item.price}/day</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveItem(item.id!)}
                          className="text-slate-400 hover:text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex flex-wrap gap-4 items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-sm" style={{ color: lightAccentColor }}>Qty:</span>
                          <div className="flex items-center rounded-lg" style={{ border: `1px solid ${borderColor}` }}>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-opacity-5"
                              onClick={() => handleQuantityChange(item.id!, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              style={{ color: darkTextColor }}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Input
                              type="number"
                              value={item?.quantity}
                              onChange={(e) => handleQuantityChange(item.id!, parseInt(e.target.value) || 1)}
                              className="w-16 h-8 text-center border-none focus-visible:ring-0"
                              min="1"
                              style={{ color: darkTextColor, backgroundColor: cardBgColor }}
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-opacity-5"
                              onClick={() => handleQuantityChange(item.id!, item?.quantity + 1)}
                              style={{ color: darkTextColor }}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm" style={{ color: lightAccentColor }}>Days:</span>
                          <div className="flex items-center rounded-lg" style={{ border: `1px solid ${borderColor}` }}>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-opacity-5"
                              onClick={() => handleRentalDaysChange(item.id!, item.rentalDays - 1)}
                              disabled={item.rentalDays <= 1}
                              style={{ color: darkTextColor }}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Input
                              type="number"
                              value={item?.rentalDays}
                              onChange={(e) => handleRentalDaysChange(item.id!, parseInt(e.target.value) || 1)}
                              className="w-16 h-8 text-center border-none focus-visible:ring-0"
                              min="1"
                              style={{ color: darkTextColor, backgroundColor: cardBgColor }}
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-opacity-5"
                              onClick={() => handleRentalDaysChange(item.id!, item.rentalDays + 1)}
                              style={{ color: darkTextColor }}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="ml-auto">
                          <p className="text-lg font-sans" style={{ color: primaryColor }}>
                            ${(item.price * item.quantity * item.rentalDays).toFixed(2)}
                          </p>
                          <p className="text-xs" style={{ color: lightAccentColor }}>
                            ${item.price} × {item.quantity} × {item.rentalDays} days
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="pt-4">
              <Button
                variant="outline"
                onClick={handleClearCart}
                className="text-red-600 hover:text-red-700"
                style={{
                  borderColor: borderColor,
                  backgroundColor: canvasColor,
                }}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear Cart
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <Card
              className="shadow-lg sticky top-24"
              style={{
                backgroundColor: cardBgColor,
                border: `1px solid ${borderColor}`
              }}
            >
              <CardHeader>
                <CardTitle className="text-xl font-sans" style={{ color: darkTextColor }}>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between" style={{ color: lightAccentColor }}>
                    <span>Subtotal ({cartData?.length} items)</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between" style={{ color: lightAccentColor }}>
                    <span>Insurance</span>
                    <span>Included</span>
                  </div>
                  <div className="pt-2" style={{ borderTop: `1px solid ${borderColor}` }}>
                    <div className="flex justify-between text-lg font-sans" style={{ color: darkTextColor }}>
                      <span>Total</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full text-white h-12 text-lg hover:opacity-90 font-sans"
                  style={{ backgroundColor: primaryColor }}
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

                <div className="rounded-lg p-4 text-center" style={{ backgroundColor: canvasColor }}>
                  <p className="text-sm mb-2" style={{ color: lightAccentColor }}>Need help with your order?</p>
                  <Button
                    onClick={() => router.push('/contact')}
                    variant="outline"
                    size="sm"
                    className="hover:bg-opacity-5"
                    style={{
                      borderColor: borderColor,
                      color: darkTextColor,
                      backgroundColor: cardBgColor
                    }}
                  >
                    Contact Us
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartClient;
