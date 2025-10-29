import { useState, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import { addContactForm } from "@/redux/slice/contactSlice";
import { useAppDispatch } from "@/redux/hooks";
import emailjs from '@emailjs/browser';
import type { EmailJSResponseStatus } from '@emailjs/browser';

// --- Type Definitions ---
interface FormData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string; // Used for initial/manual input
  message: string;
  preferredTime: string;
}

interface ContactPayload {
  data: {
    FullName: string;
    EmailAddress: string;
    phoneNumber: string;
    eventType: string;
    preferredDate: string; // Final date string (YYYY-MM-DD)
    preferredTime: string; // Final time string (HH:MM:SS.mmm)
    tellUsAboutYourVision: string;
  };
}

// --- Custom Hook ---
export const useContactForm = () => {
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
  const dispatch = useAppDispatch();

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prevData => ({
      ...prevData,
      [e.target.name]: e.target.value
    }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 1. Finalize Date and Time
    
    // finalPreferredDate: YYYY-MM-DD for both API and EmailJS template
    const finalPreferredDate = selectedDate
      ? selectedDate.toISOString().split("T")[0]
      : formData.preferredDate;

    // reduxPreferredTime: HH:MM:SS.mmm for API requirement
    const reduxPreferredTime = formData.preferredTime
        ? `${formData.preferredTime}:00.000`
        : "00:00:00.000";

    // 2. Construct Payload for Redux (API)
    const payload: ContactPayload = {
      data: {
        FullName: formData.name,
        EmailAddress: formData.email,
        phoneNumber: formData.phone,
        eventType: formData.eventType,
        preferredDate: finalPreferredDate || "Not Specified",
        preferredTime: reduxPreferredTime, // Use full time for API
        tellUsAboutYourVision: formData.message
      }
    };

    // 3. Validation Check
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

    // 4. Dispatch Redux Action (API Call)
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

    // 5. Send Email Notification (EmailJS) - USING THE REQUESTED FORMAT
    try {
      // Prepare the object with the keys that the EmailJS template expects
      const emailParams = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        eventType: formData.eventType,
        preferredDate: finalPreferredDate, // YYYY-MM-DD
        preferredTime: formData.preferredTime, // HH:MM or empty string
        message: formData.message,
      };
      console.log("emailParams",emailParams)

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID!,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID!,
        emailParams, // Use the flat object
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      ) as EmailJSResponseStatus;

      toast({
        title: "Meeting Request Sent",
        description: "We'll contact you within 24 hours to confirm your booking."
      });
    } catch (emailError) {
      console.error("EmailJS failed to send:", emailError);
      toast({
        title: "Email Notification Failed",
        description: "Your request was saved, but the email notification failed to send.",
        variant: "destructive"
      });
    }

    // 6. Cleanup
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