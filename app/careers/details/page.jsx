import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const CareerDetails = dynamic(() => import("../../../components/CareersPage/CareerDetails"), { ssr: false });

export const metadata = {
  title: "Career Details | TSecond",
  description:
    "Discover more about exciting opportunities at TSecond. Explore detailed job descriptions, requirements, and how you can join our innovative team.",
  alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/careers/details",
  },
  openGraph: {
    title: "Career Details | TSecond",
    description:
      "Discover more about exciting opportunities at TSecond. Explore detailed job descriptions, requirements, and how you can join our innovative team.",
    url: "https://tsecondtest.thedigitaldrift.in/careers/details",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/contact/tsecond-office-1.jpg",
        width: 1200,
        height: 630,
        alt: "Career Details at TSecond",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Career Details | TSecond",
    description:
      "Learn more about open roles at TSecond and see how you can contribute to our mission of innovation and impact.",
    images: ["https://tsecondtest.thedigitaldrift.in/contact/tsecond-office-1.jpg"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <CareerDetails />
    </Suspense>
  );
}
