import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsDataCenter = dynamic(
  () => import("@app/products/ProductsCategory/ProductsDataCenter"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  },
);

const productsData = {
  // "bryck-block": {
  //   title: "BRYCK Block (U.2) | Tsecond",
  //   description:
  //     "Rugged U.2 form-factor storage device built for mission-critical edge data operations.",
  //   image: "https://tsecond.ai/block-image.png",
  //   url: "https://tsecond.ai/products/data-center?tab=bryck-block",
  // },
  "bryck-fx": {
    title: "BRYCK-FX | Tsecond",
    description:
      "High-density compute node optimized for performance, energy efficiency and enterprise-grade reliability.",
    image: "/landingOPT/bronto-stor11.webp",
    url: "https://tsecond.ai/products/data-center?tab=t2-fxr",
  },
  // "ai-rack": {
  //   title: "AI Rack | Tsecond",
  //   description:
  //     "Enterprise-grade AI rack servers designed for scalable, high-performance inferencing and model training.",
  //   image:
  //     "https://tsecond.ai/landing/ai-rack.png",
  //   url: "https://tsecond.ai/products/data-center?tab=ai-rack",
  // },
  // "bronto-stor": {
  //   title: "BRONTO STOR | Tsecond",
  //   description:
  //     "Massive-capacity storage system engineered for enterprise data centers and petabyte-scale workloads.",
  //   image:
  //     "https://tsecond.ai/dashboarddemo/bronto-stor (2)v2.jpg",
  //   url: "https://tsecond.ai/products/data-center?tab=bronto-stor",
  // },
  // "t2-fx": {
  //   title: "T2-FX | Tsecond",
  //   description:
  //     "High-density compute node optimized for performance, energy efficiency and enterprise-grade reliability.",
  //   image:
  //     "/landingOPT/bronto-stor11.webp",
  //   url: "https://tsecond.ai/products/data-center?tab=t2-fxr",
  // },
  //  "t2-fxr": {
  //   title: "T2-FXR | Tsecond",
  //   description:
  //     "RUGGEDIZED HIGH PERFORMANCE EDGE AI   FLYAWAY KIT",
  //   image:
  //     "https://tsecond.ai/landing/bronto-stor11.png",
  //   url: "https://tsecond.ai/products/data-center?tab=t2-fx",
  // },
  // "t2-hx": {
  //   title: "T2-HX | Tsecond",
  //   description:
  //     "Powerful hybrid compute node for data center AI and HPC workloads, supporting GPU acceleration and scalability.",
  //   image:
  //     "https://tsecond.ai/products/t2hx.png",
  //   url: "https://tsecond.ai/products/data-center?tab=t2-hx",
  // },
};

const defaultMeta = {
  title: "Data center Products | Tsecond",
  description:
    "Rugged edge AI devices for real-time inferencing. Explore AI Drive, BRYCK AI Cube, BRYCK AI Mini and more.",
  image: "https://tsecond.ai/BRYCK_isolated.png",
  url: "https://tsecond.ai/products/data-center",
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
        <ProductsDataCenter />
      </ErrorBoundary>
    </Suspense>
  );
}
