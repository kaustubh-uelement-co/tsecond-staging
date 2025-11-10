import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsDataCenter = dynamic(
  () => import("@app/products/ProductsCategory/ProductsDataCenter"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

export const metadata = {
  title: "Data Center Products | Tsecond",
  description:
    "Enterprise data center infrastructure. AI Rack servers, BRONTO STOR massive storage, T2-FX and T2-HX compute nodes for demanding workloads.",
    alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/products/data-center",
  },
  openGraph: {
    title: "Data Center Products | Tsecond",
    description:
      "Scalable data center hardware for AI, storage, and high-performance computing.",
    url: "https://tsecondtest.thedigitaldrift.in/products/data-center",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/landing/ai-rack.png",
        width: 1200,
        height: 630,
        alt: "Tsecond Data Center Products",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Center Products | Tsecond",
    description:
      "Scalable data center hardware for AI, storage, and high-performance computing.",
    images: ["https://tsecondtest.thedigitaldrift.in/landing/ai-rack.png"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading product page</div>}>
        <ProductsDataCenter />
      </ErrorBoundary>
    </Suspense>
  );
}

