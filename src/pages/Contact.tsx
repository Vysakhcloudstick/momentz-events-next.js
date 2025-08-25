import { MapPin, Phone, Mail } from "lucide-react";
import ContactHero from "@/components/contact/ContactHero";
import ContactCard from "@/components/contact/ContactCard";
import ContactForm from "@/components/contact/ContactForm";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <ContactHero />

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Cards */}
            <ContactCard icon={MapPin} title="Visit Us" colorScheme="primary">
              <p className="font-medium text-slate-800">Momentz Events Pty Ltd</p>
              <p>8/190 Station Road</p>
              <p>Yeerongpilly, QLD 4105</p>
            </ContactCard>

            <ContactCard icon={Phone} title="Call Us" colorScheme="accent">
              <a href="tel:+61411392930" className="block text-slate-600 hover:text-accent transition-colors font-medium">
                +61 411 392 930
              </a>
              <a href="tel:+61403045555" className="block text-slate-600 hover:text-accent transition-colors font-medium">
                +61 403 045 555
              </a>
            </ContactCard>

            <ContactCard icon={Mail} title="Email Us" colorScheme="primary">
              <a 
                href="mailto:momentzeve@gmail.com" 
                className="text-slate-600 hover:text-primary transition-colors font-medium"
              >
                momentzeve@gmail.com
              </a>
            </ContactCard>
          </div>

          <ContactForm />
        </div>
      </section>
    </div>
  );
};

export default Contact;