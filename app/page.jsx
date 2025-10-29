
"use client";
import BryBlockV2 from "../components/landing/BryBlockV2";
import CaseStudy from "../components/landing/CaseStudy";
import DashboardDemo from "../components/landing/DashboardDemo";
import Hero from "../components/landing/Hero";
import OurMission from "../components/landing/OurMission";
import PioneerAI from "../components/landing/PioneerAI";
import Testimonials from "../components/landing/Testimonials";
import TrustedBy from "../components/landing/TrustedBy";
import VideoDemoSection from "../components/landing/VideoDemoSection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <OurMission />
      <PioneerAI />
      <VideoDemoSection />
      <BryBlockV2 />
      <DashboardDemo />
      <CaseStudy />
      <TrustedBy />
      <Testimonials />
    </main>
  );
}
