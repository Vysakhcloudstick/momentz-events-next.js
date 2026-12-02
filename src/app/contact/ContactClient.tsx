"use client";
import { MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";
import { BUSINESS_ADDRESS_FULL, BUSINESS_HOURS_TEXT } from "@/lib/servicePageSeo";
import ContactHero from "@/components/contact/ContactHero";
import ContactCard from "@/components/contact/ContactCard";
import ContactForm from "@/components/contact/ContactForm";
import { fetchContactPage, fetchContactSeo } from "@/redux/slice/contactSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import { BUSINESS_NAME, BUSINESS_STREET_ADDRESS, BUSINESS_POSTAL_CODE } from "@/lib/servicePageSeo";

const GOOGLE_MAPS_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BUSINESS_NAME}, ${BUSINESS_STREET_ADDRESS} QLD ${BUSINESS_POSTAL_CODE}`
)}`;

const ContactClient = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchContactPage());
    dispatch(fetchContactSeo());
  }, [dispatch]);

  const { contactPageData } = useAppSelector((state) => state.contactForm);
  const cards = contactPageData?.CardsSection ?? [];

  return (
    <div className="min-h-screen">
      <ContactHero />

      {/* Contact Section */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 xl:px-8">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Cards */}
            <ContactCard icon={MapPin} title="Visit Us" colorScheme="primary">
              <p className="font-sans text-[#3A332C]">{BUSINESS_ADDRESS_FULL}</p>
              <p className="font-sans text-sm text-[#8C8681] mt-1">Open {BUSINESS_HOURS_TEXT}</p>
              <a
                href={GOOGLE_MAPS_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-sm font-sans text-[#BB9D77] hover:text-[#3A332C] transition-colors underline underline-offset-2"
              >
                Find us on Google
              </a>
              <Link
                href="/areas-we-service"
                className="block mt-1 text-sm font-sans text-[#BB9D77] hover:text-[#3A332C] transition-colors underline underline-offset-2"
              >
                Areas we service
              </Link>
            </ContactCard>

            <ContactCard icon={Phone} title="Call Us" colorScheme="accent">
              <a href="tel:+61411392930" className="block text-[#3A332C] hover:text-accent transition-colors font-sans">
               {cards[1]?.subtitle}
              </a>
            </ContactCard>

            <ContactCard icon={Mail} title="Email Us" colorScheme="primary">
              <a 
                href="mailto:info@momentzevents.com.au" 
                className="text-[#3A332C] hover:text-primary transition-colors font-sans"
              >
                {cards[2]?.subtitle}
              </a>
            </ContactCard>
          </div>

          <ContactForm />
        </div>
      </section>
    </div>
  );
};

export default ContactClient;
