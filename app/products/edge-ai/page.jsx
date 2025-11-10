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

const productsData = {
  "ai-drive": {
    title: "AI Drive | Tsecond",
    description:
      "U.2 form-factor AI accelerator built for rugged, real-time edge inferencing.",
    image:
      "https://tsecondtest.thedigitaldrift.in/ai-drive-front.png",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-ai?tab=ai-drive",
  },
  "bryck-ai-cube": {
    title: "BRYCK AI Cube | Tsecond",
    description:
      "Ruggedized GPU compute platform for mission-critical edge AI workloads.",
    image:
      "https://tsecondtest.thedigitaldrift.in/products/bryck-ai-cube.jpeg",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-ai?tab=bryck-ai-cube",
  },
  "bryck-ai-mini": {
    title: "BRYCK AI Mini | Tsecond",
    description:
      "Compact and energy-efficient AI compute system for autonomous edge devices.",
    image:
      "https://tsecondtest.thedigitaldrift.in/BRYCK-Mini.png",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-ai?tab=bryck-ai-mini",
  },
  "bryck-ai-mini-gpu": {
    title: "BRYCK AI Mini GPU | Tsecond",
    description:
      "High-performance GPU server optimized for real-time AI inferencing at the tactical edge.",
    image: "https://tsecondtest.thedigitaldrift.in/products/BRYCK-AI-Mini-GPU.png",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-ai?tab=bryck-ai-mini-gpu",
  },
  "bryck-ai": {
    title: "BRYCK AI | Tsecond",
    description:
      "High-speed, rugged storage solution built for AI pipelines and edge data capture.",
    image: "https://tsecondtest.thedigitaldrift.in/BRYCK_isolated.png",
    url: "https://tsecondtest.thedigitaldrift.in/products/edge-ai?tab=bryck-ai",
  },
};

const defaultMeta = {
  title: "Edge AI Products | Tsecond",
  description:
    "Rugged edge AI devices for real-time inferencing. Explore AI Drive, BRYCK AI Cube, BRYCK AI Mini, and more.",
  image: "https://tsecondtest.thedigitaldrift.in/ai-drive-front.png",
  url: "https://tsecondtest.thedigitaldrift.in/products/edge-ai",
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
        <ProductsEdgeAi />
      </ErrorBoundary>
    </Suspense>
  );
}
