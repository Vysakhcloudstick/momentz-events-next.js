import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { addContactForm } from "@/redux/slice/contactSlice";
import { useAppDispatch } from "@/redux/hooks";
import emailjs from '@emailjs/browser';

interface FormData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  message: string;
  preferredTime: string;
}

export const useContactForm = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

   const finalPreferredDate = selectedDate
  ? selectedDate.toISOString().split("T")[0]
  : formData.preferredDate;

  const finalPreferredTime = formData.preferredTime
  ? `${formData.preferredTime}:00.000`
  : "00:00:00.000";

    const payload = {
      data: {
        FullName: formData.name,
        EmailAddress: formData.email,
        phoneNumber: formData.phone,
        eventType: formData.eventType,
        preferredDate: finalPreferredDate,
        preferredTime: finalPreferredTime,
        tellUsAboutYourVision: formData.message
      }
    };

    if (
      !payload.data.FullName ||
      !payload.data.EmailAddress ||
      !payload.data.phoneNumber ||
      !finalPreferredDate
    ) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const resultAction = await dispatch(addContactForm(payload as any));

    if (!addContactForm.fulfilled.match(resultAction)) {
      toast({
        title: "Submission Failed ",
        description: "There was an error sending request. Please try again.",
        variant: "destructive"
      });
      return;
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID!,
       import.meta.env.VITE_EMAILJS_TEMPLATE_ID!,
        {
          from_name: payload.data.FullName,
          to_email: "vibin@cloudstick.io",
          ...payload.data
        },
       import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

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
  };

  return {
    formData,
    selectedDate,
    setSelectedDate,
    handleInputChange,
    handleSubmit
  };
};
