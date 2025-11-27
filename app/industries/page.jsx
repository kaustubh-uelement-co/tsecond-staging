"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import Solution from "./Solution";

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Solution />
    </Suspense>
  );
}


