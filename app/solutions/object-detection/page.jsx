"use client";
"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";

const ObjectDetection = dynamic(() => import("@components/Application/ObjectDetection"), {
  ssr: false,
  loading: () => <PageLoader />
});

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading solution page</div>}>
        <ObjectDetection />
      </ErrorBoundary>
    </Suspense>
  );
}


