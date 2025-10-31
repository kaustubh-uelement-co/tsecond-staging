"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const MoreUseCases = dynamic(() => import("../../Applications/MoreUseCases"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <MoreUseCases />
    </Suspense>
  );
}


