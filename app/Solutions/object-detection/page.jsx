"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "../@components/global/PageLoder";

const ObjectDetection = dynamic(() => import("../../Applications/ObjectDetection"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ObjectDetection />
    </Suspense>
  );
}


