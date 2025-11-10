import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsEdgeStorage = dynamic(
  () => import("@app/products/ProductsCategory/ProductsEdgeStorage"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

export const metadata = {
  title: "Edge Storage Products | Tsecond",
  description:
    "Mission-critical edge storage devices. BRYCK Block (U.2), BRYCK CUBE, BRYCK Mini, and petabyte-scale storage for secure air-gapped environments.",
    alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/products/edge-storage",
  },
  openGraph: {
    title: "Edge Storage Products | Tsecond",
    description:
      "Rugged storage devices engineered for tactical and DDIL environments.",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-storage",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/block-image.png",
        width: 1200,
        height: 630,
        alt: "Tsecond Edge Storage Products",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edge Storage Products | Tsecond",
    description:
      "Rugged storage devices engineered for tactical and DDIL environments.",
    images: ["https://tsecondtest.thedigitaldrift.in/block-image.png"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading product page</div>}>
        <ProductsEdgeStorage />
      </ErrorBoundary>
    </Suspense>
  );
}

