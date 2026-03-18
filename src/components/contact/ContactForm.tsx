import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Send, Clock } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useContactForm } from "@/hooks/useContactForm";

const ContactForm = () => {
  const {
    formData,
    selectedDate,
    setSelectedDate,
    handleInputChange,
    handleSubmit,
    loading,
  } = useContactForm();

  // Compattō Theme Colors
  const primaryColor = '#BB9D77'; // Highlight/Button Color
  const darkTextColor = '#3A332C'; // Main Text/Title
  const lightAccentColor = '#8C8681'; // Label/Placeholder Text
  const borderColor = '#E5E0DA'; // Subtle Border Color

  return (
    <div className="max-w-4xl mx-auto">
      <Card 
        className={`border-[${borderColor}] bg-white/90 backdrop-blur-sm shadow-2xl rounded-xl`}
        style={{ borderColor: borderColor }}
      >
        <CardHeader className="text-center pb-8">
          {/* Icon Header - Themed Background and Icon Color */}
          <div 
            className={`w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center`}
            style={{ 
              backgroundColor: `${primaryColor}20`, // Primary color with opacity
            }}
          >
            <CalendarIcon className="w-10 h-10" style={{ color: primaryColor }} />
          </div>
          
          {/* Title - Themed Dark Text */}
          <CardTitle className="text-3xl font-sans mb-4" style={{ color: darkTextColor }}>
            Book Your Consultation
          </CardTitle>
          {/* Subtitle - Themed Light Accent Text */}
          <p className="text-lg font-sans" style={{ color: lightAccentColor }}>
            Let's discuss your event and make it extraordinary
          </p>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-sans uppercase tracking-wide" style={{ color: darkTextColor }}>
                  Full Name *
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  className={cn(
                    "h-14 rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 text-base",
                    "border-[#E5E0DA] focus:border-[${primaryColor}] placeholder:text-[${lightAccentColor}]"
                  )}
                  style={{ 
                    color: darkTextColor,
                    borderColor: borderColor,
                  }}
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-sans uppercase tracking-wide" style={{ color: darkTextColor }}>
                  Email Address *
                </label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className={cn(
                    "h-14 rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 text-base",
                    "border-[#E5E0DA] focus:border-[${primaryColor}] placeholder:text-[${lightAccentColor}]"
                  )}
                   style={{ 
                    color: darkTextColor,
                    borderColor: borderColor,
                  }}
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-sans uppercase tracking-wide" style={{ color: darkTextColor }}>
                  Phone Number *
                </label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+61 xxx xxx xxx"
                   className={cn(
                    "h-14 rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 text-base",
                    "border-[#E5E0DA] focus:border-[${primaryColor}] placeholder:text-[${lightAccentColor}]"
                  )}
                   style={{ 
                    color: darkTextColor,
                    borderColor: borderColor,
                  }}
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-sans uppercase tracking-wide" style={{ color: darkTextColor }}>
                  Event Type
                </label>
                <Input
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleInputChange}
                  placeholder="Wedding, Corporate, etc."
                   className={cn(
                    "h-14 rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 text-base",
                    "border-[#E5E0DA] focus:border-[${primaryColor}] placeholder:text-[${lightAccentColor}]"
                  )}
                   style={{ 
                    color: darkTextColor,
                    borderColor: borderColor,
                  }}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-sans uppercase tracking-wide" style={{ color: darkTextColor }}>
                  Preferred Date *
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full h-14 justify-start text-left font-normal transition-all duration-300 text-base rounded-lg",
                        "bg-[#F5F2ED] border-2 border-[#E5E0DA] hover:bg-white hover:border-[${primaryColor}]",
                        !selectedDate ? `text-[${lightAccentColor}]` : `text-[${darkTextColor}]`
                      )}
                      style={{ 
                        color: selectedDate ? darkTextColor : lightAccentColor,
                        borderColor: borderColor,
                      }}
                    >
                      <CalendarIcon className="mr-3 h-5 w-5" style={{ color: selectedDate ? darkTextColor : lightAccentColor }} />
                      {selectedDate ? format(selectedDate, "PPP") : "Select a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white border-slate-200 shadow-xl" align="start">
                    {/* Calendar Theming: Note that custom Tailwind colors in Calendar usually require a custom Tailwind component setup */}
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
              <div className="space-y-3">
                <label className="text-sm font-sans uppercase tracking-wide" style={{ color: darkTextColor }}>
                  Preferred Time
                </label>
                <div className="relative">
                  <Input
                   type="time"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                    placeholder="e.g., 2:00 PM"
                    className={cn(
                      "h-14 rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 text-base",
                      "border-[#E5E0DA] focus:border-[${primaryColor}] placeholder:text-[${lightAccentColor}]"
                    )}
                     style={{ 
                      color: darkTextColor,
                      borderColor: borderColor,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-sans uppercase tracking-wide" style={{ color: darkTextColor }}>
                Tell Us About Your Vision
              </label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Share your event ideas, special requirements, or any questions you have..."
                rows={5}
                className={cn(
                  "rounded-lg bg-[#F5F2ED] border-2 focus:bg-white transition-all duration-300 resize-none text-base",
                  "border-[#E5E0DA] focus:border-[${primaryColor}] placeholder:text-[${lightAccentColor}]"
                )}
                 style={{ 
                  color: darkTextColor,
                  borderColor: borderColor,
                }}
              />
            </div>

            <div className="pt-4">
              <Button 
                type="submit" 
                className="w-full h-14 font-sans hover:bg-transparent hover:border border-[#BB9D77] hover:text-[#BB9D77] text-white bg-[#BB9D77] text-lg transition-all duration-300 hover:shadow-xl rounded-lg"
               
               
                disabled={loading}
              >
                <Send className="mr-3 h-5 w-5 group-hover:translate-x-1  transition-transform duration-300" />
                {!loading ? 'Send Message' :'Sending...'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactForm;