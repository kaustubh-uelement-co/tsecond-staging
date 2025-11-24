"use client";
import dynamic from "next/dynamic";
import CaseStudy from "@components/landing/CaseStudy";
import DashboardDemo from "@components/landing/DashboardDemoV3";
import Hero from "@components/landing/Hero";
import OurMission from "@components/landing/OurMission";
import PioneerAI from "@components/landing/PioneerAI";
import Testimonials from "@components/landing/Testimonials";
import TrustedBy from "@components/landing/TrustedBy";
import VideoDemoSection from "@components/landing/VideoDemoSectionV2";
import BryBlockV4 from "@components/landing/BryBlockV4Alternate";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <OurMission />
      <PioneerAI />
      <VideoDemoSection />
      <BryBlockV4 />
      <DashboardDemo />
      <CaseStudy />
      <TrustedBy />
      <Testimonials />
    </main>
  );
}
