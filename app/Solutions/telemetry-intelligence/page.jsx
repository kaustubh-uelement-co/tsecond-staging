"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const TelemetryIntelligence = dynamic(() => import("../../Applications/TelemetryIntelligence"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <TelemetryIntelligence />
    </Suspense>
  );
}


