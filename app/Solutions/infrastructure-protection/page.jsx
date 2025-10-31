import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const InfrastructureProtection = dynamic(() => import("../../Applications/InfrastructureProtection"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <InfrastructureProtection />
    </Suspense>
  );
}


