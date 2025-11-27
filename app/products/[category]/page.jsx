"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ProductCategory from "../ProductsCategory/ProductsCategory";



export default function Page({ params }) {
  const { category } = params;
  console.log(params);
  
  return (
    <Suspense fallback={<PageLoader />}>
      <ProductCategory category={category} />
    </Suspense>
  );
}