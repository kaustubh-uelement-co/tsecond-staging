import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const SolutionComponent = dynamic(() => import("../Solution"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
  <SolutionComponent />
    </Suspense>
  );
}


