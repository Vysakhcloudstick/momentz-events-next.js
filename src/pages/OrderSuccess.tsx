import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Home, Mail, Phone } from "lucide-react";

const OrderSuccess = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <CheckCircle className="h-24 w-24 mx-auto text-green-500 mb-6" />
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Order Confirmed!</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Thank you for your order. We've received your rental request and will contact you shortly to confirm the details.
          </p>
        </div>

        <Card className="bg-white shadow-sm border border-slate-200 mb-8">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-slate-900">What's Next?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Order Confirmation</h3>
                <p className="text-slate-600 text-sm">
                  You'll receive an email confirmation with your order details and product images within the next few minutes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-lg">
              <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Team Contact</h3>
                <p className="text-slate-600 text-sm">
                  Our team will contact you within 24 hours to finalize delivery details and pricing.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Delivery & Setup</h3>
                <p className="text-slate-600 text-sm">
                  We'll deliver and set up your rental items according to your specified requirements.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-slate-200 mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-slate-900">Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 mb-4">
              If you have any questions about your order or need to make changes, please don't hesitate to contact us:
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button variant="outline" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Contact Us
                </Button>
              </Link>
              <Button variant="outline" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Call Us: (555) 123-4567
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Link to="/">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
              <Home className="h-5 w-5 mr-2" />
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;