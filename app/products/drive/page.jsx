import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsDrive = dynamic(
  () => import("@app/products/ProductsCategory/ProductsDrive"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

export const metadata = {
  title: "Drive Products | Tsecond",
  description:
    "Secure data transport drives. BRYCK Block (U.2) and AI Drive (U.2) for safe, portable data movement in sensitive environments.",
    alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/products/drive",
  },
  openGraph: {
    title: "Drive Products | Tsecond",
    description:
      "Portable, secure data transport drives for tactical data movement.",
    url: "https://tsecondtest.thedigitaldrift.in/products/drive",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/block-image.png",
        width: 1200,
        height: 630,
        alt: "Tsecond Drive Products",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drive Products | Tsecond",
    description:
      "Portable, secure data transport drives for tactical data movement.",
    images: ["https://tsecondtest.thedigitaldrift.in/block-image.png"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading product page</div>}>
        <ProductsDrive />
      </ErrorBoundary>
    </Suspense>
  );
}
