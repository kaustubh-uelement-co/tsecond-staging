"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const componentMap = {
  "guidance-navigation": dynamic(() => import("./GuidanceNavigation")),
  "infrastructure-protection": dynamic(() => import("./InfrastructureProtection")),
  "more-use-cases": dynamic(() => import("./MoreUseCases")),
  "national-security-data": dynamic(() => import("./NationalSecurityData")),
  "object-detection": dynamic(() => import("./ObjectDetection")),
  "partners": dynamic(() => import("./Partners")),
  "telemetry-intelligence": dynamic(() => import("./TelemetryIntelligence")),
  "uses": dynamic(() => import("../../components/Application/ApplicationLayout")),
};

export default function SolutionCategory({ category }) {
  const Component = componentMap[category];
  
  if (!Component) {
    return <div>Solution not found</div>;
  }

  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}