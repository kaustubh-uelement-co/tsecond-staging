import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const DistributedCommandControl = dynamic(() => import("../../Applications/DestributedCommandControl"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <DistributedCommandControl />
    </Suspense>
  );
}


