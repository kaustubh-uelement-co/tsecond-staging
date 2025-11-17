"use client";
import dynamic from "next/dynamic";
const BryBlockV2 = dynamic(() => import("@components/landing/BryBlockV2"), {
  ssr: false,
});
import CaseStudy from "@components/landing/CaseStudy";
import DashboardDemo from "@components/landing/DashboardDemo";
import Hero from "@components/landing/Hero";
import OurMission from "@components/landing/OurMission";
import PioneerAI from "@components/landing/PioneerAI";
import Testimonials from "@components/landing/Testimonials";
import TrustedBy from "@components/landing/TrustedBy";
import VideoDemoSection from "@components/landing/VideoDemoSectionV2";
import BryBlockV4 from "@components/landing/BryBlockV4";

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
