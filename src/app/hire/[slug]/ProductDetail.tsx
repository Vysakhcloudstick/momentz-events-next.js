"use client";
import { strapiUrl } from "@/lib/utils";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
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
  Check,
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
import { GOOGLE_RATING_VALUE, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEWS_URL } from "@/lib/googleReviews";
import FaqAccordion from "@/components/service-pages/FaqAccordion";
import { PRODUCT_EXTRA } from "@/lib/productContent";
import { buildProductFaqs, buildProductSummary, displayName } from "@/lib/productFaq";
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
  related?: { slug: string; title: string; price?: number | string; image?: { url: string } | null }[];
  popularFor?: { label: string; href: string }[];
  category?: { slug: string; label: string } | null;
}

const capitaliseFirst = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const ProductDetail = ({ initialData, related = [], popularFor = [], category = null }: ProductDetailProps) => {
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


  const capitalise = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  const rentalRows: { label: string; value: string }[] = [
    ...(product?.rentalDetail ? [{ label: "Rental period", value: capitalise(String(product.rentalDetail)) }] : []),
    ...(Number(product?.price) > 0 ? [{ label: "Hire price", value: `$${Number(product.price)} per day` }] : []),
    ...(product?.dimensions ? [{ label: "Dimensions", value: String(product.dimensions) }] : []),
    ...(product?.whatsIncluded ? [{ label: "What's included", value: String(product.whatsIncluded) }] : []),
    ...(product?.setupTime ? [{ label: "Setup time", value: String(product.setupTime) }] : []),
    {
      label: "Delivery and setup",
      value: product?.deliveryFee
        ? String(product.deliveryFee)
        : "Available across Brisbane, the Gold Coast, the Sunshine Coast and Toowoomba. We confirm the delivery fee for your venue and date in your quote.",
    },
    { label: "Booking ahead", value: "For weekend dates, enquire 6 to 8 weeks before your event where possible." },
  ];

  const featureList: string[] = String(product?.descriptionFeatures || "")
    .split(/\r?\n/)
    .map((f) => f.trim())
    .filter(Boolean);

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
            {category && (
              <>
                <ChevronRight className={`h-4 w-4 ${LIGHT_ACCENT_TEXT}`} />
                <Link
                  href={`/hire/${category.slug}`}
                  className={`${LIGHT_ACCENT_TEXT} hover:${PRIMARY_TEXT} transition-colors duration-200 font-sans hover:underline underline-offset-4`}
                >
                  {category.label}
                </Link>
              </>
            )}
            <ChevronRight className={`h-4 w-4 ${LIGHT_ACCENT_TEXT}`} />
            <span className={`${DARK_TEXT} font-sans max-w-xs truncate`}>
              {product?.title}
            </span>
          </nav>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 xl:px-8 py-1">

        <div className="space-y-3 w-full mb-8">
          <h1 className={`text-2xl sm:text-3xl font-sans ${DARK_TEXT}`}>
            {product?.title ? `${displayName(product.title)} Hire in Brisbane` : product?.title}
          </h1>
          <p className={`${LIGHT_ACCENT_TEXT} font-sans max-w-3xl`}>{buildProductSummary(product)}</p>
          <div className="flex items-center gap-2">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:underline"
            >
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className={`font-sans ${DARK_TEXT}`}>{GOOGLE_RATING_VALUE.toFixed(1)} ★ from {GOOGLE_REVIEW_COUNT} Google reviews</span>
            </a>
            <Badge className="bg-green-100 text-green-800 border-green-200">
              {product?.availability}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 bg-white rounded-2xl overflow-hidden shadow-2xl shadow-gray-200">


          <div className={`lg:col-span-3 p-10 space-y-6`}>
            <div className="flex flex-col space-y-6">

              <div className={`aspect-square w-full rounded-xl overflow-hidden relative border ${BORDER_COLOR}`}>
                <Image
                  src={selectedImageIndex
                    ? (selectedImageIndex.startsWith("http") ? selectedImageIndex : strapiUrl(selectedImageIndex))
                    : (product?.image?.url?.startsWith("http") ? product.image.url : strapiUrl(product?.image?.url))}
                  alt={`${product?.title || "Event hire item"} - ${product?.category || "Event"} Hire Brisbane`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-contain transition-transform duration-500 ease-in-out"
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
                  className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors flex-shrink-0 ${!selectedImageIndex ? PRIMARY_BORDER : BORDER_COLOR
                    }`}
                >
                  <Image
                    src={product?.image?.url?.startsWith("http")
                      ? product.image.url
                      : strapiUrl(product?.image?.url)}
                    alt={`${product?.title || "Event hire item"} ${product?.category || "Event"} Hire Brisbane - view 1`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>

                {product?.imageThumbnail?.url?.map((thumb, index) => (
                  <button
                    key={thumb.id || index}
                    onClick={() => setSelectedImageIndex(thumb?.url)}
                    className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors flex-shrink-0 ${selectedImageIndex === thumb?.url ? PRIMARY_BORDER : BORDER_COLOR
                      }`}
                  >
                    <Image
                      src={thumb?.url?.startsWith("http")
                        ? thumb.url
                        : strapiUrl(thumb?.url)}
                      alt={`${product?.title || "Event hire item"} ${product?.category || "Event"} Hire Brisbane - view ${index + 2}`}
                      fill
                      sizes="64px"
                      className="object-cover"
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
                {PRODUCT_EXTRA[product?.slug || slug]?.styling && (
                  <p className={`${LIGHT_ACCENT_TEXT} leading-relaxed mb-6`}>
                    {PRODUCT_EXTRA[product?.slug || slug].styling}
                  </p>
                )}
                {featureList.length > 0 && (
                  <section aria-labelledby="key-features-heading" className="pt-2">
                    <h3 id="key-features-heading" className={`font-sans ${DARK_TEXT} text-xl mb-4`}>
                      Key features
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                      {featureList.map((feature) => (
                        <li
                          key={feature}
                          className={`group flex items-center gap-3 rounded-xl border ${BORDER_COLOR} bg-white px-4 py-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BB9D77]/60 hover:shadow-md`}
                        >
                          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#BB9D77]/15 text-[#BB9D77] transition-colors group-hover:bg-[#BB9D77] group-hover:text-white">
                            <Check className="h-4 w-4" strokeWidth={2.5} />
                          </span>
                          <span className={`font-sans text-sm font-medium leading-snug ${DARK_TEXT}`}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </CardContent>
            </Card>

            <Card className={`${CARD_BG} shadow-sm border ${BORDER_COLOR}`}>
              <CardHeader className={`border-b ${BORDER_COLOR}`}>
                <CardTitle className={`text-2xl font-sans ${DARK_TEXT}`}>Specifications</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                  {[
                    ["Item", displayName(product?.title || "")],
                    ["Category", category?.label || product?.category],
                    ["Hire price", Number(product?.price) > 0 ? `$${Number(product.price)} per day` : ""],
                    ["Minimum rental", product?.rentalDetail ? capitaliseFirst(String(product.rentalDetail)) : ""],
                    ["Availability", product?.availability],
                  ]
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={String(k)} className={`flex justify-between gap-4 py-3 border-b ${BORDER_COLOR}`}>
                        <dt className={`${LIGHT_ACCENT_TEXT} font-sans`}>{k}</dt>
                        <dd className={`font-sans ${DARK_TEXT} text-right`}>{v}</dd>
                      </div>
                    ))}
                </dl>
              </CardContent>
            </Card>
          </div>

          <Card className={`${CARD_BG} shadow-sm border ${BORDER_COLOR}`}>
            <CardHeader className={`border-b ${BORDER_COLOR}`}>
              <CardTitle className={`text-2xl font-sans ${DARK_TEXT}`}>Rental Terms</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              {/* Only rows with real values are shown. Damage policy and security deposit are
                  hidden until the client confirms them; dimensions, what's included, setup time
                  and delivery fee show once those fields exist in Strapi. */}
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rentalRows.map((row) => (
                  <div key={row.label} className="flex items-start gap-3 p-4 bg-[#F5F2ED] rounded-lg">
                    <Calendar className={`h-5 w-5 mt-0.5 ${PRIMARY_TEXT} flex-shrink-0`} />
                    <div>
                      <dt className={`text-sm ${LIGHT_ACCENT_TEXT}`}>{row.label}</dt>
                      <dd className={`${DARK_TEXT} font-sans`}>{row.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </div>

        <div className={`mt-20 pt-12 border-t ${BORDER_COLOR}`}>
          {buildProductFaqs(product).length > 0 && (
            <section className="mb-4">
              <h2 className={`text-2xl sm:text-3xl font-sans ${DARK_TEXT} mb-8 text-center`}>
                Frequently asked questions
              </h2>
              <FaqAccordion faqs={buildProductFaqs(product)} />
            </section>
          )}
          {related.length > 0 && (
            <section className={`mt-20 pt-12 border-t ${BORDER_COLOR}`} aria-labelledby="pairs-well-heading">
              <div className="text-center mb-10">
                <h2 id="pairs-well-heading" className={`text-3xl font-sans ${DARK_TEXT} mb-4`}>Pairs well with</h2>
                <p className={`${LIGHT_ACCENT_TEXT} max-w-2xl mx-auto font-sans`}>
                  Hire pieces that suit this item to complete your setup.
                </p>
              </div>
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {related.map((rp) => (
                  <li key={rp.slug}>
                    <Link
                      href={`/hire/${rp.slug}`}
                      className={`group block rounded-xl overflow-hidden border ${BORDER_COLOR} ${CARD_BG} hover:shadow-lg transition-shadow`}
                    >
                      <div className="relative aspect-square overflow-hidden">
                        <Image
                          src={strapiUrl(rp.image?.url) || "/logo.png"}
                          alt={`${displayName(rp.title)} hire in Brisbane`}
                          fill
                          sizes="(max-width: 768px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className={`font-sans ${DARK_TEXT}`}>{displayName(rp.title)}</h3>
                        {Number(rp.price) > 0 && (
                          <p className={`text-sm ${PRIMARY_TEXT}`}>${Number(rp.price)} per day</p>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {popularFor.length > 0 && (
            <section className={`mt-12 pt-8 border-t ${BORDER_COLOR}`} aria-labelledby="popular-for-heading">
              <h2 id="popular-for-heading" className={`text-2xl font-sans ${DARK_TEXT} mb-4`}>Popular for</h2>
              <ul className="flex flex-wrap gap-3">
                {popularFor.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className={`inline-block px-4 py-2 rounded-full text-sm border ${BORDER_COLOR} ${DARK_TEXT} hover:bg-black/5`}
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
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
