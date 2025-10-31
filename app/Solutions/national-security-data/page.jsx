"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const NationalSecurityData = dynamic(() => import("../../Applications/NationalSecurityData"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <NationalSecurityData />
    </Suspense>
  );
}


