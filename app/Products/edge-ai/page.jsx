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

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading product page</div>}>
        <ProductsEdgeAi />
      </ErrorBoundary>
    </Suspense>
  );
}

