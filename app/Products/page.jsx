import dynamic from "next/dynamic";
import { Suspense } from "react";

import PageLoader from "@components/global/PageLoder";

const Products = dynamic(() => import("../Products/Products"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Products />
    </Suspense>
  );
}


