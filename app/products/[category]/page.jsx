"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const ProductCategory = dynamic(() => import("../ProductsCategory/ProductsCategory"), { ssr: false });

export default function Page({ params }) {
  const { category } = params;
  console.log(params);
  
  return (
    <Suspense fallback={<PageLoader />}>
      <ProductCategory category={category} />
    </Suspense>
  );
}