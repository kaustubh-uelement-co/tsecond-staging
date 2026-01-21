"use client";
import CaseStudy from "@components/landing/CaseStudy";
import DashboardDemo from "@components/landing/DashboardDemoV3";
import Hero from "@components/landing/Hero";
import OurMission from "@components/landing/OurMission";
import PioneerAI from "@components/landing/PioneerAI";
import Testimonials from "@components/landing/Testimonials";
import TrustedBy from "@components/landing/TrustedByV2";
import VideoDemoSection from "@components/landing/VideoDemoSectionV2";
import BryBlockV4 from "@components/landing/BryBlockV5";
import { useEffect } from "react";

export default function HomePage() {
   useEffect(() => {
  const hash = window.location.hash;
  if (!hash) return;

  const id = hash.replace("#", "");

  const waitForLanding = setInterval(() => {
    const main = document.querySelector("main");

    if (main && getComputedStyle(main).opacity === "1") {
      const el = document.getElementById(id);

      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        clearInterval(waitForLanding);
      }
    }
  }, 200);

  setTimeout(() => clearInterval(waitForLanding), 6000);
}, []);

  return (
    <main>
      <Hero />
      <OurMission />
      <PioneerAI />
      {/* <VideoDemoSection /> */}
      {/* <BryBlockV4 /> */}
      {/* <DashboardDemo /> */}
      {/* <CaseStudy /> */}
      <TrustedBy />
      <Testimonials />
    </main>
  );
}
