import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import momentzLogo from "@/assets/momentz-logo.png";
import { useState } from "react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';
  const isHirePage = location.pathname === '/hire';
  const isLightPage = isContactPage || isHirePage;
  
  console.log('Current path:', location.pathname, 'isLightPage:', isLightPage);

  const navItems = [
    { name: "Menu", href: "#menu" },
    { name: "Hire", href: "/hire", isRoute: true },
    { name: "About", href: "#about" },
    { name: "Contact", href: "/contact", isRoute: true },
    { name: "Gallery", href: "#gallery" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isLightPage ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100' : ''}`}>
      <nav className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img
              src={momentzLogo}
              alt="Momentz Events"
                className={`h-8 w-auto transition-all duration-300 ${isLightPage ? 'brightness-0 contrast-200' : 'opacity-90'}`}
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
                   className={`transition-all duration-300 ${isLightPage ? 'text-gray-900 hover:text-primary font-medium' : 'text-white/70 hover:text-white'} text-sm font-light tracking-wide`}
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className={`transition-all duration-300 ${isLightPage ? 'text-gray-900 hover:text-primary font-medium' : 'text-white/70 hover:text-white'} text-sm font-light tracking-wide`}
                >
                  {item.name}
                </a>
              )
            ))}
            
            <button className={`transition-all duration-300 ${isLightPage ? 'text-gray-900 hover:text-primary' : 'text-white/70 hover:text-white'}`}>
              <ShoppingCart className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`${isLightPage ? 'text-gray-700 hover:text-primary' : 'text-white/70 hover:text-white'} transition-all duration-300`}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`md:hidden mt-8 py-6 ${isLightPage ? 'bg-white shadow-lg' : 'bg-black/20 backdrop-blur-sm'} rounded-lg`}>
            <div className="flex flex-col space-y-4 px-4">
              {navItems.map((item) => (
                item.isRoute ? (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`${isLightPage ? 'text-gray-700 hover:text-primary' : 'text-white/70 hover:text-white'} transition-all duration-300 text-sm font-light py-2`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`${isLightPage ? 'text-gray-700 hover:text-primary' : 'text-white/70 hover:text-white'} transition-all duration-300 text-sm font-light py-2`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                )
              ))}
              <button className={`${isLightPage ? 'text-gray-700 hover:text-primary' : 'text-white/70 hover:text-white'} transition-all duration-300 flex items-center pt-2`}>
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;