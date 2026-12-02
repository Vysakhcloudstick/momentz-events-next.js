"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X, CalendarIcon, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useContactForm } from "@/hooks/useContactForm";

const POPUP_DELAY_MS = 20000;
const SESSION_KEY = "cta_popup_dismissed";

const primaryColor = "#BB9D77";
const darkTextColor = "#3A332C";
const lightAccentColor = "#8C8681";
const borderColor = "#E5E0DA";

function CTAPopupForm({ onClose }: { onClose: () => void }) {
  const {
    formData,
    selectedDate,
    setSelectedDate,
    handleInputChange,
    handleSubmit,
    loading,
  } = useContactForm();

  const [hasSubmitted, setHasSubmitted] = useState(false);

  // Detect successful submission: hook resets formData.name to "" after Strapi success
  useEffect(() => {
    if (hasSubmitted && !loading && formData.name === "") {
      const timer = setTimeout(onClose, 2000);
      return () => clearTimeout(timer);
    }
  }, [formData.name, loading, hasSubmitted, onClose]);

  const handlePopupSubmit = async (e: React.FormEvent) => {
    setHasSubmitted(true);
    await handleSubmit(e);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in-0 duration-300"
        onClick={onClose}
      />

      {/* Card */}
      <div
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl animate-in fade-in-0 zoom-in-95 duration-300"
        style={{ backgroundColor: "#FAFAFA" }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close popup"
          className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110"
          style={{ backgroundColor: `${primaryColor}25`, color: primaryColor }}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Dark luxury header */}
        <div
          className="px-8 pt-8 pb-6 text-center rounded-t-2xl"
          style={{
            background: "linear-gradient(135deg, #050505 0%, #1a1208 100%)",
          }}
        >
          <div
            className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `${primaryColor}20` }}
          >
            <Sparkles className="w-8 h-8" style={{ color: primaryColor }} />
          </div>
          <h2
            className="text-2xl font-semibold mb-1"
            style={{
              color: "#F5E0C8",
              fontFamily: "var(--font-playfair), serif",
            }}
          >
            Plan Your Perfect Event
          </h2>
          <p className="text-sm mt-1" style={{ color: lightAccentColor }}>
            Let's bring your vision to life — get in touch today
          </p>
        </div>

        {/* Form body */}
        <div className="px-8 py-6">
          <form onSubmit={handlePopupSubmit} className="space-y-5">
            {/* Row 1: Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  className="text-xs font-sans uppercase tracking-wide"
                  style={{ color: darkTextColor }}
                >
                  Full Name *
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  className="h-11 rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 text-sm"
                  style={{ color: darkTextColor, borderColor }}
                  required
                />
              </div>
              <div className="space-y-2">
                <label
                  className="text-xs font-sans uppercase tracking-wide"
                  style={{ color: darkTextColor }}
                >
                  Email Address *
                </label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="h-11 rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 text-sm"
                  style={{ color: darkTextColor, borderColor }}
                  required
                />
              </div>
            </div>

            {/* Row 2: Phone + Event Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  className="text-xs font-sans uppercase tracking-wide"
                  style={{ color: darkTextColor }}
                >
                  Phone Number *
                </label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+61 xxx xxx xxx"
                  className="h-11 rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 text-sm"
                  style={{ color: darkTextColor, borderColor }}
                  required
                />
              </div>
              <div className="space-y-2">
                <label
                  className="text-xs font-sans uppercase tracking-wide"
                  style={{ color: darkTextColor }}
                >
                  Event Type
                </label>
                <Input
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleInputChange}
                  placeholder="Wedding, Corporate, etc."
                  className="h-11 rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 text-sm"
                  style={{ color: darkTextColor, borderColor }}
                />
              </div>
            </div>

            {/* Row 3: Date + Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  className="text-xs font-sans uppercase tracking-wide"
                  style={{ color: darkTextColor }}
                >
                  Preferred Date *
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full h-11 justify-start text-left font-normal rounded-lg bg-[#F5F2ED] border-2 hover:bg-white transition-all duration-300 text-sm"
                      )}
                      style={{
                        color: selectedDate ? darkTextColor : lightAccentColor,
                        borderColor,
                      }}
                    >
                      <CalendarIcon
                        className="mr-2 h-4 w-4 flex-shrink-0"
                        style={{
                          color: selectedDate ? darkTextColor : lightAccentColor,
                        }}
                      />
                      {selectedDate ? format(selectedDate, "PPP") : "Select a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-auto p-0 bg-white border-slate-200 shadow-xl z-[200]"
                    align="start"
                  >
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date()}
                      initialFocus
                      className="p-4 pointer-events-auto text-black"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <label
                  className="text-xs font-sans uppercase tracking-wide"
                  style={{ color: darkTextColor }}
                >
                  Preferred Time
                </label>
                <Input
                  type="time"
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleInputChange}
                  className="h-11 rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 text-sm"
                  style={{ color: darkTextColor, borderColor }}
                />
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label
                className="text-xs font-sans uppercase tracking-wide"
                style={{ color: darkTextColor }}
              >
                Tell Us About Your Vision
              </label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Share your event ideas, special requirements, or any questions you have..."
                rows={3}
                className="rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 resize-none text-sm"
                style={{ color: darkTextColor, borderColor }}
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full h-12 font-sans text-white hover:bg-transparent hover:border border-[#BB9D77] hover:text-[#BB9D77] bg-[#BB9D77] text-base transition-all duration-300 rounded-lg"
              disabled={loading}
            >
              <Send className="mr-2 h-4 w-4 transition-transform duration-300" />
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function CTAPopup() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Don't show on the contact page — form is already there
    if (pathname === "/contact") return;

    // Don't show again if dismissed this session
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const timer = setTimeout(() => setIsVisible(true), POPUP_DELAY_MS);
    return () => clearTimeout(timer);
  }, [pathname]);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem(SESSION_KEY, "true");
  };

  if (!isVisible) return null;

  return <CTAPopupForm onClose={handleClose} />;
}
