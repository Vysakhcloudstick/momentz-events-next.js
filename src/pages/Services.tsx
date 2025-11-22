import React, { useState, useEffect } from 'react';
import { Heart, ChevronLeft, ChevronRight, Zap, Ticket, Users, BarChart2, Briefcase, Calendar, Star, Package, ShieldCheck, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchAboutUs, fetchAppointmentSection, fetchBottomBanner, fetchBottomContent, fetchBottomContentCards, fetchfeaturedEvent, fetchHeroVideo, fetchlowerContent, fetchlowerContentCards, fetchServiceVideo, fetchupperContent } from '@/redux/slice/serviceSlice';

// 🎨 Compattō Theme Colors
const primaryColor = '#BB9D77'; // Highlight/Button Color (Earthy Gold/Taupe)
const darkTextColor = '#3A332C'; // Main Text/Title (Dark Brown/Charcoal)
const lightAccentColor = '#8C8681'; // Secondary Text (Muted Gray/Stone)
const canvasColor = '#F5F2ED'; // Light Canvas/Background (Creamy Off-White)
const cardBgColor = '#FFFFFF'; // Card Background
const borderColor = '#E5E0DA'; // Subtle Border Color

const EventCard = ({ imageUrl, title }) => (
  <div className="relative rounded-xl transition-shadow duration-300 w-full transform hover:-translate-y-1"
       style={{ backgroundColor: cardBgColor, border: `1px solid ${borderColor}` }}
  >
    <div
      className="h-52 bg-cover bg-center rounded-xl"
      style={{
        backgroundImage: `url(${imageUrl})`,
      }}
    >
      <div className="absolute inset-0 rounded-xl bg-black/30" />
    </div>

    <div className="absolute bottom-0 left-4 p-4">
      <h3 className="text-sm font-medium text-white leading-tight" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
        {title}
      </h3>
    </div>
  </div>
);

const ServiceCard = ({ title, imageUrl }) => (
  <div className="relative group overflow-hidden rounded-xl shadow-xl transition-all duration-500"
       style={{ backgroundColor: cardBgColor, border: `1px solid ${borderColor}` }}
  >
    <div
      className="h-64 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
      style={{
        backgroundImage: `url(${imageUrl})`
      }}
    >
      <div className="absolute inset-0 bg-black/50 transition-opacity duration-300 group-hover:bg-black/30" />
    </div>

    <div className="absolute bottom-0 p-6 w-full text-white">
      <h4 className='text-lg font-semibold mb-1 text-white'>{title}</h4>
    </div>
  </div>
);

