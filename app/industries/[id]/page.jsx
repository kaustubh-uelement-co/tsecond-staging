import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const SolutionPage = dynamic(() => import("../SolutionPage"), { ssr: false });

export const metadata = {
  title: "Industries We Serve | Tsecond",
  description:
    "Explore how Tsecond empowers industries with high-performance data and intelligence solutions.",
    alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/industries/federal-defence",
  },
  openGraph: {
    title: "Industries We Serve | Tsecond",
    description:
      "Explore how Tsecond empowers industries with high-performance data and intelligence solutions.",
    url: "https://tsecondtest.thedigitaldrift.in/industries/federal-defence",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/industries/media-banner2.jpeg",
        width: 1200,
        height: 630,
        alt: "Tsecond Industries",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries We Serve | Tsecond",
    description:
      "Explore how Tsecond empowers industries with high-performance data and intelligence solutions.",
    images: ["https://tsecondtest.thedigitaldrift.in/industries/media-banner2.jpeg"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <SolutionPage />
    </Suspense>
  );
}
