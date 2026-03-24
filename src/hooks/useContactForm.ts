import { fetchContactPage, generateMail } from './../redux/slice/contactSlice';
import { useState, useCallback, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { addContactForm } from "@/redux/slice/contactSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks"; 
import { fetchLogo } from '@/redux/slice/logoSlice';


interface ContactInfoData {
    companyEmail: string;
    companyPhone: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  message: string;
  preferredTime: string;
}

interface ContactPayload {
  data: {
    FullName: string;
    EmailAddress: string;
    phoneNumber: string;
    eventType: string;
    preferredDate: string;
    preferredTime: string;
    tellUsAboutYourVision: string;
  };
}

export const useContactForm = () => {
  const dispatch = useAppDispatch();
  const { contactPageData } = useAppSelector((state) => state.contactForm) 
  const cards = contactPageData?.CardsSection ?? []
  const { logoImage } = useAppSelector((state) => state.logo) 

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    message: "",
    preferredDate: "",
    preferredTime: ""
  });

  const { toast } = useToast();

  useEffect(() => {
     dispatch(fetchContactPage());
     dispatch(fetchLogo())
  }, [dispatch]);

  async function convertImageUrlToBase64(imageUrl: string) {
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prevData => ({
      ...prevData,
      [e.target.name]: e.target.value
    }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const finalPreferredDate = selectedDate
      ? selectedDate.toISOString().split("T")[0]
      : formData.preferredDate;

    const reduxPreferredTime = formData.preferredTime
        ? `${formData.preferredTime}:00.000`
        : "00:00:00.000";

    const payload: ContactPayload = {
      data: {
        FullName: formData.name,
        EmailAddress: formData.email,
        phoneNumber: formData.phone,
        eventType: formData.eventType,
        preferredDate: finalPreferredDate || "Not Specified",
        preferredTime: reduxPreferredTime, 
        tellUsAboutYourVision: formData.message
      }
    };

    if (
      !payload.data.FullName ||
      !payload.data.EmailAddress ||
      !payload.data.phoneNumber ||
      payload.data.preferredDate === "Not Specified" 
    ) {
      setLoading(false);
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields (Name, Email, Phone, and Preferred Date).",
        variant: "destructive"
      });
      return;
    }

    const resultAction = await dispatch(addContactForm(payload as any));

    if (!addContactForm.fulfilled.match(resultAction)) {
      setLoading(false);
      toast({
        title: "Submission Failed",
        description: "There was an error sending request to the server. Please try again.",
        variant: "destructive"
      });
      return;
    }

    try {

  const logoUrl = `https://strapi.momentzevents.com.au${logoImage?.image?.url}`;
  const base64Logo: any = await convertImageUrlToBase64(logoUrl);

  const emailPayload = {
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    eventType: formData.eventType,
    preferredDate: finalPreferredDate,
    preferredTime: formData.preferredTime,
    message: formData.message,
    image: base64Logo,
    companyEmail: cards[2]?.subtitle || "N/A",
    companyPhone: cards[1]?.subtitle || "N/A",
    companyAddress: cards[0]?.subtitle || "N/A",
  };

  const emailAction = await dispatch(generateMail(emailPayload));

  if (!generateMail.fulfilled.match(emailAction)) {
    throw new Error("Email dispatch to backend failed");
  }

  toast({
    title: "Contact Request Sent",
    description: "We'll contact you within 24 hours.",
  });
} catch (err) {
  toast({
    title: "Email Sending Failed",
    description: "Your request was saved, but email failed.",
    variant: "destructive",
  });
}


    setFormData({
      name: "",
      email: "",
      phone: "",
      eventType: "",
      message: "",
      preferredDate: "",
      preferredTime: ""
    });
    setSelectedDate(undefined);
    setLoading(false);
  };

  return {
    formData,
    selectedDate,
    loading, 
    setSelectedDate,
    handleInputChange,
    handleSubmit
  };
};
