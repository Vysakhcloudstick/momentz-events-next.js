import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MapPin, Phone, Mail, CalendarIcon, Send, Clock } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    message: "",
    preferredTime: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !selectedDate) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Meeting Request Sent",
      description: "We'll contact you within 24 hours to confirm your booking.",
    });
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      eventType: "",
      message: "",
      preferredTime: ""
    });
    setSelectedDate(undefined);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5"></div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
            <span className="text-slate-800">Let's Create</span>
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-medium">
              Something Extraordinary
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-light">
            Ready to bring your vision to life? We're here to make your event unforgettable.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Cards */}
            <Card className="group relative overflow-hidden border-slate-200 bg-white/80 backdrop-blur-sm hover:bg-white/90 transition-all duration-500 shadow-lg hover:shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="relative p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Visit Us</h3>
                <div className="space-y-2 text-slate-600">
                  <p className="font-medium text-slate-800">Momentz Events Pty Ltd</p>
                  <p>8/190 Station Road</p>
                  <p>Yeerongpilly, QLD 4105</p>
                </div>
              </CardContent>
            </Card>

            <Card className="group relative overflow-hidden border-slate-200 bg-white/80 backdrop-blur-sm hover:bg-white/90 transition-all duration-500 shadow-lg hover:shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="relative p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                  <Phone className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Call Us</h3>
                <div className="space-y-3">
                  <a href="tel:+61411392930" className="block text-slate-600 hover:text-accent transition-colors font-medium">
                    +61 411 392 930
                  </a>
                  <a href="tel:+61403045555" className="block text-slate-600 hover:text-accent transition-colors font-medium">
                    +61 403 045 555
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="group relative overflow-hidden border-slate-200 bg-white/80 backdrop-blur-sm hover:bg-white/90 transition-all duration-500 shadow-lg hover:shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="relative p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Email Us</h3>
                <a 
                  href="mailto:momentzeve@gmail.com" 
                  className="text-slate-600 hover:text-primary transition-colors font-medium"
                >
                  momentzeve@gmail.com
                </a>
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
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
                            className="p-4 pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-slate-700 uppercase tracking-wide">
                        Preferred Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500" />
                        <Input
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
                      Send Message
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;