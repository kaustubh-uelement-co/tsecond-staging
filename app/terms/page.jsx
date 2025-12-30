"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import Terms from "./Terms";

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Terms />
    </Suspense>
  );
}
