import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import ContactUs from "@components/ContactUs/ContactUs";

export const metadata = {
  title: "Contact Tsecond | Get in Touch with Our Team",
  description:
    "Reach out to Tsecond for product inquiries, partnership opportunities, or technical support. We're here to help you accelerate innovation at the edge.",
    alternates: {
    canonical: "https://tsecond.ai/contact",
  },
  openGraph: {
    title: "Contact Tsecond | Get in Touch with Our Team",
    description:
      "Reach out to Tsecond for product inquiries, partnership opportunities, or technical support. We're here to help you accelerate innovation at the edge.",
    url: "https://tsecond.ai/contact",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecond.ai/contact/tsecond-office-1.webp",
        width: 1200,
        height: 630,
        alt: "Tsecond Office",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Tsecond | Get in Touch with Our Team",
    description:
      "Reach out to Tsecond for product inquiries, partnership opportunities, or technical support. We're here to help you accelerate innovation at the edge.",
    images: ["https://tsecond.ai/contact/tsecond-office-1.webp"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ContactUs />
    </Suspense>
  );
}


