import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const Partners = dynamic(() => import("../../Solutions/Partners"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Partners />
    </Suspense>
  );
}


