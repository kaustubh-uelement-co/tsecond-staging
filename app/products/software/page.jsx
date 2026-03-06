import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsSoftware = dynamic(
  () => import("@app/products/ProductsCategory/ProductsSoftware"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  },
);

const productsData = {
  "bronto-stor": {
    title: "BRONTO STOR | Tsecond",
    description:
      "Massive-capacity storage system engineered for enterprise data centers and petabyte-scale workloads.",
    image: "https://tsecond.ai/dashboarddemo/bronto-stor (2)v2.jpg",
    url: "https://tsecond.ai/products/data-center?tab=bronto-stor",
  },
};

const defaultMeta = {
  title: "Software Products | Tsecond",
  description:
    "Software-defined storage platform built for AI, cloud, and edge workloads. Explore BRONTOSTOR scalable storage with high performance, security, and exabyte-scale capacity.",
  image: "https://tsecond.ai/dashboarddemo/bronto-stor (2)v2.jpg",
  url: "https://tsecond.ai/products/software",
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
        <ProductsSoftware />
      </ErrorBoundary>
    </Suspense>
  );
}
