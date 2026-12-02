import { Metadata } from "next";
import ServicesHub from "./ServicesHub";

const PATH = "/services";
const TITLE = "Event Decoration Hire Brisbane | Momentz Events";
const DESCRIPTION =
  "Event decoration hire in Brisbane for weddings, engagements, birthdays, communions and more. Delivery and setup. Get a free quote today.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: "Momentz Events",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const Services = () => {
  return <ServicesHub />;
};

export default Services;