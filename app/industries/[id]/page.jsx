"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const SolutionPage = dynamic(() => import("../../solutions/SolutionPage"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <SolutionPage />
    </Suspense>
  );
}


