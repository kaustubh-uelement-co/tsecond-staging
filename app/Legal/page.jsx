"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const Legal = dynamic(() => import("@app/Legal/Legal"), {
  ssr: false,
  loading: () => <PageLoader />
});

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Legal />
    </Suspense>
  );
}


