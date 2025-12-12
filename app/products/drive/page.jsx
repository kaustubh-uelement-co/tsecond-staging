import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsDrive = dynamic(
  () => import("@app/products/ProductsCategory/ProductsDrive"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

const productsData = {
  "drive-bryck-ai-block": {
    title: "AI Drive | Tsecond",
    description:
      "AI-accelerated U.2 drive built for high-speed data movement and edge inferencing in rugged environments.",
    image:
      "https://tsecondtest.thedigitaldrift.in/ai-drive-front.png",
    url: "https://tsecondtest.thedigitaldrift.in/products/drive?tab=drive-bryck-ai-block",
  },
  "bryck-block": {
    title: "BRYCK Block | Tsecond",
    description:
      "Rugged U.2 portable storage drive designed for secure data transport in mission-critical operations.",
    image:
      "https://tsecondtest.thedigitaldrift.in/products\subpage\block-image.png",
    url: "https://tsecondtest.thedigitaldrift.in/products/drive?tab=bryck-block",
  },
};

const defaultMeta = {
  title: "Drive Products | Tsecond",
  description:
    "Secure data transport drives. BRYCK Block (U.2) and AI Drive (U.2) for safe, portable data movement in sensitive environments.",
  image:
    "https://tsecondtest.thedigitaldrift.in/block-image.png",
  url: "https://tsecondtest.thedigitaldrift.in/products/drive",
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
        <ProductsDrive />
      </ErrorBoundary>
    </Suspense>
  );
}
