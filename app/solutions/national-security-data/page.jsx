"use client";
"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";

const NationalSecurityData = dynamic(() => import("@components/Application/NationalSecurityData"), {
  ssr: false,
  loading: () => <PageLoader />
});

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading solution page</div>}>
        <NationalSecurityData />
      </ErrorBoundary>
    </Suspense>
  );
}


