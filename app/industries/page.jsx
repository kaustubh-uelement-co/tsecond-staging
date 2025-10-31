"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const Solution = dynamic(() => import("../Solutions/Solution"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Solution />
    </Suspense>
  );
}


