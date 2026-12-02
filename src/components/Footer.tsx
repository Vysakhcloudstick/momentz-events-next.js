"use client";
import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Calendar, Heart } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import { fetchFooterData } from "@/redux/slice/footerSlice";
import { fetchLogo } from "@/redux/slice/logoSlice";
import { SERVICE_PAGES, REGIONAL_PAGES } from "@/lib/servicePages";
import { BUSINESS_ADDRESS_FULL } from "@/lib/servicePageSeo";


// Static so every label matches the page it links to (Strapi's labels had a typo
// and duplicate destinations). Add new pages to lib/servicePages.ts.
const FOOTER_SERVICE_LINKS = [
  ...SERVICE_PAGES.map((p) => ({ label: p.footerLabel, href: p.path })),
  { label: "Party Hire Brisbane", href: "/hire" },
  { label: "Backdrop Hire Brisbane", href: "/hire/backdrops" },
  { label: "Areas We Service", href: "/areas-we-service" },
  ...REGIONAL_PAGES.map((p) => ({ label: p.footerLabel, href: p.path })),
];

function socialLabel(link?: string | null): string {
  const l = (link || "").toLowerCase();
  if (l.includes("facebook")) return "Momentz Events on Facebook";
  if (l.includes("instagram")) return "Momentz Events on Instagram";
  return "Momentz Events on social media";
}

function formatAuPhone(raw?: string | null): { display: string; href: string } | null {
  const digits = (raw || "").replace(/\D/g, "");
  if (!digits) return null;

  const national = digits.startsWith("61")
    ? digits.slice(2)
    : digits.startsWith("0")
      ? digits.slice(1)
      : digits;

  const display =
    national.length === 9
      ? `+61 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`
      : `+61 ${national}`;

  return { display, href: `tel:+61${national}` };
}

const Footer = ({ initialFooterData }: { initialFooterData?: any }) => {

  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchFooterData())
    dispatch(fetchLogo())
  }, [dispatch])

  const { footerData: reduxFooterData } = useAppSelector((state) => state.footer)
  const { logoImage } = useAppSelector((state) => state.logo)

  const footerData = reduxFooterData || initialFooterData;
  const phone = formatAuPhone(footerData?.getInTouch?.contactNumber);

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
                  className="h-8 w-auto"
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
                  aria-label={socialLabel(social.link)}
                >
                  {social.icon?.url && (
                    <img
                      src={`https://strapi.momentzevents.com.au${social.icon.url}`}
                      alt={socialLabel(social.link)}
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
              {FOOTER_SERVICE_LINKS.map((service) => (
                <li key={service.href} className="text-slate-300 hover:text-white transition-colors duration-200 text-sm ">
                  <Link href={service.href}>{service.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-sans text-white">Get in Touch</h3>
            <div className="space-y-3">
              {footerData?.getInTouch?.address && (
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS_ADDRESS_FULL)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-white transition-colors duration-200"
                  >
                    <p className="text-sm whitespace-pre-line">{BUSINESS_ADDRESS_FULL}</p>
                  </a>
                </div>
              )}
              {phone && (
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                  <a
                    href={phone.href}
                    className="text-slate-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {phone.display}
                  </a>
                </div>
              )}
              {footerData?.getInTouch?.email && (
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                  <a
                    href={`mailto:${footerData.getInTouch.email}`}
                    className="text-slate-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {footerData.getInTouch.email}
                  </a>
                </div>
              )}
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

      <div className="border-t border-slate-800">
        <div className=" mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">

          <div className="hidden md:block" /> {/* empty left column */}

          <p className="text-slate-400 text-sm text-center order-2 md:order-none">{footerData?.copyRightUrl}</p>

          <a href="https://cloudhousetechnologies.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 justify-center md:justify-end order-1 md:order-none hover:opacity-80 transition-opacity">
            <p className="text-white/40 text-sm ">Developed By CloudHouse</p>
            <img src="/logo.png" alt="CloudHouse Technologies logo" className="w-6 h-6 object-contain opacity-45" />
          </a>

        </div>
      </div>


    </footer>
  );
};

export default Footer;