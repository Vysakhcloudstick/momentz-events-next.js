"use client";
import { MapPin, Phone, Mail } from "lucide-react";
import ContactHero from "@/components/contact/ContactHero";
import ContactCard from "@/components/contact/ContactCard";
import ContactForm from "@/components/contact/ContactForm";
import { fetchContactPage, fetchContactSeo } from "@/redux/slice/contactSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";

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
              <p className="font-sans text-[#3A332C] whitespace-pre-line">{cards[0]?.subtitle}</p>
            </ContactCard>

            <ContactCard icon={Phone} title="Call Us" colorScheme="accent">
              <a href="tel:+61411392930" className="block text-[#3A332C] hover:text-accent transition-colors font-sans">
               {cards[1]?.subtitle}
              </a>
            </ContactCard>

            <ContactCard icon={Mail} title="Email Us" colorScheme="primary">
              <a 
                href="mailto:momentzeve@gmail.com" 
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
