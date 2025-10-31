"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const SolutionPage = dynamic(() => import("../SolutionPage"), { ssr: false });

export default function Page({ params }) {
  const { category } = params;
  return (
    <Suspense fallback={<PageLoader />}>
      <SolutionPage category={category} />
    </Suspense>
  );
}