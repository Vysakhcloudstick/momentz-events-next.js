"use client";
import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Calendar, Heart } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import { fetchFooterData } from "@/redux/slice/footerSlice";
import { fetchLogo } from "@/redux/slice/logoSlice";


const Footer = () => {


  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchFooterData())
    dispatch(fetchLogo())
  }, [dispatch])

  const { footerData } = useAppSelector((state) => state.footer)
  const { logoImage } = useAppSelector((state) => state.logo)

  console.log("footerData", footerData)
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              {logoImage?.logo?.url && (
                <img
                  src={`https://strapi.momentzevents.com.au${logoImage.logo.url}`}
                  alt="Momentz Events"
                  className="h-8 w-auto "
                />
              )}
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed">
              {footerData?.footerDetail?.description}
            </p>
            <div className="flex space-x-4">
              {footerData?.footerDetail?.socialIcons?.map((social) => (
                <a
                  key={social.id}
                  href={social.link || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                  aria-label="Social Link"
                >
                  {social.icon?.url && (
                    <img
                      src={`https://strapi.momentzevents.com.au${social.icon.url}`}
                      alt=""
                      className="h-5 w-5 grayscale invert mix-blend-screen"
                    />
                  )}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-sans text-white">Quick Links</h3>
            <ul className="space-y-2">
              {footerData?.quickLinks?.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.title.toLowerCase() === 'hire' ? '/hire' : link.title.toLowerCase().includes('gallery') ? '/gallery' : '/contact'}
                    className="text-slate-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                  >
                    {link.title.toLowerCase() === 'hire' ? (
                      <Calendar className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                    ) : link.title.toLowerCase().includes('gallery') ? (
                      <Heart className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                    ) : (
                      <Mail className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                    )}
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-sans text-white">Our Services</h3>
            <ul className="space-y-2">
              {footerData?.ourServices?.map((service) => (
                <li key={service.id} className="text-slate-300 hover:text-white transition-colors duration-200 text-sm ">
                  <Link href={'/gallery'}> {service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-sans text-white">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(footerData?.getInTouch?.address || '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors duration-200"
                >
                  <p className="text-sm whitespace-pre-line">{footerData?.getInTouch?.address}</p>
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href={`tel:${footerData?.getInTouch?.contactNumber}`}
                  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  {footerData?.getInTouch?.contactNumber}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href={`mailto:${footerData?.getInTouch?.email}`}
                  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  {footerData?.getInTouch?.email}
                </a>
              </div>
            </div>
            <div className="pt-2">
              <p className="text-slate-400 text-xs font-sans">
                Business Hours:
              </p>
              <p className="text-slate-300 text-sm whitespace-pre-line">
                {footerData?.businessHour?.businessHour}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 text-center">
        <div className="max-w-7xl mx-auto px-6 py-6 ">

          <div className="text-slate-400 text-sm text-center  ">
            <p>{footerData?.copyRightUrl}</p>
          </div>
          {/* <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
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
            </div> */}
        </div>

      </div>


    </footer>
  );
};

export default Footer;