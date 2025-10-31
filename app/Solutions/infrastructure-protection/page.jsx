"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";
import ApplicationLayout from "@components/Application/ApplicationLayout";
import { applicationData } from "@utils/applicationData";

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading solution page</div>}>
        <ApplicationLayout pageData={applicationData["infrastructure-protection"]} />
      </ErrorBoundary>
    </Suspense>
  );
}


