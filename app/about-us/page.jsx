"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const AboutUs = dynamic(() => import("../AboutUs/AboutUs"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AboutUs />
    </Suspense>
  );
}


