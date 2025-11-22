import { Link, useLocation, useNavigate, } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Home, Mail, Phone, Calendar as CalendarIcon, Clock, Truck } from "lucide-react";
import { fetchFooterBusinessHour } from "@/redux/slice/footerSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import { fetchOrderAssitanceData, fetchOrderReferenceCard, fetchwhatHappensNextCard } from "@/redux/slice/orderSuccessSlice";

// 🎨 Compattō Theme Colors
const primaryColor = '#BB9D77'; // Highlight/Button Color (Earthy Gold/Taupe)
const darkTextColor = '#3A332C'; // Main Text/Title (Dark Brown/Charcoal)
const lightAccentColor = '#8C8681'; // Secondary Text (Muted Gray/Stone)
const canvasColor = '#F5F2ED'; // Light Canvas/Background (Creamy Off-White)
const cardBgColor = '#FFFFFF'; // Card Background
const borderColor = '#E5E0DA'; // Subtle Border Color

// 🟢 Success Colors (for main confirmation banner)
const successIconColor = '#10B981'; // Emerald-500 for the icon/border
const successTextColor = '#059669'; // Emerald-600 for the subtitle text

// 🌈 Distinct Step Colors (Reverting to original Blue, Orange, Green for clarity)
const step1MainColor = '#3B82F6'; // Blue-500
const step1BgColor = '#EFF6FF'; // Blue-50
const step2MainColor = '#F97316'; // Orange-500
const step2BgColor = '#FFF7ED'; // Orange-50
const step3MainColor = '#10B981'; // Green-500 (Same as successIconColor)
const step3BgColor = '#ECFDF5'; // Green-50

const OrderSuccess = () => {

  const dispatch =useAppDispatch()
  const location: any = useLocation()
  const navigate= useNavigate()
  
  // Use a default reference ID if state is missing (for safety)
  const orderReferenceId = location.state?.refid || 'N/A-0000'; 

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
        
        {/* Thank You Message - Retains Green Success Theme */}
        <div className="text-center mb-12">
          <div className="mb-8">
            <CheckCircle 
              className="h-32 w-32 mx-auto mb-8 animate-pulse" 
              style={{ color: successIconColor }} 
            />
            <div 
              className="rounded-2xl p-8 mb-8 shadow-lg"
              style={{ 
                backgroundColor: cardBgColor, 
                border: `2px solid ${successIconColor}`,
              }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: darkTextColor }}>
                Thank You!
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold mb-4" style={{ color: successTextColor }}>
                Your Order Has Been Successfully Placed!
              </h2>
              <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: lightAccentColor }}>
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
            <CardTitle className="text-2xl font-semibold flex items-center gap-3" style={{ color: darkTextColor }}>
              <CalendarIcon className="h-6 w-6" style={{ color: primaryColor }} />
              What Happens Next?
            </CardTitle>
            <p className="mt-2" style={{ color: lightAccentColor }}>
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
                <h3 className="font-semibold mb-2 text-lg" style={{ color: darkTextColor }}>{whatHappensNextSectionData?.EmailConfirmation?.title || 'Email Confirmation'}</h3>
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
                <h3 className="font-semibold mb-2 text-lg" style={{ color: darkTextColor }}>{whatHappensNextSectionData?.PersonalConsultation?.title || 'Personal Consultation'}</h3>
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
                <h3 className="font-semibold mb-2 text-lg" style={{ color: darkTextColor }}>{whatHappensNextSectionData?.DeliverySetup?.title || 'Delivery & Setup'}</h3>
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
            <CardTitle className="text-xl font-semibold flex items-center gap-2" style={{ color: darkTextColor }}>
              <Phone className="h-5 w-5" style={{ color: primaryColor }} />
              Need Immediate Assistance?
            </CardTitle>
            <p style={{ color: lightAccentColor }}>
              Our customer service team is here to help with any questions or changes to your order.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button 
                onClick={()=>navigate('/contact')} 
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
                className="w-full flex items-center gap-2 transition-colors"
                style={{ 
                  borderColor: primaryColor, 
                  color: primaryColor,
                  backgroundColor: cardBgColor,
                 
                }}
              >
                <Phone className="h-4 w-4" />
                {orderAssitanceCardData?.call || 'Call us now'}
              </Button>
            </div>
            
            <div className="text-center pt-4" style={{ borderTop: `1px dashed ${borderColor}` }}>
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
            <h3 className="font-semibold mb-2" style={{ color: darkTextColor }}>Order Reference</h3>
            <p className="text-3xl font-mono font-bold mb-2" style={{ color: primaryColor }}>
              #{orderReferenceId}
            </p>
            <p className="text-sm" style={{ color: lightAccentColor }}>
              Please save this reference number for your records
            </p>
          </CardContent>
        </Card>

        {/* Action Buttons - Uses primaryColor Accents */}
        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={()=>navigate('/')} 
              size="lg" 
              className="text-white px-8 hover:opacity-90"
              style={{ backgroundColor: primaryColor }}
            >
              <Home className="h-5 w-5 mr-2" />
              Return to Home
            </Button>
            
            <Button 
              onClick={()=>navigate('/hire')} 
              size="lg" 
              variant="outline" 
              className="px-8 hover:bg-opacity-5"
              style={{ 
                borderColor: primaryColor,
                color: darkTextColor,
                backgroundColor: cardBgColor
              }}
            >
              <Truck className="h-5 w-5 mr-2" style={{ color: lightAccentColor }} />
              Browse More Products
            </Button>
          </div>
          <p className="text-sm max-w-md mx-auto" style={{ color: lightAccentColor }}>
            Thank you for choosing Momentz Events. We look forward to making your event extraordinary!
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;