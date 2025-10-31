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

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="border-slate-200 bg-white/90 backdrop-blur-sm shadow-2xl">
        <CardHeader className="text-center pb-8">
          <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <CalendarIcon className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="text-3xl font-light text-slate-800 mb-4">
            Book Your Consultation
          </CardTitle>
          <p className="text-slate-600 text-lg">
            Let's discuss your event and make it extraordinary
          </p>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 uppercase tracking-wide">
                  Full Name *
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  className="h-14 bg-slate-50 border-slate-200 focus:bg-white focus:border-primary/50 transition-all duration-300 text-base text-slate-800"
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 uppercase tracking-wide">
                  Email Address *
                </label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="h-14 bg-slate-50 border-slate-200 focus:bg-white focus:border-primary/50 transition-all duration-300 text-base text-slate-800"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 uppercase tracking-wide">
                  Phone Number *
                </label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+61 xxx xxx xxx"
                  className="h-14 bg-slate-50 border-slate-200 focus:bg-white focus:border-primary/50 transition-all duration-300 text-base text-slate-800"
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 uppercase tracking-wide">
                  Event Type
                </label>
                <Input
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleInputChange}
                  placeholder="Wedding, Corporate, etc."
                  className="h-14 bg-slate-50 border-slate-200 focus:bg-white focus:border-primary/50 transition-all duration-300 text-base text-slate-800"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 uppercase tracking-wide">
                  Preferred Date *
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full h-14 justify-start text-left font-normal bg-slate-50 border-slate-200 hover:bg-white hover:border-primary/50 transition-all duration-300 text-base text-slate-800",
                        !selectedDate && "text-slate-500"
                      )}
                    >
                      <CalendarIcon className="mr-3 h-5 w-5" />
                      {selectedDate ? format(selectedDate, "PPP") : "Select a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white border-slate-200 shadow-xl" align="start">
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
                <label className="text-sm font-medium text-slate-700 uppercase tracking-wide">
                  Preferred Time
                </label>
                <div className="relative">
                  {/* <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500" /> */}
                  <Input
                   type="time"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                    placeholder="e.g., 2:00 PM"
                    className="h-14 pl-12 bg-slate-50 border-slate-200 focus:bg-white focus:border-primary/50 transition-all duration-300 text-base text-slate-800"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700 uppercase tracking-wide">
                Tell Us About Your Vision
              </label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Share your event ideas, special requirements, or any questions you have..."
                rows={5}
                className="bg-slate-50 border-slate-200 focus:bg-white focus:border-primary/50 transition-all duration-300 resize-none text-base text-slate-800"
              />
            </div>

            <div className="pt-4">
              <Button 
                type="submit" 
                className="w-full h-16 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-medium text-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 group"
              >
                <Send className="mr-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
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