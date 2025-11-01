"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";

const ProductsDataMovement = dynamic(
  () => import("@app/products/ProductsCategory/ProductsDataMovement"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading product page</div>}>
        <ProductsDataMovement />
      </ErrorBoundary>
    </Suspense>
  );
}
