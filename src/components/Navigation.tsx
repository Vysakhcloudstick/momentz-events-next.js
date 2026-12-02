"use client";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchCartItems } from "@/redux/slice/CartSlice";
import { fetchLogo } from "@/redux/slice/logoSlice";



const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const { logoImage } = useAppSelector((state) => state.logo);
  const { cartData } = useAppSelector((state) => state.cart);
  const cartId = typeof window !== 'undefined' ? localStorage.getItem("cartId") : null;

  useEffect(() => {
    dispatch(fetchCartItems({ cartId }));
    dispatch(fetchLogo());

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = 600;
      setScrolled(scrollY > threshold);
    };

    // Initialize state on mount and update on every navigation
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dispatch, cartId, pathname]);

  const isDarkNavigation =
    pathname === '/contact' ||
    pathname.startsWith('/hire') ||
    pathname === '/gallery' ||
    pathname === '/cart' ||
    pathname === '/checkout' ||
    pathname === '/order-success' ||
    pathname.startsWith('/blog') ||
    pathname.startsWith('/services');

  // Premium UI: If it's a "light" page (not dark nav), we want it to become "dark style" (white bg) when scrolled
  const isScrolledOrDark = isDarkNavigation || scrolled;

  const navItems = [
    { name: "Services", href: "/services", isRoute: true },
    { name: "Hire", href: "/hire", isRoute: true },
    { name: "Gallery", href: "/gallery", isRoute: true },
    { name: "Contact", href: "/contact", isRoute: true },
    { name: "Blog", href: "/blog", isRoute: true },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${isDarkNavigation
          ? 'bg-white shadow-lg border-b border-gray-200 py-4'
          : scrolled
            ? 'bg-white/80 backdrop-blur-lg shadow-md border-none py-4'
            : 'bg-transparent py-6'
        }`}
    >
      <nav className="w-full mx-auto px-6 md:px-12 lg:px-24 2xl:px-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center ">
            <Link href="/" className="relative h-8 w-32 block">
              {logoImage?.logo?.url && (
                <>
                  {/* Light Logo (Inverted) - Visible when NOT scrolled and NOT dark nav */}
                  <img
                    src={`https://strapi.momentzevents.com.au${logoImage.logo.url}`}
                    alt="Momentz Events"
                    className={`absolute inset-0 h-8 w-auto transition-opacity duration-700  ${isScrolledOrDark ? 'opacity-0' : 'opacity-100'
                      }`}
                  />
                  {/* Dark Logo - Visible when scrolled or dark nav */}
                  <img
                    src={`https://strapi.momentzevents.com.au${logoImage.logo.url}`}
                    alt="Momentz Events"
                    className={`absolute inset-0 h-8 w-auto transition-opacity duration-700  ${isScrolledOrDark ? 'opacity-100' : 'opacity-0'
                      }`}

                  />
                </>
              )}
            </Link>
        
          </div>

          <div className="hidden md:flex items-center space-x-12 font-sans">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`transition-all duration-500 text-sm tracking-wide ${isScrolledOrDark
                    ? 'text-[#3A332C] font-semibold hover:text-[#BB9D77]'
                    : 'text-white/90 hover:text-white font-medium drop-shadow-sm'
                  }`}
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/cart"
              aria-label={cartData?.length > 0 ? `Cart, ${cartData.length} items` : "Cart"}
              className={`transition-all duration-300 relative ${isScrolledOrDark ? 'text-[#3A332C] hover:text-[#BB9D77]' : 'text-white/90 hover:text-white'
                }`}
            >
              <ShoppingCart className="h-5 w-5" />
              {cartData?.length > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-[10px] bg-[#BB9D77]"
                >
                  {cartData?.length}
                </Badge>
              )}
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`${isScrolledOrDark ? 'text-[#3A332C]' : 'text-white'} transition-all duration-300`}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className={`md:hidden mt-4 py-6 rounded-2xl animate-in fade-in slide-in-from-top-4 duration-300 ${isScrolledOrDark ? 'bg-white shadow-2xl border border-gray-100' : 'bg-black/40 backdrop-blur-xl border border-white/10 text-white'
            }`}>
            <div className="flex flex-col space-y-4 px-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`${isScrolledOrDark ? 'text-[#3A332C]' : 'text-white'} transition-all duration-300 text-base font-medium py-2 hover:translate-x-1`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/cart"
                className={`${isScrolledOrDark ? 'text-[#3A332C]' : 'text-white'} transition-all duration-300 flex items-center pt-2 border-t border-gray-100/10`}
                onClick={() => setIsMenuOpen(false)}
              >
                <ShoppingCart className="h-5 w-5 mr-3" />
                <span className="font-medium">Cart {cartData?.length > 0 && `(${cartData?.length})`}</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;