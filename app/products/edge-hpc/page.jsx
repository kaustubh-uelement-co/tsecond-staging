import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsEdgeHPC = dynamic(
  () => import("@app/products/ProductsCategory/ProductsEdgeHPC"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  },
);

const productsData = {
  "bryck-turbo-hpc": {
    title: "BRYCK Turbo HPC | Tsecond",
    description:
      "Half-petabyte, fault-tolerant storage elabled directly at the tactical edge",
    image: "https://tsecond.ai/publicOPT/BRYCK_Edge_HPC.webp",
    url: "https://tsecond.ai/products/edge-hpc?tab=bryck-turbo-hpc",
  },
  "bryck-fxr": {
    title: "BRYCK-FXR | Tsecond",
    description: "RUGGEDIZED HIGH PERFORMANCE EDGE AI   FLYAWAY KIT",
    image: "https://tsecond.ai/landing/bronto-stor11.png",
    url: "https://tsecond.ai/products/edge-hpc?tab=bryck-fxr",
  },
  "bryck-cube": {
    title: "BRYCK Cube | Tsecond",
    description:
      "High-density edge storage system engineered for secure, deployable data centers.",
    image: "https://tsecond.ai/products/bryck-ai-cube.png",
    url: "https://tsecond.ai/products/edge-hpc?tab=bryck-cube",
  },
};

const defaultMeta = {
  title: "Edge HPC Products | Tsecond",
  description:
    "Rugged Edge HPC systems for high-performance compute, storage, and AI at the edge. Explore BRYCK-FXR flyaway kits built for tactical, enterprise, and remote deployments.",
  image: "https://tsecond.ai/ai-drive-front.png",
  url: "https://tsecond.ai/products/edge-ai",
};

export async function generateMetadata({ searchParams }) {
  const tabKey = searchParams.tab;
  const product = productsData[tabKey] || defaultMeta;

  return {
    title: product?.title,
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
        <ProductsEdgeHPC />
      </ErrorBoundary>
    </Suspense>
  );
}
