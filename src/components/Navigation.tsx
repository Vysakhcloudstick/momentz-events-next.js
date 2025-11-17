import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchCartItems } from "@/redux/slice/CartSlice";
import { fetchLogo } from "@/redux/slice/logoSlice";



const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const dispatch = useAppDispatch()

  const {logoImage}=useAppSelector((state)=>state.logo)
   const {cartData}=useAppSelector((state)=>state.cart)
   console.log("logoImage",logoImage)
   const cartId = localStorage.getItem("cartId")

useEffect(()=>{
 dispatch(fetchCartItems({cartId}))
 dispatch(fetchLogo())
  },[dispatch])
  
  // Force dark styling for hire, product detail, contact, gallery, cart, and checkout pages
  const isDarkNavigation = location.pathname === '/contact' || location.pathname.startsWith('/hire') || location.pathname === '/gallery' || location.pathname === '/cart' || location.pathname === '/checkout' || location.pathname === '/order-success';
  
  console.log('Navigation - Current path:', location.pathname, 'isDarkNavigation:', isDarkNavigation);

  const navItems = [
    // { name: "Hire", href: "/hire", isRoute: true },
    { name: "Contact", href: "/contact", isRoute: true },
    { name: "Gallery", href: "/gallery", isRoute: true },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isDarkNavigation ? 'bg-white shadow-lg border-b border-gray-200' : ''}`}>
      <nav className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img
              src={`https://stapi.abhilashca.site${logoImage?.logo?.url}`}
              alt="Momentz Events"
                className={`h-8 w-auto transition-all duration-300 ${isDarkNavigation ? 'brightness-0 invert-0' : 'opacity-90'}`}
                style={isDarkNavigation ? { filter: 'brightness(0) saturate(100%)' } : {}}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            {navItems.map((item) => (
              item.isRoute ? (
                <Link
                  key={item.name}
                  to={item.href}
                   className={`transition-all duration-300 ${isDarkNavigation ? 'text-black font-semibold hover:text-primary' : 'text-white/70 hover:text-white'} text-sm tracking-wide`}
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className={`transition-all duration-300 ${isDarkNavigation ? 'text-black font-semibold hover:text-primary' : 'text-white/70 hover:text-white'} text-sm tracking-wide`}
                >
                  {item.name}
                </a>
              )
            ))}
            
            <Link
              to="/cart"
              className={`transition-all duration-300 ${isDarkNavigation ? 'text-black hover:text-primary' : 'text-white/70 hover:text-white'} relative`}
            >
              <ShoppingCart className="h-5 w-5" />
              {cartData?.length > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs"
                >
                  {cartData?.length}
                </Badge>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`${isDarkNavigation ? 'text-black hover:text-primary' : 'text-white/70 hover:text-white'} transition-all duration-300`}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`md:hidden mt-8 py-6 ${isDarkNavigation ? 'bg-white shadow-lg' : 'bg-black/20 backdrop-blur-sm'} rounded-lg`}>
            <div className="flex flex-col space-y-4 px-4">
              {navItems.map((item) => (
                item.isRoute ? (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`${isDarkNavigation ? 'text-black hover:text-primary' : 'text-white/70 hover:text-white'} transition-all duration-300 text-sm font-light py-2`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`${isDarkNavigation ? 'text-black hover:text-primary' : 'text-white/70 hover:text-white'} transition-all duration-300 text-sm font-light py-2`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                )
              ))}
              <Link
                to="/cart" 
                className={`${isDarkNavigation ? 'text-black hover:text-primary' : 'text-white/70 hover:text-white'} transition-all duration-300 flex items-center pt-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart {cartData?.length > 0 && `(${cartData?.length})`}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;