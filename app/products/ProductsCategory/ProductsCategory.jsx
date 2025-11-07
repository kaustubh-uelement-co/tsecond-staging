"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const componentMap = {
  "edge-ai": dynamic(() => import("./ProductsEdgeAi")),
  "edge-storage": dynamic(() => import("./ProductsEdgeStorage")),
  "data-center": dynamic(() => import("./ProductsDataCenter")),
  "data-movement": dynamic(() => import("./ProductsDataMovement")),
  "drive": dynamic(() => import("./ProductsDrive"))
};

export default function ProductCategory({ category }) {
  const Component = componentMap[category];
  
  if (!Component) {
    return <div>Product not found</div>;
  }

  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}