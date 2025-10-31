"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const ProductsDrive = dynamic(() => import("../../Products/ProductsCategory/ProductsDrive"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ProductsDrive />
    </Suspense>
  );
}


