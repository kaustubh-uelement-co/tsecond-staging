"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";
import UseCasesPage from "@components/Solutions/UseCasesPage";

const ApplicationLayout = dynamic(
  () => import("@components/Application/ApplicationLayout"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading solutions page</div>}>
        <UseCasesPage />
      </ErrorBoundary>
    </Suspense>
  );
}
