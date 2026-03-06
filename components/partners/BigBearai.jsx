"use client";

import Breadcrumb from "@components/global/Breadcrumb";
import { defenceText } from "utils/localize";

const BigBearPress = () => {
  const breadObj = {
    home: "/",
    Solutions: "/solutions",
    Partners: "/partners/bigbear-ai",
  };

  const handleShare = async () => {
    if (typeof window === "undefined") return;

    const shareData = {
      title:
        "Tsecond & BigBear.ai Collaborate to Enable Next-Generation Edge Infrastructure",
      text: "Tsecond has announced a strategic partnership with BigBear.ai to enable next-generation, mission-ready AI and edge infrastructure for national security and defense operations.",
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        alert("Link copied to clipboard");
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  return (
    <>
      <section className="container-padding md:mb-16 mb-8">
        <div className="md:pt-10 pt-8 md:mb-16">
          <Breadcrumb breadObj={breadObj} />
        </div>

        {/* Partnership Logo Header Section */}
        <div className="flex flex-col items-center justify-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-6 md:gap-8 mb-6 md:mb-12">
            <img
              src="/usecaseOPT/tsecond+bigbear-white.png"
              alt="Tsecond and BigBear.ai Partnership"
              className="w-auto h-8 md:h-14"
            />
          </div>

          {/* Partnership Title */}
          <div className="text-center w-full md:w-3/4 lg:w-2/3 px-4">
            <h2 className="fl1 gradient-text">
              Tsecond & BigBear.ai Collaborate to Enable Next-Generation Edge
              Infrastructure
            </h2>
          </div>
        </div>

        {/* Section 1 - Introduction */}
        <div className="md:py-8 py-6 rounded-t-[10px] content-threesixty">
          <div className="container-padding">
            {/* Author and Date */}
            <h3 className="mb-4 fl2 !text-[18px]">By Author | 28 Oct 2025</h3>

            <p className="mb-6 text-[#232323] dark:text-[#fff]">
              Tsecond is proud to announce a strategic partnership with
              BigBear.ai, a leader in mission ready artificial intelligence for
              national security. Together, we are redefining how AI is deployed,
              executed and scaled at the tactical edge.
            </p>

            {/* First Section Image */}
            <figure className="mb-4">
              <img
                loading="lazy"
                src="/usecaseOPT/bbai1.webp"
                alt="Tsecond and BigBear partnership introduction"
                className="w-full h-auto rounded-[10px]"
              />
            </figure>

            <div className="flex flex-col items-end justify-end pb-3 sm:py-4 border-b border-[var(--ebeb-gray)] mb-6 sm:mb-8 gap-4 sm:gap-0">
              <button
                className="flex flex-col items-center gap-1.5 sm:gap-2 text-[var(--muted)] hover:text-purple-600 transition-colors fl4"
                onClick={handleShare}
              >
                <img src="/forward.svg" alt="" className="size-7 md:size-10" />
                <span>Share</span>
              </button>
            </div>

            <p className="mb-6 text-[#232323] dark:text-[#fff]">
              This partnership brings the strength of Tsecond s BRYCKTM
              hyperconverged edge platform together with BigBear.ai s
              ConductorOS orchestration platform enabling ${defenceText()} and
              national security teams to run AI with unmatched speed,
              reliability and resilience, even in disconnected or contested
              environments.
            </p>
          </div>
        </div>

        {/* Joint Value Proposition */}
        <div className="md:py-8 py-6 content-threesixty">
          <div className="container-padding">
            <h2 className="fl1 mb-6 gradient-text w-fit">
              Joint value proposition
            </h2>

            {/* Joint Value Proposition Image */}
            <figure className="mb-8">
              <img
                loading="lazy"
                src="/usecaseOPT/bbai2.webp"
                alt="Joint value proposition between Tsecond and BigBear.ai"
                className="w-full h-auto rounded-[10px]"
              />
            </figure>

            <p className="mb-6 text-[#232323] dark:text-[#fff]">
              Together, BigBear.ai and Tsecond provide a mission ready stack
              that unites vendor agnostic AI orchestration with compact, high
              performance edge hardware, where ConductorOS delivers intelligent
              control over distributed sensors, data flows and AI models while
              BRYCK brings petabyte scale rugged storage and massive AI compute
              into a sub-15 lb deployable form factor. Key benefits for{" "}
              {defenceText()} and national security teams include real time
              multi domain sensor fusion and analytics to accelerate situational
              awareness and targeting, local execution of AI models in DDIL
              (denied, degraded, intermittent, limited) environments to reduce
              dependence on cloud connectivity and rapid re tasking and remote
              orchestration of AI workloads across heterogeneous edge devices
              and platforms.
            </p>
          </div>
        </div>

        {/* Technology Highlights */}
        <div className="md:py-8 py-6 content-threesixty">
          <div className="container-padding">
            <h2 className="fl1 mb-6 gradient-text w-fit">
              Technology highlights
            </h2>

            <p className="mb-4 text-[#232323] dark:text-[#fff]">
              Conductor OS (BigBear.ai): A distributed AI and sensor
              orchestration platform designed for mission ready edge systems,
              enabling any model, any hardware deployment with remote
              configuration, open architecture and vendor agnostic
              interoperability across sensors, data sources and applications.​​
            </p>

            <p className="mb-6 text-[#232323] dark:text-[#fff]">
              BRYCK (Tsecond): A hyperconverged edge AI platform that combines
              up to petabyte scale ruggedized storage with over 1,600 TOPS of
              compute in a compact, low‐SWaP system, enabling real time AI
              inferencing and data fusion directly at the point of collection.
            </p>
          </div>
        </div>

        {/* Conclusion */}
        <div className="md:py-8 py-6 rounded-b-[10px] content-threesixty">
          <div className="container-padding">
            <h2 className="fl1 mb-6 gradient-text w-fit">Conclusion</h2>

            <p className="mb-6 text-[#232323] dark:text-[#fff]">
              Tseconds BRYCK AI Mini.GPU, powered by NVIDIA BlueField DPU
              revolutionizes the way intelligence communities handle mission
              critical data at the edge. By providing secure, rugged and high
              performance solutions, Tsecond enables faster decision making and
              more effective operations. As DPU and GPU technology continue to
              evolve with advancements like BlueField-4 and NVIDIA RTX PRO 6000
              Server Edition, we can expect even greater capabilities in the
              future.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default BigBearPress;
