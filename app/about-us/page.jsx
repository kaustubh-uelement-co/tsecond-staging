// "use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const AboutUs = dynamic(() => import("../../components/AboutUs/AboutUs"), { ssr: false });

export const metadata = {
  title: "About Us | TSecond",
  description: "Learn more about TSecond, our mission, and our team.",
  alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/about-us",
  },
  openGraph: {
    title: "About Us | TSecond",
    description: "Learn more about TSecond, our mission, and our team.",
    url: "https://tsecondtest.thedigitaldrift.in/about-us",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/aboutimages/optimise/tsec-team-main left.webp",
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
    images: ["https://tsecondtest.thedigitaldrift.in/aboutimages/optimise/tsec-team-main left.webp"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AboutUs />
    </Suspense>
  );
}