const Services = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { heroVideo, upperContent, lowerContent, featuredEvents, appointmentSection, lowerContentCard, serviceVideo, BottomContent, BottomCard, aboutUs, bottombanner } = useAppSelector((state) => state.service)

  useEffect(() => {
    dispatch(fetchHeroVideo())
    dispatch(fetchupperContent())
    dispatch(fetchlowerContent())
    dispatch(fetchAppointmentSection())
    dispatch(fetchfeaturedEvent())
    dispatch(fetchlowerContentCards())
    dispatch(fetchServiceVideo())
    dispatch(fetchBottomContent())
    dispatch(fetchBottomContentCards())
    dispatch(fetchAboutUs())
    dispatch(fetchBottomBanner())
  }, [dispatch])

  function splitTitle(text = "") {
    const words = text.trim().split(" ").filter(Boolean);
    const lastWord = words.pop() || "";
    const firstPart = words.join(" ");

    return {
      firstPart,
      lastWord,
      isSingleWord: words.length === 0
    };
  }

  const { firstPart: upperFirst, lastWord: upperLast, isSingleWord: upperSingle } = splitTitle(upperContent?.title);
  const { firstPart: lowerFirst, lastWord: lowerLast, isSingleWord: lowerSingle } = splitTitle(lowerContent?.title);
  const { firstPart: bottomFirst, lastWord: bottomLast, isSingleWord: bottomSingle } = splitTitle(BottomContent?.title);

  const images = appointmentSection?.images || [];

  return (
    <div className="font-sans overflow-x-hidden" style={{ backgroundColor: canvasColor }}>

      {/* --- 1. Hero Section --- */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F5F2ED]">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster={
              heroVideo?.thumbnail?.url
                ? `https://stapi.abhilashca.site${heroVideo.thumbnail.url}`
                : ""
            }
          >
            {heroVideo?.heroVedioServicePage?.url && (
              <source
                src={`https://stapi.abhilashca.site${heroVideo.heroVedioServicePage.url}`}
                type="video/mp4"
              />
            )}
          </video>
          {/* Darker Overlay to make text pop against Compattō's light background */}
          <div className="absolute inset-0 bg-black/60" /> 
        </div>

        <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 text-white leading-[0.9] tracking-tight">
            <span className="block font-bold text-6xl md:text-8xl lg:text-9xl bg-clip-text text-transparent mt-4"
                  style={{ 
                      // Using the Compattō primary color for the highlight
                      backgroundImage: `linear-gradient(to right, ${primaryColor}, #FFFFFF)` 
                  }}
            >
              Momentz
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Luxury event planning, resource provision, and management.
          </p>
        </div>
      </section>

      {/* --- 2. Upper Content & Featured Events (Marquee) --- */}
      <div className='py-20 lg:pt-20 lg:pb-10'>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12 lg:mb-16">
            <h2 className='text-4xl md:text-5xl font-extrabold leading-tight' style={{ color: darkTextColor }}>
              {!upperSingle ? (
                <>
                  {upperFirst}{" "}
                  <span className="font-medium bg-clip-text text-transparent"
                        style={{ 
                            // Compattō Theme Gradient
                            backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` 
                        }}
                  >
                    {upperLast}
                  </span>
                </>
              ) : (
                <span className="font-medium bg-clip-text text-transparent"
                      style={{ 
                          // Compattō Theme Gradient
                          backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` 
                      }}
                >
                  {upperLast}
                </span>
              )}
            </h2>

            <p className="mt-4 text-lg max-w-3xl mx-auto" style={{ color: lightAccentColor }}>
              {upperContent?.subtitle}
            </p>
          </header>
        </div>

        {/* Marquee */}
        <div className="w-full overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee gap-x-6 w-max cursor-pointer hover:animate-pause">
            {featuredEvents?.map((event, index) => (
              <div key={index} className="flex-shrink-0 w-80">
                <EventCard imageUrl={`https://stapi.abhilashca.site${event.image.url}`} title={event.title} />
              </div>
            ))}
            {featuredEvents?.map((event, index) => (
              <div key={`dup-${index}`} className="flex-shrink-0 w-80">
                <EventCard imageUrl={`https://stapi.abhilashca.site${event.image.url}`} title={event.title} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- 3. Lower Content & Cards --- */}
      <div className='py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center'>
          <h2 className='text-4xl md:text-5xl font-extrabold leading-tight' style={{ color: darkTextColor }}>
            {!lowerSingle ? (
              <>
                {lowerFirst}{" "}
                <span className="font-medium bg-clip-text text-transparent"
                      style={{ 
                          // Compattō Theme Gradient
                          backgroundImage: `linear-gradient(to right, ${darkTextColor}, ${primaryColor})` 
                      }}
                >
                  {lowerLast}
                </span>
              </>
            ) : (
                <span className="font-medium bg-clip-text text-transparent"
                      style={{ 
                          // Compattō Theme Gradient
                          backgroundImage: `linear-gradient(to right, ${darkTextColor}, ${primaryColor})` 
                      }}
                >
                  {lowerLast}
                </span>
            )}
          </h2>

          <div className='mt-12 text-center'>
            <p className='leading-relaxed text-lg max-w-4xl mx-auto' style={{ color: lightAccentColor }}>
              {lowerContent?.subtitle}
            </p>

            <div className='grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-8 mt-12'>
              {lowerContentCard?.map((content) => (
                <div 
                  key={content.id} 
                  className='p-8 shadow-xl rounded-xl transition duration-300 hover:shadow-2xl min-w-full'
                  style={{ backgroundColor: cardBgColor, border: `1px solid ${borderColor}` }}
                >
                  <div className="flex justify-center mb-3">
                    {/* Icon Placeholder (If icons were used, they'd be styled here) */}
                  </div>
                  <h3 className={`font-bold text-2xl text-center mb-3 bg-clip-text text-transparent`}
                      style={{ 
                          // Compattō Theme Gradient for Card Titles
                          backgroundImage: `linear-gradient(to right, ${darkTextColor}, ${primaryColor})` 
                      }}
                  >
                    {content.title}
                  </h3>
                  <p className='text-center leading-relaxed' style={{ color: lightAccentColor }}>{content.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>


      {/* --- 4. Appointment Section (Image Grid + Text) --- */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20'>
        <div className='grid grid-cols-1 xl:grid-cols-2 gap-8 items-center'>

          {/* Image Grid */}
          <div className="grid grid-cols-2 grid-rows-2 gap-4 h-full">
            {images[0] && (
              <div className="row-span-2">
                <img
                  src={`https://stapi.abhilashca.site${images[0].url}`}
                  alt={images[0].alternativeText || "Image 1"}
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
              </div>
            )}
            {images[1] && (
              <div>
                <img
                  src={`https://stapi.abhilashca.site${images[1].url}`}
                  alt={images[1].alternativeText || "Image 2"}
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
              </div>
            )}
            {images[2] && (
              <div>
                <img
                  src={`https://stapi.abhilashca.site${images[2].url}`}
                  alt={images[2].alternativeText || "Image 3"}
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
              </div>
            )}
          </div>

          {/* Text Content */}
          <div className='lg:pl-8'>
            <p className='text-sm font-semibold mb-2 uppercase tracking-widest' style={{ color: primaryColor }}>{appointmentSection?.category}</p>
            <h2 className='text-4xl md:text-5xl font-extrabold leading-tight mb-6' style={{ color: darkTextColor }}>
              {appointmentSection?.title}
            </h2>
            {appointmentSection?.description?.split("\n").map((para, index) => (
              <p
                key={index}
                className={`leading-relaxed ${index === 0 ? "mb-4" : "mb-8"}`}
                style={{ color: lightAccentColor }}
              >
                {para}
              </p>
            ))}
            <Button 
              onClick={() => navigate('/contact')} 
              className="px-6 py-2 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg"
              style={{ backgroundColor: primaryColor }}
            >
              MAKE AN APPOINTMENT &rarr;
            </Button>

            <div className="mt-8">
              <img src="https://placehold.co/100x60/f0f0f0/888888?text=Rings" alt="Wedding Rings" className="h-16 opacity-0" />
            </div>
          </div>
        </div>
      </div>

      {/* --- 5. Service Video --- */}
      <div className='p-4 sm:p-4 lg:p-4'>
        <div className='relative h-[300px] md:h-[450px] lg:h-[600px] w-full max-w-6xl mx-auto mt-4 p-4'>
          <video
            autoPlay
            muted
            loop
            className="w-full h-full object-cover rounded-xl shadow-2xl"
            poster={
              serviceVideo?.thumbnail?.url
                ? `https://stapi.abhilashca.site${serviceVideo.thumbnail.url}`
                : ""
            }
          >
            {serviceVideo?.video?.url && (
              <source
                src={`https://stapi.abhilashca.site${serviceVideo.video.url}`}
                type="video/mp4"
              />
            )}
          </video>
        </div>
      </div>

      {/* --- 6. Bottom Content & Service Cards --- */}
      <div className='max-w-7xl mx-auto mt-20 p-4 text-center'>
        <h2 className='text-4xl md:text-5xl font-extrabold leading-tight' style={{ color: darkTextColor }}>
          {!bottomSingle ? (
            <>
              {bottomFirst}{" "}
              <span className="font-medium bg-clip-text text-transparent"
                    style={{ 
                        // Compattō Theme Gradient
                        backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` 
                    }}
              >
                {bottomLast}
              </span>
            </>
          ) : (
            <span className="font-medium bg-clip-text text-transparent"
                  style={{ 
                      // Compattō Theme Gradient
                      backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` 
                  }}
            >
              {bottomLast}
            </span>
          )}
        </h2>
        <p className='text-lg mt-4 max-w-4xl mx-auto mb-12' style={{ color: lightAccentColor }}>
          {BottomContent?.subtitle}
        </p>
      </div>

      <div className='max-w-7xl mx-auto p-4 text-center'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {BottomCard?.map((card) => (
            <ServiceCard
              key={card.id}
              title={card?.title}
              imageUrl={`https://stapi.abhilashca.site${card.image.url}`}
            />))}
        </div>

        <button 
          onClick={() => navigate('/gallery')} 
          className="mt-12 px-8 py-3 border-2 font-semibold rounded-full transition-all duration-300 hover:text-white shadow-lg"
          style={{ 
              backgroundColor: cardBgColor, 
              borderColor: primaryColor, 
              color: primaryColor,
              // Compattō Hover Style
              hover: { backgroundColor: primaryColor, color: cardBgColor } 
          }}
        >
          SEE MORE SERVICES
        </button>
      </div>


      {/* --- 7. About Us Section (Styled US Text) --- */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20'>
        <div className='sm:grid grid-cols-1 xl:grid-cols-2 gap-4 hidden '>
          <div className='relative flex items-start h-[300px]'>

            {/* --- 'About' Text --- */}
            <h1
              className='text-5xl absolute top-0 left-0 z-10 bg-clip-text text-transparent font-medium'
              style={{ 
                  writingMode: 'horizontal-tb',
                  // Compattō Theme Gradient
                  backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` 
              }}
            >
              About
            </h1>

            <div className="flex absolute top-0 left-10 z-10">

              {/* --- U Text Layering --- */}
              <div className="relative w-[300px] overflow-hidden ml-[-5px]">
                {/* 1. Base Layer (The large, light beige outline/shadow) */}
                <span
                  className="block text-[300px] font-extrabold leading-none tracking-tighter"
                  style={{
                    color: borderColor, // Use borderColor for the soft shadow
                    opacity: 0.8,
                    transform: 'translate(10px, 10px)', // Offset for 3D effect
                    display: 'inline-block',
                    userSelect: 'none',
                  }}
                >
                  U
                </span>
                {/* 2. Image-Filled Layer (Dark city lights, on top) */}
                <span
                  className="absolute inset-0 text-[300px] font-extrabold leading-none tracking-tighter"
                  style={{
                    backgroundImage: `url('https://images.pexels.com/photos/29925925/pexels-photo-29925925.jpeg?_gl=1*15coy4e*_ga*MTIyMTc0MTQyNy4xNzYxMjE4NjY0*_ga_8JE65Q40S6*czE3NjMzNTIzMDYkbzEwJGcxJHQxNzYzMzUyMzQ2JGoyMCRsMCRoMA.')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    WebkitTextStroke: `1px ${darkTextColor}`, // Thin stroke for definition
                    zIndex: 30,
                    userSelect: 'none',
                  }}
                >
                  U
                </span>
              </div>

              {/* --- S Text Layering --- */}
              <div className="relative w-[300px] overflow-hidden ml-[-50px]">
                {/* 1. Base Layer (The large, light beige outline/shadow) */}
                <span
                  className="block text-[300px] font-extrabold leading-none tracking-tighter"
                  style={{
                    color: borderColor,
                    opacity: 1.8,
                    transform: 'translate(10px, 10px)',
                    display: 'inline-block',
                    userSelect: 'none',
                  }}
                >
                  S
                </span>
                {/* 2. Image-Filled Layer (Dark city lights, on top) */}
                <span
                  className="absolute inset-0 text-[300px] font-extrabold leading-none tracking-tighter"
                  style={{
                    backgroundImage: `url('https://images.pexels.com/photos/29925925/pexels-photo-29925925.jpeg?_gl=1*15coy4e*_ga*MTIyMTc0MTQyNy4xNzYxMjE4NjY0*_ga_8JE65Q40S6*czE3NjMzNTIzMDYkbzEwJGcxJHQxNzYzMzUyMzQ2JGoyMCRsMCRoMA.')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    WebkitTextStroke: `1px ${darkTextColor}`,
                    zIndex: 30,
                    userSelect: 'none',
                  }}
                >
                  S
                </span>
              </div>
            </div>
          </div>

          <div className='space-y-6 lg:pt-10'>
            {aboutUs?.aboutUsDescription?.split("\n").map((para, index) => (
              <p
                key={index}
                className={`leading-relaxed ${index === 0 ? "mb-4" : "mb-8"}`}
                style={{ color: lightAccentColor }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* --- 8. Bottom Banner --- */}
      <div className="my-16 ">
        {bottombanner && (
          <div
            className="relative py-24 text-center bg-cover bg-center"
            style={{
              backgroundImage: `url('https://stapi.abhilashca.site${bottombanner?.image?.url}')`
            }}
          >
            <div className="absolute inset-0 bg-black/50"></div> {/* Dark overlay */}
            <div className="relative z-10 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white">
                {bottombanner?.title}
              </h2>
              <Button
                onClick={() => navigate('/hire')}
                className='font-semibold hover:bg-[#edd8c5]  bg-[#E5E0DA]'
              
              >
                Check Our Products →
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Services;