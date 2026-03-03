import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchContactFloatingLabels } from "@/redux/slice/contactSlice";
import { useEffect } from "react";

const ContactHero = () => {
  const dispatch= useAppDispatch()
  const {contactFloatingLabelsData}= useAppSelector((state)=>state.contactForm)


  // Compattō Theme Colors
  const primaryColor = "#BB9D77"; // Highlight/Accent
  const darkTextColor = "#3A332C"; // Main Text
  const lightAccentColor = "#8C8681"; // Secondary Text
  const canvasColor = "#F5F2ED"; // Light Canvas/Background

  useEffect(()=>{
  dispatch(fetchContactFloatingLabels())
  },[dispatch])
  return (
    <section 
      className={`relative pt-32 pb-24 overflow-hidden`}
      // Applied soft, themed gradient: from light canvas to white
      style={{ 
        background: `linear-gradient(135deg, ${canvasColor} 0%, #ffffff 50%, ${canvasColor} 100%)` 
      }}
    >
      {/* Decorative elements - Updated to use Primary Theme Color */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-20 left-1/4 w-72 h-72 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: primaryColor }}
        ></div>
        <div 
          className="absolute top-40 right-1/3 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{ backgroundColor: primaryColor }}
        ></div>
        <div 
          className="absolute bottom-20 left-1/3 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{ backgroundColor: primaryColor }}
        ></div>
      </div>
      
      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <div className="mb-8">
          {/* Badge Style - Updated to use Theme Colors */}
          <span 
            className={`inline-block px-4 py-1 text-sm font-sans border border-[#bea27f] rounded-full mb-6`}
            style={{ 
              backgroundColor: `text-[#BB9D77]`, // Primary color with 10% opacity
              color: primaryColor,
            }}
          >
            Get In Touch
          </span>
        </div>
        <h1 className="text-6xl md:text-8xl font-light tracking-tight mb-8 leading-tight">
          {/* First part of headline: Dark Accent Color */}
          <span className="text-transparent font-sans" style={{ color: primaryColor }}>
            Let's Create
          </span>
          <br />
          {/* Second part of headline: Primary Highlight Color (no gradient needed) */}
          <span className="font-dancing" style={{ color: darkTextColor }}>
             Something Extraordinary
          </span>
        </h1>
        {/* Paragraph Text: Secondary Accent Color */}
        <p 
          className={`text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-sans mb-12`}
          style={{ color: lightAccentColor }}
        >
         Ready to bring your vision to life? We're here to make your event unforgettable with our premium services and attention to detail.
        </p>
        
        {/* Floating cards preview - Updated to use Theme Colors */}
        <div className="flex justify-center items-center gap-4 opacity-80">
          <div className="hidden md:flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-[#E5E0DA]">
            {/* Dot: Primary Color */}
            <div className={`w-2 h-2 rounded-full`} style={{ backgroundColor: primaryColor }}></div>
            {/* Text: Secondary Accent Color */}
            <span className={`text-sm`} style={{ color: darkTextColor }}>{contactFloatingLabelsData?.visitUs}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-xl border border-[#E5E0DA]">
             {/* Dot: Primary Color */}
            <div className={`w-2 h-2 rounded-full`} style={{ backgroundColor: primaryColor }}></div>
             {/* Text: Secondary Accent Color */}
            <span className={`text-sm`} style={{ color: darkTextColor }}>{contactFloatingLabelsData?.CallUs}</span>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-[#E5E0DA]">
             {/* Dot: Primary Color */}
            <div className={`w-2 h-2 rounded-full`} style={{ backgroundColor: primaryColor }}></div>
             {/* Text: Secondary Accent Color */}
            <span className={`text-sm`} style={{ color: darkTextColor }}>{contactFloatingLabelsData?.EmailUs}</span>
          </div>
        </div>
      </div>
      
      {/* Bottom wave - Updated to use Canvas Color */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" className="w-full h-16" style={{ color: canvasColor }}>
          <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
};

export default ContactHero;