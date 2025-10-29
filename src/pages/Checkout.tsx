import { useEffect, useState, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon, ArrowLeft, CreditCard, MapPin, Calendar as CalendarIconLucide, Clock, ShoppingBag, Plus, Minus, Trash } from "lucide-react";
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
import { fetchCartItems, removeAllCartItems } from "@/redux/slice/CartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addCheckoutData } from "@/redux/slice/checkoutSlice";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/components/ui/alert-dialog";
import { fetchBookNowData, removeAllBookedItems, removeBookedItem, updateBookedItemDays, updateBookedItemQuantity } from "@/redux/slice/bookNowSlice";


const checkoutSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),

  eventDate: z.date({
    required_error: "Event date is required"
  }),
  eventType: z.string().min(1, "Event type is required"),

  deliveryRequired: z.boolean(),
  deliveryDate: z.date().optional(),
  deliveryTime: z.string().optional(),
  deliveryAddress: z.string().optional(),
  deliveryConditions: z.string().optional(),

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

interface BookedItem {
  id?: number;
  quantity: number;
  rentalDays: number;
  price: number;
  category: string;
  title: string;
  image: { url?: string; id?: number } | null;
}

type CheckoutItem = BookedItem;

const Checkout = () => {
  const { clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const dispatch = useAppDispatch()
  const { cartData } = useAppSelector((state) => state.cart)
  const { bookedItemData } = useAppSelector((state) => state.book) as { bookedItemData: BookedItem[] };
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<CheckoutFormData | null>(null);
  const [orderReferenceId, setOrderReferenceId] = useState<string | null>(null);

  const [editableBookedItems, setEditableBookedItems] = useState<BookedItem[] | null>(null);

  const cameFromHire = location.state?.fromPage === 'hire.tsx'; 
  
  const backButtonText = cameFromHire ? "Back to Shopping" : "Back to Cart";
  const backButtonPath = cameFromHire ? "/hire" : "/cart";


  useEffect(() => {
    dispatch(fetchCartItems())
    dispatch(fetchBookNowData())
  }, [dispatch]); 

  useEffect(() => {
    if (bookedItemData) {
      setEditableBookedItems(bookedItemData);
    } else {
      setEditableBookedItems(null);
    }
  }, [bookedItemData]);

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      deliveryRequired: false,
      specialRequests: "",
      deliveryConditions: "",
    },
  });

  const watchDeliveryRequired = form.watch("deliveryRequired");

  const handleItemChange = (itemId: number, field: 'quantity' | 'rentalDays', value: string) => {
    setEditableBookedItems(prevItems => {
        if (!prevItems) return null;
        
        return prevItems.map(item =>
            item.id === itemId
                ? { ...item, [field]: Math.max(1, parseInt(value, 10) || 1) }
                : item
        ) as BookedItem[];
    });
  };

  const handleQuantityChange = async(itemId: number, newQuantity: number) => {
    const quantity = Math.max(1, newQuantity);
    
    setEditableBookedItems(prevItems => {
        if (!prevItems) return null;
        return prevItems.map(item =>
            item.id === itemId
                ? { ...item, quantity: quantity }
                : item
        ) as BookedItem[];
    });

    await dispatch(updateBookedItemQuantity({id:itemId,item:quantity}))
  };

  const handleRentalDaysChange = async (itemId: number, newDays: number) => {
      const rentalDays = Math.max(1, newDays);
      
      setEditableBookedItems(prevItems => {
          if (!prevItems) return null;
          return prevItems.map(item =>
              item.id === itemId
                  ? { ...item, rentalDays: rentalDays }
                  : item
          ) as BookedItem[];
      });

      await dispatch(updateBookedItemDays({ id: itemId, item: rentalDays })) 
  };

  const { calculatedSubtotal, totalItemCount, dataToUse } = useMemo(() => {
    
    let primarySource: CheckoutItem[] | null = [];
    let secondarySource: CheckoutItem[] | null = [];

    if (cameFromHire) {
      primarySource = editableBookedItems;
      secondarySource = cartData;
    } else {
      primarySource = cartData;
      secondarySource = editableBookedItems;
    }

    let data: CheckoutItem[] = [];

    if (Array.isArray(primarySource) && primarySource.length > 0) {
      data = primarySource;
    } 
    else if (Array.isArray(secondarySource) && secondarySource.length > 0) {
      data = secondarySource;
    }
    
    const safeData = data;
    
    const subtotal = safeData?.reduce((acc, item) => {
      const days = item.rentalDays || 1; 
      const itemTotal = item.price * item.quantity * days;
      return acc + itemTotal;
    }, 0) || 0;

    const itemCount = safeData?.reduce((acc, item) => acc + item.quantity, 0) || 0;

    return {
      calculatedSubtotal: subtotal,
      totalItemCount: itemCount,
      dataToUse: safeData,
    };
  }, [cartData, editableBookedItems, cameFromHire]);

  const calculatedTotal = calculatedSubtotal;


  const handleFormSubmitAndOpenDialog = (data: CheckoutFormData) => {
    setFormData(data);
    // Only open the dialog if there are items in the cart
    if (Array.isArray(cartData) && cartData.length > 0) {
        setIsDialogOpen(true);
    } else {
        // If cart is empty, proceed directly to submission logic
        executeSubmissionAndKeepCart(data);
    }
  }
  
  const coreExecuteSubmission = async (data: CheckoutFormData) => {
    setIsSubmitting(true);

    const generatedRef = `MZ${new Date().getFullYear()}${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`;

    const safeDataToSubmit = dataToUse;

    const orderSummaryPayload = safeDataToSubmit?.map(item => ({
      category: item.category,
      title: item.title,
      quantity: item.quantity,
      rentalDays: item.rentalDays,
      price: item.price,
      image: item.image?.id || item.image?.url || '',
      Delivery: data.deliveryRequired ? 'To be calculated' : 'N/A',
    }));

    const deliveryOptionsPayload = data.deliveryRequired ? {
      DeliveryOptions: {
        DeliveryDate: data.deliveryDate ? data.deliveryDate.toISOString().split('T')[0] : '',
        DeliveryTime: `${data.deliveryTime}:00.000`,
        DeliveryAddress: data.deliveryAddress || '',
        DeliveryCondition: data.deliveryConditions || '',
      }
    } : {};

    const orderPayload = {
      data: {
        customerInformation: {
          firstName: data.firstName,
          lastName: data.lastName,
          phoneNumber: String(data.phone),
          emailAddress: data.email,
        },
        eventInformation: {
          eventDate: data.eventDate.toISOString().split('T')[0],
          eventType: data.eventType,
        },
        ...deliveryOptionsPayload,

        AdditionalInformation: {
          SpecialRequests: data.specialRequests || '',
        },

        OrderSummary: orderSummaryPayload,

        Subtotal: calculatedSubtotal,
        Total: calculatedTotal,
        OrderReference: generatedRef,
      }
    };

    try {
      await dispatch(addCheckoutData(orderPayload)).unwrap();
      await dispatch(removeAllBookedItems())
      return generatedRef;
    } catch (error) {
      console.error("Order submission failed:", error);
      alert("There was an error processing your order. Please try again. Check Strapi logs for validation details.");
      return null;
    } finally {
        setIsSubmitting(false);
        setFormData(null);
    }
  };

  const executeSubmissionAndClearCart = async () => {
    if (!formData) return;
    setIsDialogOpen(false); // Close dialog before starting process

    const generatedRef = await coreExecuteSubmission(formData);

    if (generatedRef) {
      try {
        await dispatch(removeAllCartItems());
        clearCart();
        setOrderReferenceId(generatedRef);
        navigate(`/order-success`, { state: { refid: generatedRef } });
      } catch (error) {
        setOrderReferenceId(generatedRef);
        navigate(`/order-success`, { state: { refid: generatedRef } });
      }
    }
  };

  const executeSubmissionAndKeepCart = async (data: CheckoutFormData | null = formData) => {
    if (!data) return;
    setIsDialogOpen(false); // Close dialog if open

    const generatedRef = await coreExecuteSubmission(data);

    if (generatedRef) {
      setOrderReferenceId(generatedRef);
      await dispatch(removeAllBookedItems())
      navigate(`/order-success`, { state: { refid: generatedRef } });
    }
  };


  const handleRemoveItem=async(id)=>{
    await dispatch(removeBookedItem({id}))
  }
  
  if (Array.isArray(cartData) && cartData.length == 0 && Array.isArray(bookedItemData) && bookedItemData.length == 0){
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Checkout</h1>
            <p className="text-slate-600">Complete your order details</p>
          </div>
          <Link to={backButtonPath}>
            <Button variant="outline" className="border-gray-300 hover:bg-gray-50">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {backButtonText}
            </Button>
          </Link>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmitAndOpenDialog)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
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
                            <Input placeholder="Enter your first name" className="bg-white text-slate-900" {...field} />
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
                            <Input placeholder="Enter your last name" className="bg-white text-slate-900" {...field} />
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
                            <Input type="email" placeholder="Enter your email" className="bg-white text-slate-900" {...field} />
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
                            <Input placeholder="Enter your phone number" className="bg-white text-slate-900" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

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
                                    "w-full pl-3 text-left font-normal bg-white text-slate-900 hover:bg-slate-50",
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
                            <PopoverContent className="w-auto bg-white p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date()}
                                initialFocus
                                className={cn("p-3 pointer-events-auto text-slate-900")}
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
                            <Input placeholder="e.g., Wedding, Birthday, Corporate" className="bg-white text-slate-900" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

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
                                        "w-full pl-3 text-left font-normal bg-white text-slate-900 hover:bg-slate-50",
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
                                <PopoverContent className="w-auto bg-white p-0" align="start">
                                  <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) => date < new Date()}
                                    initialFocus
                                    className={cn("p-3 pointer-events-auto text-slate-900")}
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
                                <Input type="time" className="bg-white text-slate-900" {...field} />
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
                                className="resize-none bg-white text-slate-900"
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
                                className="resize-none bg-white text-slate-900"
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
                            className="resize-none bg-white text-slate-900"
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

            <div className="space-y-6 h-full ">
              <Card className="bg-white shadow-sm border border-slate-200 sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-slate-900">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 max-h-[500px] overflow-y-auto">
                    {dataToUse?.map((item) => (
                      <div key={item.id} className="flex gap-3 p-3 bg-slate-50 rounded-lg">
                        <img
                          src={`http://localhost:1337${item?.image?.url}`}
                          alt={item.title}
                          className="w-16 h-16 object-cover rounded-md"
                        />
                        <div className="flex-1">
                          <div className='flex justify-between gap-2'>
                            <h4 className="font-medium text-slate-900 text-sm">{item.title}</h4>
                            {dataToUse === editableBookedItems && (
                                <Button
                                  type="button" 
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 p-0 cursor-pointer hover:bg-red-100 "
                                  onClick={() => handleRemoveItem(item?.id)}
                                >
                                  <Trash className="h-3 w-3 text-red-700 hover:text-red-700 " />
                                </Button>
                            )}
                          </div>
                          <Badge variant="outline" className="text-xs mb-1 text-primary border-primary">
                            {item.category}
                          </Badge>

                          {dataToUse === editableBookedItems ? (
                            <div className="flex flex-col gap-2 text-xs text-slate-600 mt-1">
                              
                              <div className="flex items-center gap-2">
                                <span className="font-medium w-8 text-slate-900">Qty:</span>
                                <Button
                                  type="button" 
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 p-0 border border-slate-300 hover:bg-slate-100"
                                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                >
                                  <Minus className="h-3 w-3 text-black" />
                                </Button>
                                <Input
                                  type="number"
                                  min="1"
                                  value={item.quantity}
                                  onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                                  className="w-12 h-6 p-0 text-center text-xs"
                                />
                                <Button
                                  type="button" 
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 p-0 border border-slate-300 hover:bg-slate-100"
                                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                >
                                  <Plus className="h-3 w-3 text-black" />
                                </Button>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                <span className="font-medium w-8 text-slate-900">Days:</span>
                                <Button
                                  type="button" 
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 p-0 border border-slate-300 hover:bg-slate-100"
                                  onClick={() => handleRentalDaysChange(item.id, item.rentalDays - 1)}
                                  disabled={item.rentalDays <= 1}
                                >
                                  <Minus className="h-3 w-3 text-black" />
                                </Button>
                                <Input
                                  type="number"
                                  min="1"
                                  value={item.rentalDays}
                                  onChange={(e) => handleItemChange(item.id, 'rentalDays', e.target.value)}
                                  className="w-12 h-6 p-0 text-center text-xs"
                                />
                                <Button
                                  type="button" 
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 p-0 border border-slate-300 hover:bg-slate-100"
                                  onClick={() => handleRentalDaysChange(item.id, item.rentalDays + 1)}
                                >
                                  <Plus className="h-3 w-3 text-black" />
                                </Button>
                              </div>
                              
                            </div>
                          ) : (
                            <p className="text-xs text-slate-600">
                              Qty: {item.quantity} × {item.rentalDays} days
                            </p>
                          )}

                          <p className="text-sm font-semibold text-primary mt-1">
                            ${(item.price * item.quantity * item.rentalDays).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 pt-4 border-t border-slate-200">
                    {
                      (dataToUse && dataToUse.length > 0) ? (
                        <>
                          <div className="flex justify-between text-slate-600">
                            <span>
                              Subtotal ({totalItemCount} items)
                            </span>
                            <span>
                              ${calculatedSubtotal.toFixed(2)}
                            </span>
                          </div>

                          <div className="flex justify-between text-slate-600">
                            <span>Delivery</span>
                            <span>{watchDeliveryRequired ? "To be calculated" : "Not required"}</span>
                          </div>

                          <div className="flex justify-between text-lg font-bold text-slate-900 pt-2 border-t">
                            <span>Total</span>
                            <span>${calculatedTotal.toFixed(2)}+</span>
                          </div>

                          {watchDeliveryRequired && (
                            <p className="text-xs text-slate-500">
                              + Delivery charges will be calculated based on location
                            </p>
                          )}
                        </>
                      ) : null
                    }
                  </div>


                  {!orderReferenceId ? (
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
                  ) : null}

                  <p className="text-xs text-slate-500 text-center">
                    By completing your order, you agree to our terms and conditions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </form>
        </Form>
      </div>

      {Array.isArray(cartData) && cartData.length > 0 && (
        <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="text-slate-500">Order Submitted!</AlertDialogTitle>
              <AlertDialogDescription className="text-slate-300">
                Your order has been successfully placed. Would you like to clear your cart now?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel
                onClick={() => executeSubmissionAndKeepCart(formData)}
                disabled={isSubmitting}
                className="border-slate-300 hover:bg-slate-50"
              >
                No, Keep Items
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={executeSubmissionAndClearCart}
                disabled={isSubmitting}
                className="bg-primary hover:bg-primary/90"
              >
                Yes, Clear Cart
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}

    </div>
  );
};

export default Checkout