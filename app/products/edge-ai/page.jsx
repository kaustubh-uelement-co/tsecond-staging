import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsEdgeAi = dynamic(
  () => import("@app/products/ProductsCategory/ProductsEdgeAi"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

export const metadata = {
  title: "Edge AI Products | Tsecond",
  description:
    "Rugged edge AI devices for real-time inference. AI Drive (U.2), BRYCK AI CUBE, BRYCK AI Mini, and GPU-accelerated systems for tactical operations.",
    alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/products/edge-ai",
  },
  openGraph: {
    title: "Edge AI Products | Tsecond",
    description:
      "High-performance edge AI devices built for mission-critical autonomous operations.",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-ai",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/ai-drive-front.png",
        width: 1200,
        height: 630,
        alt: "Tsecond Edge AI Products",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edge AI Products | Tsecond",
    description:
      "High-performance edge AI devices built for mission-critical autonomous operations.",
    images: ["https://tsecondtest.thedigitaldrift.in/ai-drive-front.png"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading product page</div>}>
        <ProductsEdgeAi />
      </ErrorBoundary>
    </Suspense>
  );
}
