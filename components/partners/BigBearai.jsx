"use client";

import Breadcrumb from "@components/global/Breadcrumb";
import React from "react";
import { defenceText } from "utils/localize";

const BigBearai = () => {
  const breadObj = {
    home: "/",
    Solutions: "/solutions",
    Partners: "/partners/bigbear-ai",
  };

  return (
    <>
      <section className="container-padding md:mb-16 mb-8">
        {/* Breadcrumb */}
        <div className="pt-10 mb-16">
          <Breadcrumb breadObj={breadObj} />
        </div>

        {/* Partnership Title Section */}
        <div className="flex flex-col items-center justify-center mb-12 md:mb-16">
          <div className="text-center w-full md:w-3/4 lg:w-2/3 px-4">
            <h2
              className="fl1 leading-tight"
              style={{
                background:
                  "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              BigBear.ai and Tsecond Partner to Deliver AI-Enabled Edge
              Infrastructure for the Battlefield
            </h2>
          </div>

          {/* Subtitle */}
          <h3 className="mt-6 fl2 !text-[18px] text-gray-600 dark:text-gray-300">
            October 13, 2025 • 9:15 AM EDT
          </h3>
        </div>

        {/* Section 1 – Introduction */}
        <div className="md:py-8 py-6 rounded-t-[10px] content-threesixty">
          <div className="container-padding">
            <p className="mb-6 leading-relaxed text-[#232323] dark:text-[#fff]">
              BigBear.ai (NYSE: BBAI), a leading provider of mission-ready AI
              solutions for national security, has announced a strategic
              partnership with Tsecond, Inc. to deliver AI-enabled edge
              infrastructure for mission-critical operations. The collaboration
              integrates BigBear.ai’s ConductorOS orchestration platform with
              Tsecond’s BRYCK platform, enabling U.S. national security
              organizations to deploy AI rapidly, securely, and reliably at the
              tactical edge.
            </p>

            <p className="leading-relaxed text-[#232323] dark:text-[#fff]">
              “Edge AI must be fast, secure, and simple to deploy under
              pressure,” said Kevin McAleenan, CEO of BigBear.ai. “Together with
              Tsecond, we’re enabling national security teams to process data
              within seconds, detect threats sooner, and make decisive, informed
              decisions even in disconnected environments.”
            </p>
          </div>
        </div>

        {/* Section 2 – Key Capabilities */}
        <div className="md:py-10 py-8 content-threesixty">
          <div className="container-padding">
            <h2
              className="fl1 mb-8"
              style={{
                background:
                  "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Mission-Ready Capabilities for the Tactical Edge
            </h2>

            <ul className="list-disc ml-6 text-[#232323] dark:text-[#fff] leading-relaxed space-y-3">
              <li>
                Accelerates situational awareness through real-time,
                multi-domain sensor data processing.
              </li>
              <li>
                Enhances detection and decision-making in contested or
                disconnected environments using local compute and storage for
                independent AI execution.
              </li>
              <li>
                Delivers enterprise-scale AI within compact, rapidly deployable
                systems.
              </li>
            </ul>

            {/* Executive Quote */}
            <div className="border-l-4 border-purple-600 pl-6 my-10">
              <p className="!italic text-[#232323] dark:text-[#fff] leading-relaxed">
                “This partnership brings AI capabilities closer to the mission
                by enabling faster situational awareness and more reliable
                operations at the edge. We’re giving warfighters the clarity and
                confidence they need to succeed.”
              </p>
              <p className="mt-4 fl2 !text-[18px]">
                — Sahil Chawla, CEO of Tsecond
              </p>
            </div>
          </div>
        </div>

        {/* Section 3 – Strategic Impact */}
        <div className="md:py-10 py-8 content-threesixty">
          <div className="container-padding">
            <h2
              className="fl1 leading-[1.15] mb-10"
              style={{
                background:
                  "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Advancing AI for National Security
            </h2>

            <p className="mb-6 leading-relaxed text-[#232323] dark:text-[#fff]">
              The combined solution simplifies deployment and management of AI
              systems at the tactical edge, enabling mission teams to operate
              without constant cloud connectivity. By unifying ruggedized
              storage, high-performance compute, and orchestrated AI workflows,
              Tsecond and BigBear.ai are creating a resilient, battlefield-ready
              AI ecosystem.
            </p>

            <p className="leading-relaxed text-[#232323] dark:text-[#fff]">
              This partnership strengthens the ability of U.S. forces to
              process, fuse, and analyze multi-domain sensor data in real time —
              accelerating threat detection and enabling rapid decision cycles
              in highly contested environments.
            </p>
          </div>
        </div>

        {/* Section 4 – About BigBear */}
        <div className="md:py-10 py-8 content-threesixty">
          <div className="container-padding">
            <h2
              className="fl1 mb-6"
              style={{
                background:
                  "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              About BigBear.ai
            </h2>

            <p className="mb-6 leading-relaxed text-[#232323] dark:text-[#fff]">
              BigBear.ai delivers mission-ready AI solutions for defense,
              national security, and critical infrastructure. Its ConductorOS
              platform orchestrates complex, distributed AI workflows, enabling
              customers to operationalize AI in high-pressure, real-world
              environments. BigBear.ai is headquartered in Virginia and publicly
              traded on the NYSE under the symbol BBAI.
            </p>
          </div>
        </div>

        {/* Section 5 – About Tsecond */}
        <div className="md:py-10 py-8 rounded-b-[10px] content-threesixty">
          <div className="container-padding">
            <h2
              className="fl1 mb-6"
              style={{
                background:
                  "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              About Tsecond
            </h2>

            <p className="mb-6 leading-relaxed text-[#232323] dark:text-[#fff]">
              Tsecond is a {defenceText()} technology company delivering
              hyper-converged, low-SWaP AI and data infrastructure for the
              tactical edge. Its flagship platform, BRYCK, combines
              petabyte-scale ruggedized storage with over 1,600 TOPS of AI
              compute in a compact 15-lb system. Tsecond enables secure
              AI-enabled data fusion, sensor analytics, and mission decision
              support in disconnected, austere environments.
            </p>

            <p className="leading-relaxed text-[#232323] dark:text-[#fff]">
              For more information about Tsecond and its technologies, contact:{" "}
              <span className="font-semibold">info@tsecond.ai</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default BigBearai;
