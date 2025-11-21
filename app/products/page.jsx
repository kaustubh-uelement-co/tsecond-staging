import dynamic from "next/dynamic";
import { Suspense } from "react";

import PageLoader from "@components/global/PageLoder";

const Products = dynamic(() => import("./Products"), { ssr: false });
console.log("in products route");

export const metadata = {
  title: "Products | TSecond",
  description: "Powerful edge hardware and data systems built for fast, reliable AI performance.",
  alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/products",
  },
  openGraph: {
    title: "About Us | TSecond",
    description: "Powerful edge hardware and data systems built for fast, reliable AI performance.",
    url: "https://tsecondtest.thedigitaldrift.in/products",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/ai-drive-front.png",
        width: 1200,
        height: 630,
        alt: "Products TSecond",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | TSecond",
    description: "Powerful edge hardware and data systems built for fast, reliable AI performance.",
    images: ["https://tsecondtest.thedigitaldrift.in/ai-drive-front.png"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Products />
    </Suspense>
  );
}


