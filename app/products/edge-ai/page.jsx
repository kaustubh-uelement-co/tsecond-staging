import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import ErrorBoundary from "@components/ErrorBoundary";
import ProductsEdgeAi from "../ProductsCategory/ProductsEdgeAi";

const productsData = {
  "bryck-mini": {
    title: "BRYCK Mini | Tsecond",
    description:
      "BRYCK is Tsecond's rugged edge AI platform combining fast compute and NVMe storage for real-time AI in critical applications.",
    image: "https://tsecond.ai/BRYCK-Mini.png",
    url: "https://tsecond.ai/products/edge-storage?tab=bryck-mini",
  },
  "bryck-ai-mini-gpu": {
    title: "BRYCK AI Mini GPU | Tsecond",
    description:
      "High-performance GPU server optimized for real-time AI inferencing at the tactical edge.",
    image: "https://tsecond.ai/products/BRYCK-AI-Mini-GPU.png",
    url: "https://tsecond.ai/products/edge-ai?tab=bryck-ai-mini-gpu",
  },
  "bryck-micro-r": {
    title: "BRYCK Micro-R | Tsecond",
    description:
      "Ruggedized edge computing telemetry and health-monitoring platform designed for real-time mission readiness and vehicle diagnostics.",
    image: "https://tsecond.ai/productsOPT/BRYCK_Micro-R.webp",
    url: "https://tsecond.ai/products/edge-ai?tab=bryck-micro-r",
  },
  // "bryck-ai-mini": {
  //   title: "BRYCK AI Mini | Tsecond",
  //   description:
  //     "Compact and energy-efficient AI compute system for autonomous edge devices.",
  //   image: "https://tsecond.ai/BRYCK-Mini.png",
  //   url: "https://tsecond.ai/products/edge-ai?tab=bryck-ai-mini",
  // },
  // "ai-drive": {
  //   title: "AI Drive | Tsecond",
  //   description:
  //     "U.2 form-factor AI accelerator built for rugged, real-time edge inferencing.",
  //   image: "https://tsecond.ai/ai-drive-front.png",
  //   url: "https://tsecond.ai/products/edge-ai?tab=ai-drive",
  // },
  // "bryck-ai-cube": {
  //   title: "BRYCK AI Cube | Tsecond",
  //   description:
  //     "Ruggedized GPU compute platform for mission-critical edge AI workloads.",
  //   image: "https://tsecond.ai/products/bryck-ai-cube.jpeg",
  //   url: "https://tsecond.ai/products/edge-ai?tab=bryck-ai-cube",
  // },
  // "bryck-ai": {
  //   title: "BRYCK AI | Tsecond",
  //   description:
  //     "High-speed, rugged storage solution built for AI pipelines and edge data capture.",
  //   image: "https://tsecond.ai/BRYCK_isolated.png",
  //   url: "https://tsecond.ai/products/edge-ai?tab=bryck-ai",
  // },
};

const defaultMeta = {
  title: "Edge AI Products | Tsecond",
  description:
    "Rugged edge AI devices for real-time inferencing. Explore AI Drive, BRYCK AI Cube, BRYCK AI Mini and more.",
  image: "https://tsecond.ai/BRYCK-Mini.png",
  url: "https://tsecond.ai/products/edge-ai",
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
