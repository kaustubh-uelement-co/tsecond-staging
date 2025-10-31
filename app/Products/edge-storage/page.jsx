import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const ProductsEdgeStorage = dynamic(() => import("../../Products/ProductsCategory/ProductsEdgeStorage"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ProductsEdgeStorage />
    </Suspense>
  );
}


