"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const SolutionCategory = dynamic(() => import("../SolutionCategory"), { ssr: false });

export default function Page({ params }) {
  const { category } = params;
  return (
    <Suspense fallback={<PageLoader />}>
      <SolutionCategory category={category} />
    </Suspense>
  );
}