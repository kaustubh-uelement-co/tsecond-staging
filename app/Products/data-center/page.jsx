"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const ProductsDataCenter = dynamic(() => import("../ProductsCategory/ProductsDataCenter"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ProductsDataCenter />
    </Suspense>
  );
}


