"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";

const Legal = dynamic(() => import("@app/legal/Legal"), {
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


