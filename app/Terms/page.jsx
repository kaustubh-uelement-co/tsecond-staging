"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const Terms = dynamic(() => import("@app/Terms/Terms"), {
  ssr: false,
  loading: () => <PageLoader />,
});

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Terms />
    </Suspense>
  );
}


