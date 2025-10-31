import { Link, useLocation, useNavigate, } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Home, Mail, Phone, Calendar } from "lucide-react";
import { fetchFooterBusinessHour } from "@/redux/slice/footerSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import { fetchOrderAssitanceData, fetchOrderReferenceCard, fetchwhatHappensNextCard } from "@/redux/slice/orderSuccessSlice";




const OrderSuccess = () => {

  const dispatch =useAppDispatch()
  const location=useLocation()
  const navigate= useNavigate()
  console.log("generaterefk",location.state.refid)
  const {footerbusinessHourData}=useAppSelector((state)=>state.footer)
    const {orderAssitanceCardData, whatHappensNextSectionData}=useAppSelector((state)=>state.order)
  console.log("whapentNextcard",whatHappensNextSectionData)
  useEffect(()=>{
  dispatch(fetchFooterBusinessHour())
  dispatch(fetchOrderAssitanceData())
  dispatch(fetchOrderReferenceCard())
  dispatch(fetchwhatHappensNextCard())
  },[dispatch])

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Thank You Message */}
        <div className="text-center mb-12">
          <div className="mb-8">
            <CheckCircle className="h-32 w-32 mx-auto text-green-500 mb-8 animate-pulse" />
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Thank You!
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-green-600 mb-4">
                Your Order Has Been Successfully Placed!
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                We're thrilled to be part of your special event! Your rental request has been successfully submitted, 
                and our team is already working to make your celebration unforgettable.
              </p>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <Card className="bg-white shadow-sm border border-slate-200 mb-8">
          <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
            <CardTitle className="text-2xl font-semibold text-slate-900 flex items-center gap-3">
              <Calendar className="h-6 w-6 text-primary" />
              What Happens Next?
            </CardTitle>
            <p className="text-slate-600 mt-2">
              Here's what you can expect from our team in the coming days
            </p>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="flex items-start gap-4 p-6 bg-blue-50 rounded-xl border-l-4 border-blue-500">
              <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2 text-lg">{whatHappensNextSectionData?.EmailConfirmation?.title}</h3>
                <p className="text-slate-600">
                  {whatHappensNextSectionData?.EmailConfirmation?.description}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-orange-50 rounded-xl border-l-4 border-orange-500">
              <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2 text-lg">{whatHappensNextSectionData?.PersonalConsultation?.title}</h3>
                <p className="text-slate-600">
                  {whatHappensNextSectionData?.PersonalConsultation?.description}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-green-50 rounded-xl border-l-4 border-green-500">
              <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2 text-lg">{whatHappensNextSectionData?.DeliverySetup?.title}</h3>
                <p className="text-slate-600">
                  {whatHappensNextSectionData?.DeliverySetup?.description}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Support */}
        <Card className="bg-gradient-to-r from-slate-50 to-slate-100 shadow-sm border border-slate-200 mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-slate-900 flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              Need Immediate Assistance?
            </CardTitle>
            <p className="text-slate-600">
              Our customer service team is here to help with any questions or changes to your order.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
         
                <Button onClick={()=>navigate('/contact')} variant="outline" className="w-full flex items-center gap-2 hover:bg-primary hover:text-white transition-colors">
                  <Mail className="h-4 w-4" />
                  {orderAssitanceCardData?.sendMessage}
                </Button>
           
              <Button variant="outline" className="w-full flex items-center gap-2 hover:bg-primary hover:text-white transition-colors">
                <Phone className="h-4 w-4" />
                {orderAssitanceCardData?.call}
              </Button>
            </div>
            <div className="text-center pt-4 border-t border-slate-200">
              <p className="text-sm text-slate-500 mb-2">
                <strong>Customer Service Hours:</strong>
              </p>
              <p className="text-sm text-slate-600 whitespace-pre-line">
               {footerbusinessHourData?.businessHour}<br />
               
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Order Reference */}
        <Card className="bg-white shadow-sm border border-slate-200 mb-8">
          <CardContent className="p-6 text-center">
            <h3 className="font-semibold text-slate-900 mb-2">Order Reference</h3>
            <p className="text-2xl font-mono font-bold text-primary mb-2">
              #{location.state.refid}
            </p>
            <p className="text-sm text-slate-500">
              Please save this reference number for your records
            </p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
           
              <Button onClick={()=>navigate('/')} size="lg" className="bg-primary hover:bg-primary/90 text-white px-8">
                <Home className="h-5 w-5 mr-2" />
                Return to Home
              </Button>
            
         
              <Button onClick={()=>navigate('/hire')} size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-8">
                Browse More Products
              </Button>
          
          </div>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Thank you for choosing Momentz Events. We look forward to making your event extraordinary!
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;