import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Calendar, Heart } from "lucide-react";
import momentzLogo from "@/assets/momentz-logo.png";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import { fetchCopyRightUrl, fetchFooterAddressDetails, fetchFooterBusinessHour, fetchFooterContent, fetchServiceLinks } from "@/redux/slice/footerSlice";
import { fetchLogo } from "@/redux/slice/logoSlice";


const Footer = () => {


  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchFooterContent())
    dispatch(fetchServiceLinks())
    dispatch(fetchFooterAddressDetails())
    dispatch(fetchFooterBusinessHour())
    dispatch(fetchCopyRightUrl())
    dispatch(fetchLogo())
  }, [dispatch])

  const { footerData, serviceLinks, footerAddressData, footerbusinessHourData, footercopyRightUrlData } = useAppSelector((state) => state.footer)
  const{logoImage}=useAppSelector((state)=>state.logo)

  console.log("footerData", footerAddressData)
  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <img
                src={`https://stapi.abhilashca.site${logoImage?.logo?.url}`}
                alt="Momentz Events"
                className="h-8 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed">
              {footerData?.footerContent}
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/hire"
                  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <Calendar className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                  Rental Products
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <Heart className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                  Event Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <Mail className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Our Services</h3>
            <ul className="space-y-2">
              {serviceLinks?.map((service) => (
                <li key={service.id}  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm cursor-pointer">      
                   <Link to={'/gallery'}> {service.ourServices}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-slate-300">
                  <p className="text-sm whitespace-pre-line">{footerAddressData?.address}</p>
                 
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  {footerAddressData?.phoneNumber}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:info@momentzevents.com"
                  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  {footerAddressData?.Email}
                </a>
              </div>
            </div>
            <div className="pt-2">
              <p className="text-slate-400 text-xs">
                Business Hours:
              </p>
              <p className="text-slate-300 text-sm whitespace-pre-line">
               {footerbusinessHourData?.businessHour}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-slate-400 text-sm text-center md:text-left">
              <p>&copy;{footercopyRightUrlData?.copyRightUrl}</p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors duration-200"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors duration-200"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;