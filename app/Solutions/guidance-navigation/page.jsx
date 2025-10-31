"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const GuidanceNavigation = dynamic(() => import("../../Applications/GuidanceNavigation"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <GuidanceNavigation />
    </Suspense>
  );
}


