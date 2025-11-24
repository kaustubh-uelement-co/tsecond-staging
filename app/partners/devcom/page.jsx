import PageLoader from "@components/global/PageLoder";
import Devcom from "@components/partners/Devcom";
import React, { Suspense } from "react";

export const metadata = {
  title:
    "Tsecond Signs CRADA with U.S. Army C5ISR Center to Advance Edge AI for Defense Missions",
  description:
    "Tsecond enters a Cooperative Research & Development Agreement with the U.S. Army DEVCOM C5ISR Center to evaluate BRYCK's low-SWaP edge AI capabilities for mission-critical AITDR, ISR, and tactical applications.",
  alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/partners/devcom",
  },
  openGraph: {
    title:
      "Tsecond Signs CRADA with U.S. Army C5ISR Center to Advance Edge AI for Defense Missions",
    description:
      "Tsecond enters a Cooperative Research & Development Agreement with the U.S. Army DEVCOM C5ISR Center to evaluate BRYCK's low-SWaP edge AI capabilities for mission-critical AITDR, ISR, and tactical applications.",
    url: "https://tsecondtest.thedigitaldrift.in/partners/devcom",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in//usecaseOPT/tsecond-press-release.jpg",
        width: 1200,
        height: 630,
        alt: "TSecond and DEVCOM C5ISR Partnership",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tsecond Signs CRADA with U.S. Army C5ISR Center to Advance Edge AI for Defense Missions",
    description:
      "Tsecond enters a Cooperative Research & Development Agreement with the U.S. Army DEVCOM C5ISR Center to evaluate BRYCK's low-SWaP edge AI capabilities for mission-critical AITDR, ISR, and tactical applications.",
    images: [
      "https://tsecondtest.thedigitaldrift.in//usecaseOPT/tsecond-press-release.jpg",
    ],
  },
};

const page = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Devcom />
    </Suspense>
  );
};

export default page;
