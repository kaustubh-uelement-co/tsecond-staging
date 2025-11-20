import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const ContactUs = dynamic(() => import("../../components/ContactUs/ContactUs"), { ssr: false });

export const metadata = {
  title: "Contact TSecond | Get in Touch with Our Team",
  description:
    "Reach out to TSecond for product inquiries, partnership opportunities, or technical support. We're here to help you accelerate innovation at the edge.",
    alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/contact",
  },
  openGraph: {
    title: "Contact TSecond | Get in Touch with Our Team",
    description:
      "Reach out to TSecond for product inquiries, partnership opportunities, or technical support. We're here to help you accelerate innovation at the edge.",
    url: "https://tsecondtest.thedigitaldrift.in/contact",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/contactOPT/tsecond-office-1.webp",
        width: 1200,
        height: 630,
        alt: "TSecond Office",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact TSecond | Get in Touch with Our Team",
    description:
      "Reach out to TSecond for product inquiries, partnership opportunities, or technical support. We're here to help you accelerate innovation at the edge.",
    images: ["https://tsecondtest.thedigitaldrift.in/contactOPT/tsecond-office-1.webp"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ContactUs />
    </Suspense>
  );
}


