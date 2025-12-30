import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import Procure from "@components/Procure/Procure";

export const metadata = {
  title: "How to Procure Tsecond Solutions | Procurement Guidance",
  description:
    "Learn how to procure Tsecond's BRYCK platform and data infrastructure solutions — contract vehicles, reseller partners, procurement steps for government and enterprise buyers.",
  alternates: {
    canonical: "https://tsecond.ai/procure",
  },
  openGraph: {
    title: "How to Procure Tsecond Solutions | Procurement Guidance",
    description:
      "Learn how to procure Tsecond's BRYCK platform and data infrastructure solutions — contract vehicles, reseller partners, procurement steps for government and enterprise buyers.",
    url: "https://tsecond.ai/procure",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecond.ai/procure/procure-hero.jpg",
        width: 1200,
        height: 630,
        alt: "How to Procure Tsecond Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Procure Tsecond Solutions | Procurement Guidance",
    description:
      "Learn how to procure Tsecond's BRYCK platform and data infrastructure solutions — contract vehicles, reseller partners, procurement steps for government and enterprise buyers.",
    images: ["https://tsecond.ai/procure/procure-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },

} 

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Procure />
    </Suspense>
  );
}
