import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const ProductsEdgeAi = dynamic(() => import("../../Products/ProductsCategory/ProductsEdgeAi"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ProductsEdgeAi />
    </Suspense>
  );
}


