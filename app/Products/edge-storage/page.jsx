import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsEdgeStorage = dynamic(
  () => import("@app/products/ProductsCategory/ProductsEdgeStorage"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading product page</div>}>
        <ProductsEdgeStorage />
      </ErrorBoundary>
    </Suspense>
  );
}

