import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon, ArrowLeft, CreditCard, MapPin, Calendar as CalendarIconLucide, Clock, ShoppingBag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";
import { fetchCartItems, fetchOrderSummary } from "@/redux/slice/CartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";




const checkoutSchema = z.object({
  // Customer Information
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),

  // Event Information
  eventDate: z.date({
    required_error: "Event date is required"
  }),
  eventType: z.string().min(1, "Event type is required"),

  // Delivery Information
  deliveryRequired: z.boolean(),
  deliveryDate: z.date().optional(),
  deliveryTime: z.string().optional(),
  deliveryAddress: z.string().optional(),
  deliveryConditions: z.string().optional(),

  // Additional Information
  specialRequests: z.string().optional(),
}).refine((data) => {
  if (data.deliveryRequired) {
    return data.deliveryDate && data.deliveryTime && data.deliveryAddress;
  }
  return true;
}, {
  message: "Delivery date, time, and address are required when delivery is selected",
  path: ["deliveryDate"]
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const Checkout = () => {
  const { state, clearCart } = useCart();
  const navigate = useNavigate();





  const dispatch = useAppDispatch()
  const { cartData, orderSummaryData } = useAppSelector((state) => state.cart)
  console.log("orderSummaryData",orderSummaryData)
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchCartItems())
    dispatch(fetchOrderSummary())
  }, [dispatch])

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      deliveryRequired: false,
      specialRequests: "",
      deliveryConditions: "",
    },
  });

  const watchDeliveryRequired = form.watch("deliveryRequired");

  const handleSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);

    try {
      // Here you would send the order data to your backend
      console.log("Order data:", {
        items: state.items,
        customerInfo: data,
        total: state.total,
        orderDate: new Date().toISOString(),
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Clear cart and redirect to success page
      clearCart();
      navigate("/order-success");

    } catch (error) {
      console.error("Order submission failed:", error);
      alert("There was an error processing your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 pt-20">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center">
            <ShoppingBag className="h-24 w-24 mx-auto text-slate-300 mb-6" />
            <h1 className="text-3xl font-bold text-slate-800 mb-4">No Items to Checkout</h1>
            <p className="text-slate-600 mb-8">
              Your cart is empty. Please add items to your cart before proceeding to checkout.
            </p>
            <Link to="/hire">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                Browse Products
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
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Checkout</h1>
            <p className="text-slate-600">Complete your order details</p>
          </div>
          <Link to="/cart">
            <Button variant="outline" className="border-gray-300 hover:bg-gray-50">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Cart
            </Button>
          </Link>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Customer Information */}
              <Card className="bg-white shadow-sm border border-slate-200">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Customer Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-900 font-medium">First Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your first name" className="bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-900 font-medium">Last Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your last name" className="bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-900 font-medium">Email Address *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="Enter your email" className="bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-900 font-medium">Phone Number *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your phone number" className="bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Event Information */}
              <Card className="bg-white shadow-sm border border-slate-200">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                    <CalendarIconLucide className="h-5 w-5 text-primary" />
                    Event Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="eventDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col space-y-2">
                          <FormLabel className="text-slate-900 font-medium">Event Date *</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full pl-3 text-left font-normal bg-white hover:bg-slate-50",
                                    !field.value && "text-muted-foreground"
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick event date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date()}
                                initialFocus
                                className={cn("p-3 pointer-events-auto")}
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="eventType"
                      render={({ field }) => (
                        <FormItem className="flex flex-col space-y-2">
                          <FormLabel className="text-slate-900 font-medium">Event Type *</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Wedding, Birthday, Corporate" className="bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Options */}
              <Card className="bg-white shadow-sm border border-slate-200">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Delivery Options
                  </CardTitle>
                  <p className="text-sm text-orange-600 font-medium">
                    * Delivery charges extra.
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="deliveryRequired"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 bg-slate-50 rounded-lg">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-slate-900 font-medium">
                            Delivery Required
                          </FormLabel>
                          <FormDescription className="text-slate-600">
                            Check this if you need delivery service for your rental items
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />

                  {watchDeliveryRequired && (
                    <div className="space-y-4 pl-6 border-l-2 border-primary/20">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="deliveryDate"
                          render={({ field }) => (
                            <FormItem className="flex flex-col space-y-2">
                              <FormLabel className="text-slate-900 font-medium">Delivery Date *</FormLabel>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <FormControl>
                                    <Button
                                      variant="outline"
                                      className={cn(
                                        "w-full pl-3 text-left font-normal bg-white hover:bg-slate-50",
                                        !field.value && "text-muted-foreground"
                                      )}
                                    >
                                      {field.value ? (
                                        format(field.value, "PPP")
                                      ) : (
                                        <span>Pick delivery date</span>
                                      )}
                                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                  </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                  <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) => date < new Date()}
                                    initialFocus
                                    className={cn("p-3 pointer-events-auto")}
                                  />
                                </PopoverContent>
                              </Popover>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="deliveryTime"
                          render={({ field }) => (
                            <FormItem className="flex flex-col space-y-2">
                              <FormLabel className="text-slate-900 font-medium">Delivery Time *</FormLabel>
                              <FormControl>
                                <Input type="time" className="bg-white" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="deliveryAddress"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-900 font-medium">Delivery Address *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Enter complete delivery address including city, state, and postal code"
                                className="resize-none bg-white"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="deliveryConditions"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-900 font-medium">Delivery Conditions (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Any special delivery instructions or conditions"
                                className="resize-none bg-white"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              Please specify any special requirements for delivery
                            </FormDescription>
                          </FormItem>
                        )}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Additional Information */}
              <Card className="bg-white shadow-sm border border-slate-200">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-slate-900">
                    Additional Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="specialRequests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-900 font-medium">Special Requests (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Any special requests or additional information about your event"
                            className="resize-none bg-white"
                            rows={4}
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Let us know if you have any specific requirements or questions
                        </FormDescription>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card className="bg-white shadow-sm border border-slate-200 sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-slate-900">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Order Items */}
                  <div className="space-y-3">
                    {cartData?.map((item) => (
                      <div key={item.id} className="flex gap-3 p-3 bg-slate-50 rounded-lg">
                        <img
                          src={`http://localhost:1337${item?.image?.url}`}
                          alt={item.title}
                          className="w-16 h-16 object-cover rounded-md"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-slate-900 text-sm">{item.title}</h4>
                          <Badge variant="outline" className="text-xs mb-1 text-primary">
                            {item.category}
                          </Badge>
                          <p className="text-xs text-slate-600">
                            Qty: {item.quantity} × {item.rentalDays} days
                          </p>
                          <p className="text-sm font-semibold text-primary">
                            ${(item.price * item.quantity * item.rentalDays).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Totals */}
                  <div className="space-y-2 pt-4 border-t border-slate-200">
                    {orderSummaryData && (
                      <>
                        <div className="flex justify-between text-slate-600">
                          <span>Subtotal ({cartData?.length} items)</span>
                          <span>${orderSummaryData?.Subtotal?.toFixed(2)}</span>
                        </div>

                        <div className="flex justify-between text-slate-600">
                          <span>Delivery</span>
                          <span>{watchDeliveryRequired ? "To be calculated" : "Not required"}</span>
                        </div>

                        <div className="flex justify-between text-lg font-bold text-slate-900 pt-2 border-t">
                          <span>Total</span>
                          <span>${orderSummaryData?.Total?.toFixed(2)}+</span>
                        </div>

                        {watchDeliveryRequired && (
                          <p className="text-xs text-slate-500">
                            + Delivery charges will be calculated based on location
                          </p>
                        )}
                      </>
                    )}
                  </div>



                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg"
                  >
                    {isSubmitting ? (
                      "Processing Order..."
                    ) : (
                      <>
                        <CreditCard className="h-5 w-5 mr-2" />
                        Complete Order
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-slate-500 text-center">
                    By completing your order, you agree to our terms and conditions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Checkout;