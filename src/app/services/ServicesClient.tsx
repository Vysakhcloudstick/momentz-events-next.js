"use client";
import { strapiUrl } from "@/lib/utils";
import React, { useEffect } from 'react';
import { MapPin, Phone, Mail, ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchServicePage } from '@/redux/slice/serviceSlice';


const primaryColor = '#BB9D77'; 
const darkTextColor = '#3A332C'; 
const lightAccentColor = '#8C8681'; 
const canvasColor = '#F5F2ED'; 
const cardBgColor = '#FFFFFF'; 
const borderColor = '#E5E0DA'; 

const EventCard = ({ imageUrl, title }: { imageUrl: string; title: string }) => (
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
      <h3 className="text-sm font-sans text-white leading-tight" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
        {title}
      </h3>
    </div>
  </div>
);

const ServiceCard = ({ title, imageUrl }: { title: string; imageUrl: string }) => (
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
      <h4 className='text-lg font-sans mb-1 text-white'>{title}</h4>
    </div>
  </div>
);

const ServicesClient = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { data } = useAppSelector((state) => state.service)

  useEffect(() => {
    dispatch(fetchServicePage())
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

  const heroSection = data?.heroSection
  const sliderSection = data?.sliderSection
  const cardsSection = data?.CardsSection

  const { firstPart: upperFirst, lastWord: upperLast, isSingleWord: upperSingle } = splitTitle(sliderSection?.title);
  const { firstPart: lowerFirst, lastWord: lowerLast, isSingleWord: lowerSingle } = splitTitle(cardsSection?.title);
  const { firstPart: bottomFirst, lastWord: bottomLast, isSingleWord: bottomSingle } = splitTitle(cardsSection?.excellenceSection?.title);

  const images = cardsSection?.appointment?.Images || [];

  return (
    <div className="font-sans overflow-x-hidden" style={{ backgroundColor: canvasColor }}>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#ede2d1]">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            {heroSection?.video?.url && (
              <source
                src={strapiUrl(heroSection.video.url)}
                type="video/mp4"
              />
            )}
          </video>
          <div className="absolute inset-0 bg-black/60" /> 
        </div>

        <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-2 text-white  tracking-tight">
            <span className="block  text-6xl md:text-8xl lg:text-9xl bg-clip-text text-transparent mt-4  pb-4 font-dancing"
                  style={{ 
                      backgroundImage: `linear-gradient(to right, ${primaryColor}, #FFFFFF)` 
                  }}
            >
              Momentz
            </span>
          </h1>
          <p className="text-lg md:text-lg text-white/90 mb-12 max-w-2xl mx-auto font-sans  leading-relaxed ">
            Luxury event planning, resource provision, and management.
          </p>
        </div>
      </section>

      <div className='py-10 sm:py-20 lg:pt-20 lg:pb-10'>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12 lg:mb-16">
            <h2 className='text-3xl md:text-4xl font-sans leading-tight' style={{ color: darkTextColor }}>
              {!upperSingle ? (
                <>
                  {upperFirst}{" "}
                  <span className="font-sans bg-clip-text text-transparent"
                        style={{ 
                            backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` 
                        }}
                  >
                    {upperLast}
                  </span>
                </>
              ) : (
                <span className="font-sans bg-clip-text text-transparent"
                      style={{ 
                          backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` 
                      }}
                >
                  {upperLast}
                </span>
              )}
            </h2>

            <p className="mt-2 sm:mt-4 text-lg max-w-3xl mx-auto" style={{ color: lightAccentColor }}>
              {sliderSection?.subtitle}
            </p>
          </header>
        </div>

        <div className="w-full overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee gap-x-6 w-max cursor-pointer hover:animate-pause">
            {sliderSection?.sliderCards?.filter((card) => card.Image?.url).map((card, index) => (
              <div key={index} className="flex-shrink-0 w-80">
                <EventCard imageUrl={strapiUrl(card.Image.url)} title={card.title} />
              </div>
            ))}
            {sliderSection?.sliderCards?.filter((card) => card.Image?.url).map((card, index) => (
              <div key={`dup-${index}`} className="flex-shrink-0 w-80">
                <EventCard imageUrl={strapiUrl(card.Image.url)} title={card.title} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='py-4 sm:py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center'>
          <h2 className='text-3xl md:text-4xl font-sans leading-tight' style={{ color: darkTextColor }}>
            {!lowerSingle ? (
              <>
                {lowerFirst}{" "}
                <span className="font-sans bg-clip-text text-transparent"
                      style={{ 
                          backgroundImage: `linear-gradient(to right, ${darkTextColor}, ${primaryColor})` 
                      }}
                >
                  {lowerLast}
                </span>
              </>
            ) : (
                <span className="font-sans bg-clip-text text-transparent"
                      style={{ 
                          backgroundImage: `linear-gradient(to right, ${darkTextColor}, ${primaryColor})` 
                      }}
                >
                  {lowerLast}
                </span>
            )}
          </h2>

          <div className=' mt-4 sm:mt-12 text-center'>
            <p className='leading-relaxed text-lg max-w-4xl mx-auto' style={{ color: lightAccentColor }}>
              {cardsSection?.subtitle}
            </p>

            <div className='grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-8 mt-12'>
              {cardsSection?.cards?.map((content) => (
                <div 
                  key={content.id} 
                  className='p-8 shadow-xl rounded-xl transition duration-300 hover:shadow-2xl min-w-full'
                  style={{ backgroundColor: cardBgColor, border: `1px solid ${borderColor}` }}
                >
                  <div className="flex justify-center mb-3">
                  </div>
                  <h3 className={`font-sans text-2xl text-center mb-3 bg-clip-text text-transparent`}
                      style={{ 
                          backgroundImage: `linear-gradient(to right, ${darkTextColor}, ${primaryColor})` 
                      }}
                  >
                    {content.title}
                  </h3>
                  <p className='text-center leading-relaxed font-sans ' style={{ color: lightAccentColor }}>{content.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>


      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-14 sm:py-20'>
        <div className='grid grid-cols-1 xl:grid-cols-2 gap-8 items-center'>

          <div className="grid grid-cols-2 grid-rows-2 gap-4 h-full">
            {images[0] && (
              <div className="row-span-2">
                <img
                  src={strapiUrl(images[0].url)}
                  alt="Event styling by Momentz Events, Brisbane"
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
              </div>
            )}
            {images[1] && (
              <div>
                <img
                  src={strapiUrl(images[1].url)}
                  alt="Decoration hire setup by Momentz Events, Brisbane"
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
              </div>
            )}
            {images[2] && (
              <div>
                <img
                  src={strapiUrl(images[2].url)}
                  alt="Styled event backdrop by Momentz Events, Brisbane"
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
              </div>
            )}
          </div>

          <div className='lg:pl-8'>
            <p className='text-sm font-sans mb-2 uppercase tracking-widest' style={{ color: primaryColor }}>{cardsSection?.appointment?.category}</p>
            <h2 className='text-3xl md:text-4xl font-sans leading-tight mb-6' style={{ color: darkTextColor }}>
              {cardsSection?.appointment?.title}
            </h2>
            {cardsSection?.appointment?.description?.split("\n")?.map((para, index) => (
              <p
                key={index}
                className={`leading-relaxed ${index === 0 ? "mb-4" : "mb-8"}`}
                style={{ color: lightAccentColor }}
              >
                {para}
              </p>
            ))}
            <Button 
              onClick={() => router.push('/contact')} 
              className="px-6 py-2 text-white font-sans rounded-lg transition-all duration-300 shadow-lg"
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

      <div className='sm:p-4 lg:p-4'>
        <div className='relative h-[300px] md:h-[450px] lg:h-[600px] w-full max-w-6xl mx-auto sm:mt-4 p-4'>
          <video
            autoPlay
            muted
            playsInline
            loop
            className="w-full h-full object-cover rounded-xl shadow-2xl"
          >
            {cardsSection?.ServicePageVideo?.url && (
              <source
                src={strapiUrl(cardsSection.ServicePageVideo.url)}
                type="video/mp4"
              />
            )}
          </video>
        </div>
      </div>

      <div className='max-w-7xl mx-auto mt-6 sm:mt-20 p-4 text-center'>
        <h2 className='text-3xl md:text-4xl font-sans leading-tight' style={{ color: darkTextColor }}>
          {!bottomSingle ? (
            <>
              {bottomFirst}{" "}
              <span className="font-sans bg-clip-text text-transparent"
                    style={{ 
                       
                        backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` 
                    }}
              >
                {bottomLast}
              </span>
            </>
          ) : (
            <span className="font-sans bg-clip-text text-transparent"
                  style={{ 
                      
                      backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` 
                  }}
            >
              {bottomLast}
            </span>
          )}
        </h2>
        <p className='text-lg mt-4 max-w-4xl mx-auto mb-12' style={{ color: lightAccentColor }}>
          {cardsSection?.excellenceSection?.subtitle}
        </p>
      </div>

      <div className='max-w-7xl mx-auto p-4 text-center '>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {cardsSection?.excellenceSection?.excellenceCards?.filter((card) => card.image?.url).map((card) => (
            <ServiceCard
              key={card.id}
              title={card?.title}
              imageUrl={strapiUrl(card.image.url)}
            />))}
        </div>

        <button 
          onClick={() => router.push('/gallery')} 
          className="mt-12 px-8 py-3 border-2 font-sans rounded-full transition-all duration-300 hover:text-white shadow-lg"
          style={{ 
              backgroundColor: cardBgColor, 
              borderColor: primaryColor, 
              color: primaryColor,
              
          }}
        >
          SEE MORE SERVICES
        </button>
      </div>


     
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 sm:py-20 font-sans'>
        <div className='sm:grid grid-cols-1 xl:grid-cols-2 gap-4 hidden '>
          <div className='relative flex items-start h-[300px]'>

           
            <h1
              className='text-5xl absolute top-0 left-0 z-10 bg-clip-text text-transparent font-sans'
              style={{ 
                  writingMode: 'horizontal-tb',
                  backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` 
              }}
            >
              About
            </h1>

            <div className="flex absolute top-0 left-10 z-10">

              <div className="relative w-[300px] overflow-hidden ml-[-5px]">
                <span
                  className="block text-[300px] font-sans leading-none tracking-tighter"
                  style={{
                    color: borderColor, 
                    opacity: 0.8,
                    transform: 'translate(10px, 10px)', 
                    display: 'inline-block',
                    userSelect: 'none',
                  }}
                >
                  U
                </span>
               
                <span
                  className="absolute inset-0 text-[300px] font-sans leading-none tracking-tighter"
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
                  U
                </span>
              </div>

              
              <div className="relative w-[300px] overflow-hidden ml-[-50px]">
              
                <span
                  className="block text-[300px] font-sans leading-none tracking-tighter"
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
               
                <span
                  className="absolute inset-0 text-[300px] font-sans leading-none tracking-tighter"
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

          <div className='space-y-6 lg:pt-10 '>
            {cardsSection?.aboutUs?.description?.split("\n")?.map((para, index) => (
              <p
                key={index}
                className={`leading-relaxed  ${index === 0 ? "mb-4" : "mb-8"}`}
                style={{ color: lightAccentColor }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>

   
      <div className="my-16 ">
        {cardsSection?.footerBanner && (
          <div
            className="relative py-24 text-center bg-cover bg-center"
            style={{
              backgroundImage: `url('https://strapi.momentzevents.com.au${cardsSection.footerBanner?.image?.url}')`
            }}
          >
            <div className="absolute inset-0 bg-black/50"></div> 
            <div className="relative z-10 text-white">
              <h2 className="text-3xl md:text-4xl font-dancing mb-10 text-white">
                {cardsSection?.footerBanner?.title}
              </h2>
              <Button
                onClick={() => router.push('/hire')}
                className='font-sans hover:bg-[#edd8c5]  bg-[#E5E0DA]'
              
              >
                Check Our Products →
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-sans mb-4" style={{ color: darkTextColor }}>
            Frequently Asked <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(to right, ${primaryColor}, ${darkTextColor})` }}>Questions</span>
          </h2>
          <p className="text-md" style={{ color: lightAccentColor }}>
            Everything you need to know about our services and process.
          </p>
        </div>
        
        <div className="w-full max-w-3xl mx-auto">
          {cardsSection?.FAQ?.map((faq: any, index: number) => (
            <details
              key={faq.id || index}
              className="group border-b"
              style={{ borderColor: borderColor }}
            >
              <summary
                className="flex cursor-pointer list-none items-center justify-between py-4 font-sans text-md text-left font-medium [&::-webkit-details-marker]:hidden"
                style={{ color: darkTextColor }}
              >
                {faq.question}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="pb-4 font-sans leading-relaxed text-sm text-left" style={{ color: lightAccentColor }}>
                {faq.Answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServicesClient;
