"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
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
import { addCheckoutData, generateCheckoutMail, fetchCheckoutSeo } from "@/redux/slice/checkoutSlice";
import { fetchBookNowData, removeAllBookedItems, removeBookedItem, updateBookedItemDays, updateBookedItemQuantity } from "@/redux/slice/bookNowSlice";
import { toast } from "sonner";
import { fetchContactPage } from '@/redux/slice/contactSlice';

const primaryColor = '#BB9D77'; 
const darkTextColor = '#3A332C'; 
const lightAccentColor = '#8C8681'; 
const canvasColor = '#F5F2ED'; 
const cardBgColor = '#FFFFFF'; 
const borderColor = '#E5E0DA'; 

const checkoutSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().optional(),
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

const CheckoutClient = () => {
  const { clearCart } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();

  const dispatch = useAppDispatch()
  const { cartData } = useAppSelector((state) => state.cart)
  const { bookedItemData } = useAppSelector((state) => state.book) as { bookedItemData: BookedItem[] };
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderReferenceId, setOrderReferenceId] = useState<string | null>(null);

  const [editableBookedItems, setEditableBookedItems] = useState<BookedItem[] | null>(null);
  const { contactPageData } = useAppSelector((state) => state.contactForm) 
  
  const cameFromHire = searchParams?.get('fromPage') === 'hire'; 
  const backButtonText = cameFromHire ? "Back to Shopping" : "Back to Cart";
  const backButtonPath = cameFromHire ? "/hire" : "/cart";

  useEffect(() => {
    dispatch(fetchCartItems({ cartId: localStorage.getItem("cartId") || "" }))
    dispatch(fetchBookNowData())
    dispatch(fetchContactPage())
    dispatch(fetchCheckoutSeo())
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

  const handleQuantityChange = (itemId: number, newQuantity: number) => {
    const quantity = Math.max(1, newQuantity);
    setEditableBookedItems(prevItems => {
        if (!prevItems) return null;
        return prevItems.map(item =>
            item.id === itemId ? { ...item, quantity: quantity } : item
        ) as BookedItem[];
    });
    dispatch(updateBookedItemQuantity({id:itemId,item:quantity}))
  };

  const handleRentalDaysChange = (itemId: number, newDays: number) => {
      const rentalDays = Math.max(1, newDays);
      setEditableBookedItems(prevItems => {
          if (!prevItems) return null;
          return prevItems.map(item =>
              item.id === itemId ? { ...item, rentalDays: rentalDays } : item
          ) as BookedItem[];
      });
      dispatch(updateBookedItemDays({ id: itemId, item: rentalDays })) 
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
    } else if (Array.isArray(secondarySource) && secondarySource.length > 0) {
      data = secondarySource;
    }
    
    const safeData = data;
    const subtotal = safeData?.reduce((acc, item) => {
      const days = item.rentalDays || 1; 
      return acc + (item.price * item.quantity * days);
    }, 0) || 0;

    const itemCount = safeData?.reduce((acc, item) => acc + item.quantity, 0) || 0;

    return {
      calculatedSubtotal: subtotal,
      totalItemCount: itemCount,
      dataToUse: safeData,
    };
  }, [cartData, editableBookedItems, cameFromHire]);

  const calculatedTotal = calculatedSubtotal;

  const coreExecuteSubmission = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    const generatedRef = `MZ${new Date().getFullYear()}${String(Math.floor(Math.random() * 10000)).padStart(4, "0")}`;
    const safeDataToSubmit = dataToUse;

    const orderSummaryPayload = safeDataToSubmit?.map((item) => ({
      category: item.category,
      title: item.title,
      quantity: item.quantity,
      rentalDays: item.rentalDays,
      price: item.price,
      image: item.image?.id || item.image?.url || "",
      Delivery: data.deliveryRequired ? "To be calculated" : "N/A",
    }));

    const deliveryOptionsPayload = data.deliveryRequired
      ? {
          DeliveryOptions: {
            DeliveryDate: data.deliveryDate ? data.deliveryDate.toISOString().split("T")[0] : "",
            DeliveryTime: `${data.deliveryTime}:00.000`,
            DeliveryAddress: data.deliveryAddress || "",
            DeliveryCondition: data.deliveryConditions || "",
          },
        }
      : {};

    const checkoutPayload = {
      data: {
        customerInformation: {
          firstName: data.firstName,
          lastName: data.lastName,
          phoneNumber: String(data.phone),
          emailAddress: data.email,
        },
        eventInformation: {
          eventDate: data.eventDate.toISOString().split("T")[0],
          eventType: data.eventType,
        },
        ...deliveryOptionsPayload,
        AdditionalInformation: {
          SpecialRequests: data.specialRequests || "",
        },
        OrderSummary: orderSummaryPayload,
        Subtotal: calculatedSubtotal,
        Total: calculatedTotal,
        OrderReference: generatedRef,
      },
    };

    const emailPayload = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: String(data.phone || ""),
      eventDate: data.eventDate ? data.eventDate.toISOString().split("T")[0] : "",
      eventType: data.eventType || "",
      deliveryRequired: data.deliveryRequired,
      deliveryDate: data.deliveryRequired && data.deliveryDate ? data.deliveryDate.toISOString().split("T")[0] : "",
      deliveryTime: data.deliveryRequired && data.deliveryTime ? data.deliveryTime : "",
      deliveryAddress: data.deliveryRequired ? data.deliveryAddress || "" : "",
      deliveryConditions: data.deliveryRequired ? data.deliveryConditions || "" : "",
      specialRequests: data.specialRequests || "",
      items: safeDataToSubmit?.map(item => ({
        name: item.title || item.category || "Item",
        quantity: item.quantity,
        price: String(item.price),
        image: `https://strapi.momentzevents.com.au${item.image?.url}`,
        rentalDays:item.rentalDays,
      })) || [],
      subtotal: String(calculatedSubtotal),
      deliveryCost: "0",
      total: String(calculatedTotal),
      companyPhone: String(contactPageData?.CardsSection?.find((c: any) => c.title === "Call Us")?.subtitle || "N/A"),
      companyEmail: contactPageData?.CardsSection?.find((c: any) => c.title === "Email Us")?.subtitle || "N/A",
      companyAddress: contactPageData?.CardsSection?.find((c: any) => c.title === "Visit Us")?.subtitle || "N/A",
    };

    try {
      await dispatch(addCheckoutData(checkoutPayload)).unwrap();
      await dispatch(generateCheckoutMail(emailPayload)).unwrap();
      await dispatch(removeAllBookedItems());
      if (!cameFromHire && Array.isArray(cartData) && cartData.length > 0) {
        await dispatch(removeAllCartItems());
        clearCart();
      }
      return generatedRef;
    } catch (error: any) {
      console.error("Order submission failed:", error);
      toast.error(error);
      return null;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = async (data: CheckoutFormData) => {
    const generatedRef = await coreExecuteSubmission(data);
    if (generatedRef) {
      setOrderReferenceId(generatedRef);
      router.push(`/order-success?refid=${generatedRef}`);
    }
  };

  const handleRemoveItem = async(id: number) => {
    await dispatch(removeBookedItem({id}))
  }
  
  if (Array.isArray(cartData) && cartData.length === 0 && Array.isArray(bookedItemData) && bookedItemData.length === 0){
    return (
      <div className="min-h-screen pt-20" style={{ backgroundColor: canvasColor }}>
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center">
            <ShoppingBag className="h-24 w-24 mx-auto mb-6" style={{ color: lightAccentColor }} />
            <h1 className="text-3xl font-bold mb-4 font-sans" style={{ color: darkTextColor }}>No Items to Checkout</h1>
            <p className="mb-8 font-sans" style={{ color: lightAccentColor }}>
              Your cart is empty. Please add items to your cart before proceeding to checkout.
            </p>
            <Button 
              onClick={()=> router.push('/hire')} 
              size="lg" 
              className="text-white hover:opacity-90"
              style={{ backgroundColor: primaryColor }}
            >
              Browse Products
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: canvasColor }}>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex sm:flex-row flex-col items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold font-sans leading-none" style={{ color: darkTextColor }}>Checkout</h1>
            <p className='font-sans text-sm sm:text-md mt-1.5' style={{ color: lightAccentColor }}>Complete your order details</p>
          </div>
          <Button 
            onClick={() => router.push(backButtonPath)} 
            variant="outline" 
            className="hover:bg-opacity-5 shrink-0"
            style={{ 
              borderColor: borderColor, 
              color: darkTextColor, 
              backgroundColor: cardBgColor 
            }}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {backButtonText}
          </Button>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card 
                className="shadow-md" 
                style={{ 
                  backgroundColor: cardBgColor, 
                  border: `1px solid ${borderColor}` 
                }}
              >
                <CardHeader>
                  <CardTitle className="text-xl font-sans flex items-center gap-2" style={{ color: darkTextColor }}>
                    <MapPin className="h-5 w-5" style={{ color: primaryColor }} />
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
                          <FormLabel className="font-sans" style={{ color: darkTextColor }}>First Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your first name" className="bg-white" style={{ color: darkTextColor, borderColor: borderColor }} {...field} />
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
                          <FormLabel className="font-sans" style={{ color: darkTextColor }}>Last Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your last name" className="bg-white" style={{ color: darkTextColor, borderColor: borderColor }} {...field} />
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
                          <FormLabel className="font-sans" style={{ color: darkTextColor }}>Email Address *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="Enter your email" className="bg-white" style={{ color: darkTextColor, borderColor: borderColor }} {...field} />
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
                          <FormLabel className="font-sans" style={{ color: darkTextColor }}>Phone Number *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your phone number" className="bg-white" style={{ color: darkTextColor, borderColor: borderColor }} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="shadow-md" 
                style={{ 
                  backgroundColor: cardBgColor, 
                  border: `1px solid ${borderColor}` 
                }}
              >
                <CardHeader>
                  <CardTitle className="text-xl font-sans flex items-center gap-2" style={{ color: darkTextColor }}>
                    <CalendarIconLucide className="h-5 w-5" style={{ color: primaryColor }} />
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
                          <FormLabel className="font-sans" style={{ color: darkTextColor }}>Event Date *</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full pl-3 text-left font-normal hover:bg-opacity-5",
                                    !field.value && "text-muted-foreground"
                                  )}
                                  style={{ 
                                    backgroundColor: cardBgColor, 
                                    color: field.value ? darkTextColor : lightAccentColor,
                                    borderColor: borderColor
                                  }}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick event date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4" style={{ color: lightAccentColor }} />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start" style={{ backgroundColor: cardBgColor }}>
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date()}
                                initialFocus
                                classNames={{
                                  day_today: "bg-[#F5F2ED] text-[#3A332C]",
                                  day_selected: "bg-[#BB9D77] text-white hover:bg-[#BB9D77] hover:text-white focus:bg-[#BB9D77] focus:text-white",
                                  day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-[#F5F2ED] text-[#3A332C] rounded-md",
                                  head_cell: "text-[#8C8681] rounded-md w-9 font-normal text-[0.8rem]",
                                  caption_label: "text-sm font-medium text-[#3A332C]",
                                  nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 border border-[#E5E0DA] flex items-center justify-center text-[#3A332C] rounded-md",
                                  nav_button_previous: "absolute left-1",
                                  nav_button_next: "absolute right-1",
                                }}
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
                          <FormLabel className="font-sans" style={{ color: darkTextColor }}>Event Type *</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Wedding, Birthday, Corporate" className="bg-white" style={{ color: darkTextColor, borderColor: borderColor }} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="shadow-md" 
                style={{ 
                  backgroundColor: cardBgColor, 
                  border: `1px solid ${borderColor}` 
                }}
              >
                <CardHeader>
                  <CardTitle className="text-xl font-sans flex items-center gap-2" style={{ color: darkTextColor }}>
                    <Clock className="h-5 w-5" style={{ color: primaryColor }} />
                    Delivery Options
                  </CardTitle>
                  <p className="text-sm font-sans" style={{ color: lightAccentColor }}>
                    * Delivery charges extra.
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="deliveryRequired"
                    render={({ field }) => (
                      <FormItem 
                        className="flex flex-row items-start space-x-3 space-y-0 p-4 rounded-lg"
                        style={{ backgroundColor: canvasColor }}
                      >
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            style={{ 
                              borderColor: primaryColor, 
                            }}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="font-sans" style={{ color: darkTextColor }}>
                            Delivery Required
                          </FormLabel>
                          <FormDescription className="font-sans" style={{ color: lightAccentColor }}>
                            Check this if you need delivery service for your rental items
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />

                  {watchDeliveryRequired && (
                    <div 
                      className="space-y-4 pl-6 border-l-2"
                      style={{ borderLeftColor: primaryColor }}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="deliveryDate"
                          render={({ field }) => (
                            <FormItem className="flex flex-col space-y-2">
                              <FormLabel className="font-sans" style={{ color: darkTextColor }}>Delivery Date *</FormLabel>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <FormControl>
                                    <Button
                                      variant="outline"
                                      className={cn(
                                        "w-full pl-3 text-left font-normal hover:bg-opacity-5",
                                        !field.value && "text-muted-foreground"
                                      )}
                                      style={{ 
                                        backgroundColor: cardBgColor, 
                                        color: field.value ? darkTextColor : lightAccentColor,
                                        borderColor: borderColor
                                      }}
                                    >
                                      {field.value ? (
                                        format(field.value, "PPP")
                                      ) : (
                                        <span className="font-sans">Pick delivery date</span>
                                      )}
                                      <CalendarIcon className="ml-auto h-4 w-4" style={{ color: lightAccentColor }} />
                                    </Button>
                                  </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start" style={{ backgroundColor: cardBgColor }}>
                                  <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) => date < new Date()}
                                    initialFocus
                                    classNames={{
                                      day_today: "bg-[#F5F2ED] text-[#3A332C]",
                                      day_selected: "bg-[#BB9D77] text-white hover:bg-[#BB9D77] hover:text-white focus:bg-[#BB9D77] focus:text-white",
                                      day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-[#F5F2ED] text-[#3A332C] rounded-md",
                                      head_cell: "text-[#8C8681] rounded-md w-9 font-normal text-[0.8rem]",
                                      caption_label: "text-sm font-medium text-[#3A332C]",
                                      nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 border border-[#E5E0DA] flex items-center justify-center text-[#3A332C] rounded-md",
                                      nav_button_previous: "absolute left-1",
                                      nav_button_next: "absolute right-1",
                                    }}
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
                              <FormLabel className="font-sans" style={{ color: darkTextColor }}>Delivery Time *</FormLabel>
                              <FormControl>
                                <Input type="time" className="bg-white" style={{ color: darkTextColor, borderColor: borderColor }} {...field} />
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
                            <FormLabel className="font-sans" style={{ color: darkTextColor }}>Delivery Address *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Enter complete delivery address"
                                className="resize-none bg-white"
                                style={{ color: darkTextColor, borderColor: borderColor }}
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
                            <FormLabel className="font-sans" style={{ color: darkTextColor }}>Delivery Conditions (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Any special instructions"
                                className="resize-none bg-white"
                                style={{ color: darkTextColor, borderColor: borderColor }}
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card 
                className="shadow-md" 
                style={{ 
                  backgroundColor: cardBgColor, 
                  border: `1px solid ${borderColor}` 
                }}
              >
                <CardHeader>
                  <CardTitle className="text-xl font-sans" style={{ color: darkTextColor }}>
                    Additional Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="specialRequests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans" style={{ color: darkTextColor }}>Special Requests (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Any special requests"
                            className="resize-none bg-white"
                            rows={4}
                            style={{ color: darkTextColor, borderColor: borderColor }}
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6 h-full ">
              <Card 
                className="shadow-md sticky top-24" 
                style={{ 
                  backgroundColor: cardBgColor, 
                  border: `1px solid ${borderColor}` 
                }}
              >
                <CardHeader>
                  <CardTitle className="text-xl font-sans flex items-center gap-2" style={{ color: darkTextColor }}>
                    <ShoppingBag className="h-5 w-5" style={{ color: primaryColor }} />
                    Order Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 max-h-[500px] overflow-y-auto">
                    {dataToUse?.map((item) => (
                      <div key={item.id} className="flex gap-3 p-3 rounded-lg" style={{ backgroundColor: canvasColor }}>
                        <img
                          src={`https://strapi.momentzevents.com.au${item?.image?.url}`}
                          alt={item.title}
                          className="w-16 h-16 object-cover rounded-md"
                        />
                        <div className="flex-1">
                          <div className='flex justify-between gap-2'>
                            <h4 className="font-sans text-sm" style={{ color: darkTextColor }}>{item.title}</h4>
                            <Button
                              type="button" 
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 p-0 cursor-pointer hover:bg-red-100"
                              onClick={() => handleRemoveItem(item?.id!)}
                            >
                              <Trash className="h-3 w-3 text-red-700" />
                            </Button>
                          </div>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-xs" style={{ color: lightAccentColor }}>
                              ${item.price} × {item.quantity} × {item.rentalDays}d
                            </span>
                            <span className="text-sm font-semibold" style={{ color: primaryColor }}>
                              ${(item.price * item.quantity * item.rentalDays).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 space-y-2 border-t" style={{ borderColor: borderColor }}>
                    <div className="flex justify-between text-sm" style={{ color: lightAccentColor }}>
                      <span>Subtotal</span>
                      <span>${calculatedSubtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold" style={{ color: darkTextColor }}>
                      <span>Total</span>
                      <span>${calculatedTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full text-white h-12 text-lg hover:opacity-90 font-sans mt-4"
                    style={{ backgroundColor: primaryColor }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Processing..." : (
                      <>
                        <CreditCard className="h-5 w-5 mr-2" />
                        Complete Order
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default CheckoutClient;
