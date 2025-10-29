import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchContactFloatingLabels } from "@/redux/slice/contactSlice";
import { useEffect } from "react";

const ContactHero = () => {
  const dispatch= useAppDispatch()
  const {contactFloatingLabelsData}= useAppSelector((state)=>state.contactForm)



  useEffect(()=>{
  dispatch(fetchContactFloatingLabels())
  },[dispatch])
  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/8 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-1/3 w-96 h-96 bg-accent/6 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-6">
            Get In Touch
          </span>
        </div>
        <h1 className="text-6xl md:text-8xl font-light tracking-tight mb-8 leading-tight">
          <span className="text-slate-800">Let's Create</span>
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
            Something Extraordinary
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-light mb-12">
          Ready to bring your vision to life? We're here to make your event unforgettable with our premium services and attention to detail.
        </p>
        
        {/* Floating cards preview */}
        <div className="flex justify-center items-center gap-4 opacity-60">
          <div className="hidden md:flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-sm text-slate-600">{contactFloatingLabelsData?.visitUs}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-sm text-slate-600">{contactFloatingLabelsData?.CallUs}</span>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-sm text-slate-600">{contactFloatingLabelsData?.EmailUs}</span>
          </div>
        </div>
      </div>
      
      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" className="w-full h-16 text-slate-100">
          <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
};

export default ContactHero;