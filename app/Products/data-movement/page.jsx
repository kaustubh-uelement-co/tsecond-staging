"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const ProductsDataMovement = dynamic(() => import("../../Products/ProductsCategory/ProductsDataMovement"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ProductsDataMovement />
    </Suspense>
  );
}


