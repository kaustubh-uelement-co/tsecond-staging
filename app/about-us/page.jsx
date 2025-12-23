// "use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import AboutUs from "@components/AboutUs/AboutUs";


export const metadata = {
  title: "About Us | Tsecond",
  description: "Know More about Tsecond, our mission and our team.",
  alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/about-us",
  },
  openGraph: {
    title: "About Us | Tsecond",
    description: "Know More about Tsecond, our mission and our team.",
    url: "https://tsecondtest.thedigitaldrift.in/about-us",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/aboutimages/tsec-team-main.jpg",
        width: 1200,
        height: 630,
        alt: "About Tsecond",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Tsecond",
    description: "Know More about Tsecond, our mission and our team.",
    images: ["https://tsecondtest.thedigitaldrift.in/aboutimages/tsec-team-main.jpg"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AboutUs />
    </Suspense>
  );
}
