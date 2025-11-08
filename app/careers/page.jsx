import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const CareersPage = dynamic(() => import("../CareersPage/Careers"), { ssr: false });

export const metadata = {
  title: "Careers | TSecond",
  description:
    "Join TSecond and be part of a team shaping the future of innovation. Explore open positions and grow your career with us.",
  alternates: {
    canonical: "https://tsecond.ai/careers",
  },
  openGraph: {
    title: "Careers | TSecond",
    description:
      "Join TSecond and be part of a team shaping the future of innovation. Explore open positions and grow your career with us.",
    url: "https://tsecond.ai/careers",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecond.ai/contact/tsecond-office-1.jpg",
        width: 1200,
        height: 630,
        alt: "Careers at TSecond",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers | TSecond",
    description:
      "Join TSecond and be part of a team shaping the future of innovation. Explore open positions and grow your career with us.",
    images: ["https://tsecond.ai/contact/tsecond-office-1.jpg"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <CareersPage />
    </Suspense>
  );
}
