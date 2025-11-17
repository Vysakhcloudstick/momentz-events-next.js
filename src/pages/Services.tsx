import React, { useState, useEffect } from 'react';
import { Heart, ChevronLeft, ChevronRight, Zap, Ticket, Users, BarChart2, Briefcase, Calendar, Star, Package, ShieldCheck, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchAboutUs, fetchAppointmentSection, fetchBottomBanner, fetchBottomContent, fetchBottomContentCards, fetchfeaturedEvent, fetchHeroVideo, fetchlowerContent, fetchlowerContentCards, fetchServiceVideo, fetchupperContent } from '@/redux/slice/serviceSlice';


const EventCard = ({ imageUrl, title }) => (
  <div className="relative rounded-xl   transition-shadow duration-300 w-full bg-gray-50 transform hover:-translate-y-1">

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
  <div className="relative group overflow-hidden rounded-xl shadow-xl transition-all duration-500 bg-white">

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


  console.log("lowerContent", lowerContent)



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








  console.log("upperContent", upperContent)




  const { firstPart: upperFirst, lastWord: upperLast, isSingleWord: upperSingle } = splitTitle(upperContent?.title);


  const { firstPart: lowerFirst, lastWord: lowerLast, isSingleWord: lowerSingle } = splitTitle(lowerContent?.title);

  const { firstPart: bottomFirst, lastWord: bottomLast, isSingleWord: bottomSingle } = splitTitle(BottomContent?.title);



  const images = appointmentSection?.images || [];

  return (


    <div className="font-sans overflow-x-hidden bg-gray-50">

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster={
              heroVideo?.thumbnail?.url
                ? `https://localhost:1334${heroVideo.thumbnail.url}`
                : ""
            }
          >
            {heroVideo?.heroVedioServicePage?.url && (
              <source
                src={`https://localhost:1334${heroVideo.heroVedioServicePage.url}`}
                type="video/mp4"
              />
            )}
          </video>

          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 text-white leading-[0.9] tracking-tight">
            <span className="block font-bold text-6xl md:text-8xl lg:text-9xl bg-gradient-to-r from-primary via-white  bg-clip-text text-transparent mt-4">
              Momentz
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Luxury event planning, resource provision, and management.
          </p>
        </div>
      </section>


      <div className='py-20 lg:py-10'>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12 lg:mb-16">
            <h2 className='text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight'>
              {!upperSingle ? (
                <>
                  {upperFirst}{" "}
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
                    {upperLast}
                  </span>
                </>
              ) : (
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
                  {upperLast}
                </span>
              )}
            </h2>



            <p className="mt-4 text-lg text-gray-500 max-w-3xl mx-auto">
              {upperContent?.subtitle}
            </p>
          </header>
        </div>

        <div className="w-full overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee gap-x-6 w-max cursor-pointer hover:animate-pause">


            {featuredEvents?.map((event, index) => (
              <div key={index} className="flex-shrink-0 w-80">
                <EventCard imageUrl={`https://localhost:1334${event.image.url}`} title={event.title} />
              </div>
            ))}


            {featuredEvents?.map((event, index) => (
              <div key={`dup-${index}`} className="flex-shrink-0 w-80">
                <EventCard imageUrl={`https://localhost:1334${event.image.url}`} title={event.title} />
              </div>
            ))}
          </div>
        </div>


        <div className=' m-16 text-center '>
          <h2 className='text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight'>
            {!lowerSingle ? (
              <>
                {lowerFirst}{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
                  {lowerLast}
                </span>
              </>
            ) : (
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
                {lowerLast}
              </span>
            )}
          </h2>

          <div className='mt-12 text-center max-w-7xl mx-auto'>
            <p className='text-gray-600 leading-relaxed text-lg'>
              {lowerContent?.subtitle}
            </p>

            <div className='grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3  gap-8 mt-12'>
              {lowerContentCard?.map((content) => (
                <div key={content.id} className='p-8 shadow-xl rounded-xl bg-white transition duration-300 hover:shadow-2xl min-w-full'>
                  <div className="flex justify-center mb-3">

                  </div>
                  <h3 className={`bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-bold text-2xl text-center mb-3`}>{content.title}</h3>
                  <p className='text-gray-600 text-center leading-relaxed'>{content.subtitle}</p>
                </div>
              ))}
            </div>
          </div>


          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20'>
            <div className='grid grid-cols-1 xl:grid-cols-2 gap-8 items-center'>

              <div className="grid grid-cols-2 grid-rows-2 gap-4 h-full">


                {images[0] && (
                  <div className="row-span-2">
                    <img
                      src={`https://localhost:1334${images[0].url}`}
                      alt={images[0].alternativeText || "Image 1"}
                      className="w-full h-full object-cover rounded-xl shadow-lg"
                    />
                  </div>
                )}


                {images[1] && (
                  <div>
                    <img
                      src={`https://localhost:1334${images[1].url}`}
                      alt={images[1].alternativeText || "Image 2"}
                      className="w-full h-48 object-cover rounded-xl shadow-lg"
                    />
                  </div>
                )}


                {images[2] && (
                  <div>
                    <img
                      src={`https://localhost:1334${images[2].url}`}
                      alt={images[2].alternativeText || "Image 3"}
                      className="w-full h-48 object-cover rounded-xl shadow-lg"
                    />
                  </div>
                )}

              </div>



              <div className='lg:pl-8'>
                <p className='text-sm  font-semibold text-primary mb-2 uppercase tracking-widest'>{appointmentSection?.category}</p>
                <h2 className='text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6'>
                  {appointmentSection?.title}
                </h2>
                {appointmentSection?.description?.split("\n").map((para, index) => (
                  <p
                    key={index}
                    className={`text-gray-600 leading-relaxed ${index === 0 ? "mb-4" : "mb-8"}`}
                  >
                    {para}
                  </p>
                ))}
                <Button onClick={() => navigate('/contact')} className="px-6 py-2 bg-primary text-white font-semibold rounded-lg transition-all duration-300 shadow-lg">
                  MAKE AN APPOINTMENT &rarr;
                </Button>

                <div className="mt-8">
                  <img src="https://placehold.co/100x60/f0f0f0/888888?text=Rings" alt="Wedding Rings" className="h-16 opacity-0" />
                </div>
              </div>
            </div>
          </div>




          <div className='p-4 sm:p-4 lg:p-4'>
            <div className='relative h-[300px] md:h-[450px] lg:h-[600px] w-full max-w-6xl mx-auto mt-4 p-4'>
              <video
                autoPlay
                muted
                loop
                className="w-full h-full object-cover rounded-xl shadow-2xl"
                poster={
                  serviceVideo?.thumbnail?.url
                    ? `https://localhost:1334${serviceVideo.thumbnail.url}`
                    : ""
                }
              >
                {serviceVideo?.video?.url && (
                  <source
                    src={`https://localhost:1334${serviceVideo.video.url}`}
                    type="video/mp4"
                  />
                )}
              </video>
            </div>


            <div className='max-w-7xl mx-auto mt-20 p-4 text-center'>
              <h2 className='text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight'>
                {!bottomSingle ? (
                  <>
                    {bottomFirst}{" "}
                    <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
                      {bottomLast}
                    </span>
                  </>
                ) : (
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
                    {bottomLast}
                  </span>
                )}
              </h2>
              <p className='text-lg text-gray-600 mt-4 max-w-4xl mx-auto mb-12'>
                {BottomContent?.subtitle}
              </p>


            </div>


            <div className='max-w-7xl mx-auto p-4 text-center'>



              <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>

                {BottomCard?.map((card) => (
                  <ServiceCard
                    title={card?.title}
                    imageUrl={`https://localhost:1334${card.image.url}`}
                  />))}

              </div>

              <button onClick={() => navigate('/gallery')} className="mt-12 px-8 py-3 bg-white border-2 border-primary text-primary font-semibold rounded-full transition-all duration-300 hover:bg-primary hover:text-white shadow-lg">
                SEE MORE SERVICES
              </button>
            </div>


          </div>



          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:py-20'>
            <div className='sm:grid grid-cols-1 xl:grid-cols-2 gap-4 hidden '>


              <div className='relative flex items-start h-[300px]'>

                {/* --- 'About' Text (Reverted to original position) --- */}
                <h1
                  className='text-5xl absolute top-0 left-0 z-10 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium'
                  style={{ writingMode: 'horizontal-tb' }}
                >
                  About
                </h1>


                <div className="flex absolute top-0 left-10 z-10">

                  {/* --- U Text Layering: 3D Shadow and Image Fill --- */}
                  <div className="relative w-[300px] overflow-hidden ml-[-5px]">

                    {/* 1. Base Layer (The large, light beige outline/shadow) */}
                    <span
                      className="block text-[300px] font-extrabold leading-none tracking-tighter"
                      style={{
                        color: '#F8E3CF', // Light beige color for the shadow effect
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
                        WebkitTextStroke: '1px black', // Thin stroke for definition
                        zIndex: 30,
                        userSelect: 'none',
                      }}
                    >
                      U
                    </span>
                  </div>


                  {/* --- S Text Layering: 3D Shadow and Image Fill --- */}
                  <div className="relative w-[300px] overflow-hidden ml-[-50px]">

                    {/* 1. Base Layer (The large, light beige outline/shadow) */}
                    <span
                      className="block text-[300px] font-extrabold leading-none tracking-tighter"
                      style={{
                        color: '#F8E3CF',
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
                        WebkitTextStroke: '1px black',
                        zIndex: 30,
                        userSelect: 'none',
                      }}
                    >
                      S
                    </span>
                  </div>
                </div>
              </div>


              <div className='text-gray-700 space-y-6 lg:pt-10'>
                {aboutUs?.aboutUsDescription?.split("\n").map((para, index) => (
                  <p
                    key={index}
                    className={`text-gray-600 leading-relaxed ${index === 0 ? "mb-4" : "mb-8"}`}
                  >
                    {para}
                  </p>
                ))}


              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="my-16 ">
        {bottombanner && (
          <div
            className="relative py-24 text-center bg-cover bg-center"
            style={{
              backgroundImage: `url('https://localhost:1334${bottombanner?.image?.url}')`
            }}
          >
            <div className="absolute inset-0 bg-gray-600 opacity-50"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-10">
                {bottombanner?.title}
              </h2>
              <Button
                onClick={() => navigate('/hire')}
                className='bg-white'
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
