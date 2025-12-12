import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsEdgeStorage = dynamic(
  () => import("@app/products/ProductsCategory/ProductsEdgeStorage"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

const productsData = {
  "bryck-block": {
    title: "BRYCK Block (U.2) | Tsecond",
    description:
      "Rugged U.2 form-factor storage device built for mission-critical edge data operations.",
    image:
      "https://tsecondtest.thedigitaldrift.in/block-image.png",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-storage?tab=bryck-block",
  },
  "bryck-cube": {
    title: "BRYCK Cube | Tsecond",
    description:
      "High-density edge storage system engineered for secure, deployable data centers.",
    image:
      "https://tsecondtest.thedigitaldrift.in/products/bryck-ai-cube.png",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-storage?tab=bryck-cube",
  },
  "bryck-mini": {
    title: "BRYCK Mini | Tsecond",
    description:
      "BRYCK is Tsecond's rugged edge AI platform combining fast compute and NVMe storage for real-time AI in critical applications.",
    image:
      "https://tsecondtest.thedigitaldrift.in/BRYCK-Mini.png",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-storage?tab=bryck-mini",
  },
  "bryck": {
    title: "BRYCK | Tsecond",
    description:
      "Scalable petabyte-class edge storage for air-gapped and DDIL environments.",
    image:
      "https://tsecondtest.thedigitaldrift.in/BRYCK_isolated.png",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-storage?tab=bryck",
  },
};

const defaultMeta = {
  title: "Edge Storage Products | Tsecond",
  description:
    "Mission-critical edge storage devices. BRYCK Block, BRYCK Cube, BRYCK Mini and petabyte-scale storage for secure air-gapped environments.",
  image:
    "https://tsecondtest.thedigitaldrift.in/block-image.png",
  url: "https://tsecondtest.thedigitaldrift.in/products/edge-storage",
};

export async function generateMetadata({ searchParams }) {
  const tabKey = searchParams.tab;
  const product = productsData[tabKey] || defaultMeta;

  return {
    title: product.title,
    description: product.description,
    alternates: {
      canonical: product.url,
    },
    openGraph: {
      title: product.title,
      description: product.description,
      url: product.url,
      siteName: "Tsecond",
      images: [
        {
          url: product.image,
          width: 1200,
          height: 630,
          alt: product.title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: product.description,
      images: [product.image],
    },
  };
}

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading product page</div>}>
        <ProductsEdgeStorage />
      </ErrorBoundary>
    </Suspense>
  );
}

