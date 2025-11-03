// "use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const AboutUs = dynamic(() => import("../AboutUs/AboutUs"), { ssr: false });

export const metadata = {
  title: "About Us | TSecond",
  description: "Learn more about TSecond, our mission, and our team.",
  alternates: {
    canonical: "https://tsecond.ai/about-us",
  },
  openGraph: {
    title: "About Us | TSecond",
    description: "Learn more about TSecond, our mission, and our team.",
    url: "https://tsecond.ai/about-us",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecond.ai/aboutimages/tsec-team-main.jpg",
        width: 1200,
        height: 630,
        alt: "About TSecond",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | TSecond",
    description: "Learn more about TSecond, our mission, and our team.",
    images: ["https://tsecond.ai/aboutimages/tsec-team-main.jpg"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AboutUs />
    </Suspense>
  );
}
