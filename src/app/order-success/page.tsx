"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Home, Mail, Phone, Calendar as CalendarIcon, Clock, Truck } from "lucide-react";
import { fetchFooterBusinessHour } from "@/redux/slice/footerSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import { fetchOrderAssitanceData, fetchOrderReferenceCard, fetchwhatHappensNextCard } from "@/redux/slice/orderSuccessSlice";

const primaryColor = '#BB9D77'; 
const darkTextColor = '#3A332C'; 
const lightAccentColor = '#8C8681'; 
const canvasColor = '#F5F2ED'; 
const cardBgColor = '#FFFFFF'; 
const borderColor = '#E5E0DA'; 

const successIconColor = '#10B981'; 
const successTextColor = '#059669'; 

const step1MainColor = '#3B82F6'; 
const step1BgColor = '#EFF6FF'; 
const step2MainColor = '#F97316'; 
const step2BgColor = '#FFF7ED'; 
const step3MainColor = '#10B981'; 
const step3BgColor = '#ECFDF5'; 

const OrderSuccess = () => {

  const dispatch =useAppDispatch()
  const searchParams = useSearchParams()
  const router= useRouter()
  
  const orderReferenceId = searchParams?.get('refid') || 'N/A-0000'; 

  const {footerbusinessHourData}=useAppSelector((state)=>state.footer)
  const {orderAssitanceCardData, whatHappensNextSectionData}=useAppSelector((state)=>state.order)
  
  useEffect(()=>{
    dispatch(fetchFooterBusinessHour())
    dispatch(fetchOrderAssitanceData())
    dispatch(fetchOrderReferenceCard())
    dispatch(fetchwhatHappensNextCard())
  },[dispatch])

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: canvasColor }}>
      <div className="max-w-4xl mx-auto px-6 py-12">
        
        <div className="text-center mb-12">
          <div className="mb-8">
           
            <div 
              className="rounded-2xl p-8 mb-8 shadow-lg"
              style={{ 
                backgroundColor: cardBgColor, 
                border: `2px solid ${successIconColor}`,
              }}
            >
              <h1 className="text-4xl md:text-5xl font-sans mb-6" style={{ color: darkTextColor }}>
                Thank You!
              </h1>
              <div className="flex items-center justify-center gap-2 my-4">
                <h2 className="text-xl font-sans" style={{ color: successTextColor }}>
                Your Order Has Been Successfully Placed
              </h2>
              <CheckCircle 
              className="h-5 w-5 animate-pulse" 
              style={{ color: successIconColor }} 
            />
              </div>
              <p className="text-lg max-w-3xl mx-auto leading-relaxed font-sans" style={{ color: lightAccentColor }}>
                We're thrilled to be part of your special event! Your rental request has been successfully submitted, 
                and our team is already working to make your celebration unforgettable.
              </p>
            </div>
          </div>
        </div>

        {/* What Happens Next Card - Uses primaryColor for header, distinct colors for steps */}
        <Card 
          className="shadow-xl mb-8"
          style={{ 
            backgroundColor: cardBgColor, 
            border: `1px solid ${borderColor}` 
          }}
        >
          <CardHeader 
            className="rounded-t-xl"
            style={{ 
              backgroundColor: canvasColor,
              borderBottom: `1px solid ${borderColor}`
            }}
          >
            <CardTitle className="text-2xl font-sans flex items-center gap-3" style={{ color: darkTextColor }}>
              <CalendarIcon className="h-6 w-6" style={{ color: primaryColor }} />
              What Happens Next?
            </CardTitle>
            <p className="mt-2 font-sans" style={{ color: lightAccentColor }}>
              Here's what you can expect from our team in the coming days
            </p>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            
            {/* Step 1 - BLUE */}
            <div className="flex items-start gap-4 p-5 rounded-xl border-l-4" style={{ backgroundColor: step1BgColor, borderLeftColor: step1MainColor }}>
              <div 
                className="w-10 h-10 text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0 shadow-md"
                style={{ backgroundColor: step1MainColor }}
              >
                1
              </div>
              <div>
                <h3 className="font-sans mb-2 text-lg" style={{ color: darkTextColor }}>{whatHappensNextSectionData?.EmailConfirmation?.title || 'Email Confirmation'}</h3>
                <p style={{ color: lightAccentColor }}>
                  {whatHappensNextSectionData?.EmailConfirmation?.description || 'We will send you a detailed confirmation email shortly with all your order details and next steps.'}
                </p>
              </div>
            </div>

            {/* Step 2 - ORANGE */}
            <div className="flex items-start gap-4 p-5 rounded-xl border-l-4" style={{ backgroundColor: step2BgColor, borderLeftColor: step2MainColor }}>
              <div 
                className="w-10 h-10 text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0 shadow-md"
                style={{ backgroundColor: step2MainColor }}
              >
                2
              </div>
              <div>
                <h3 className="font-sans mb-2 text-lg" style={{ color: darkTextColor }}>{whatHappensNextSectionData?.PersonalConsultation?.title || 'Personal Consultation'}</h3>
                <p style={{ color: lightAccentColor }}>
                  {whatHappensNextSectionData?.PersonalConsultation?.description || 'Our dedicated events team will contact you within 24 hours to discuss delivery, setup logistics, and confirm your event details.'}
                </p>
              </div>
            </div>

            {/* Step 3 - GREEN */}
            <div className="flex items-start gap-4 p-5 rounded-xl border-l-4" style={{ backgroundColor: step3BgColor, borderLeftColor: step3MainColor }}>
              <div 
                className="w-10 h-10 text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0 shadow-md"
                style={{ backgroundColor: step3MainColor }}
              >
                3
              </div>
              <div>
                <h3 className="font-sans mb-2 text-lg" style={{ color: darkTextColor }}>{whatHappensNextSectionData?.DeliverySetup?.title || 'Delivery & Setup'}</h3>
                <p style={{ color: lightAccentColor }}>
                  {whatHappensNextSectionData?.DeliverySetup?.description || 'Your beautiful items will be delivered and set up on your specified date, ensuring everything is perfect for your celebration.'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Need Assistance Card - Uses primaryColor Accents */}
        <Card 
          className="shadow-md mb-8"
          style={{ 
            backgroundColor: cardBgColor, 
            border: `1px solid ${borderColor}` 
          }}
        >
          <CardHeader>
            <CardTitle className="text-xl font-sans flex items-center gap-2" style={{ color: darkTextColor }}>
              <Phone className="h-5 w-5" style={{ color: primaryColor }} />
              Need Immediate Assistance?
            </CardTitle>
            <p  className='font-sans' style={{ color: lightAccentColor }}>
              Our customer service team is here to help with any questions or changes to your order.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
              <Button 
                onClick={()=>router.push('/contact')} 
                variant="outline" 
                className="w-full flex items-center gap-2 transition-colors"
                style={{ 
                  borderColor: primaryColor, 
                  color: primaryColor,
                  backgroundColor: cardBgColor,
                 
                }}
              >
                <Mail className="h-4 w-4" />
                {orderAssitanceCardData?.sendMessage || 'Send us a message'}
              </Button>
           
              <Button 
                variant="outline" 
                className="w-full flex items-center gap-2 transition-colors hover:bg-transparent hover:text-[#BB9D77]"
               
              >
                <Phone className="h-4 w-4" />
                {orderAssitanceCardData?.call || 'Call us now'}
              </Button>
            </div>
            
            <div className="text-center pt-4 font-sans" style={{ borderTop: `1px dashed ${borderColor}` }}>
              <p className="text-sm mb-2" style={{ color: darkTextColor }}>
                <strong>Customer Service Hours:</strong>
              </p>
              <p className="text-sm whitespace-pre-line" style={{ color: lightAccentColor }}>
               {footerbusinessHourData?.businessHour}<br />
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Order Reference */}
        <Card 
          className="shadow-lg mb-8"
          style={{ 
            backgroundColor: canvasColor,
            border: `1px solid ${borderColor}` 
          }}
        >
          <CardContent className="p-6 text-center">
            <h3 className="font-sans mb-2" style={{ color: darkTextColor }}>Order Reference</h3>
            <p className="text-3xl  font-sans mb-2" style={{ color: primaryColor }}>
              #{orderReferenceId}
            </p>
            <p className="text-sm font-sans" style={{ color: lightAccentColor }}>
              Please save this reference number for your records
            </p>
          </CardContent>
        </Card>

        {/* Action Buttons - Uses primaryColor Accents */}
        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center font-sans">
            <Button 
              onClick={()=>router.push('/')} 
              size="lg" 
              className="text-white px-8 hover:opacity-90"
              style={{ backgroundColor: primaryColor }}
            >
              <Home className="h-5 w-5 mr-2" />
              Return to Home
            </Button>
            
            <Button 
              onClick={()=>router.push('/hire')} 
              size="lg" 
              variant="outline" 
              className="px-8 hover:bg-opacity-5 hover:bg-transparent hover:text-[#BB9D77]"
             
            >
              <Truck className="h-5 w-5 mr-2"  />
              Browse More Products
            </Button>
          </div>
          <p className="text-sm max-w-md mx-auto font-sans " style={{ color: lightAccentColor }}>
            Thank you for choosing Momentz Events. We look forward to making your event extraordinary!
          </p>
        </div>
      </div>
    </div>
  );
};

import React, { Suspense } from 'react';
const OrderSuccessPage = () => (
  <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
    <OrderSuccess />
  </Suspense>
);
export default OrderSuccessPage;