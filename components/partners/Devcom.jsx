import Breadcrumb from "@components/global/Breadcrumb";
import React from "react";

const Devcom = () => {
  const breadObj = {
    home: "/",
    Solutions: "/solutions",
    Partners: "/partners/devcom",
  };

  return (
    <>
      <section className="container-padding md:mb-16 mb-8">
        <div className="pt-10 mb-16">
          <Breadcrumb breadObj={breadObj} />
        </div>

        {/* Partnership Logo Header Section */}
        <div className="flex flex-col items-center justify-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-6 md:gap-8 mb-6 md:mb-12">
            <img
              src="/usecaseOPT/tsecond+C5ISR-white.png"
              alt="Tsecond and DEVCOM Partnership"
              className="w-auto h-8 md:h-14 dark:hidden"
            />
            <img
              src="/usecaseOPT/tsecond+C5ISR-darkmode.png"
              alt="Tsecond and DEVCOM Partnership"
              className="w-auto h-8 md:h-14 hidden dark:block"
            />
          </div>

          {/* Partnership Title */}
          <div className="text-center w-full md:w-3/4 lg:w-2/3 px-4">
            <h2
              className="text-[40px] leading-[1.15] md:text-[40px] font-mont-bold text-black dark:text-white"
              style={{
                background:
                  "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Tsecond Inc. Signs Cooperative Research & Development Agreement
              with U.S. Army DEVCOM C5ISR Center
            </h2>
          </div>
        </div>

        {/* Section 1 - Introduction */}
        <div className="md:py-8 py-4 rounded-t-[10px] content-threesixty">
          <div className="container-padding">
            {/* Author and Date */}
            <h3 className="font-mont-bold mb-4 text-black dark:text-white">
              November 24, 2025 | by Raj Iyer, Ph.D.
            </h3>

            <p className="text-lg text-[#000000] dark:text-gray-400 mb-6">
              Tsecond Inc., a defense tech company specializing in
              mission-critical, low SWaP edge AI and storage infrastructure,
              today announced it has entered into a Cooperative Research &
              Development Agreement (CRADA) with the U.S. Army Combat
              Capabilities Development Command (DEVCOM) Command, Control,
              Communications, Computers, Cyber, Intelligence, Surveillance, and
              Reconnaissance (C5ISR) Center.
            </p>

            <figure className="mb-8">
              <img
                loading="lazy"
                src="/usecaseOPT/tsecond-press-release.jpg"
                alt="Devcom solution illustration for edge intelligence"
                className="w-full h-auto rounded-[10px]"
              />
              <figcaption className="text-sm text-gray-500 mt-2 text-center">
                Devcom and Tsecond delivering resilient edge intelligence for
                defense and government operations
              </figcaption>
            </figure>

            <p className="text-lg text-[#000000] dark:text-gray-400 mb-6">
              The CRADA establishes a collaborative framework for evaluating the
              performance of Tsecond's reduced-SWaP (size, weight, and power) AI
              computing system in support of U.S. Army-relevant missions. The
              research effort will focus on assessing the execution of
              AI/ML-based Aided Target Detection and Recognition (AITDR) models
              under realistic operational workloads.
            </p>
          </div>
        </div>

        {/* Section 2 - Executive Quote */}
        <div className="md:py-10 py-4 content-threesixty">
          <div className="container-padding">
            <div className="border-l-4 border-purple-600 pl-6 mb-8">
              <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 italic leading-relaxed">
                "This collaboration with the U.S. Army C5ISR Center represents a
                significant milestone in advancing ruggedized, high-performance
                AI computing for defense applications. By combining our
                expertise in portable petabyte-scale storage and real-time AI
                inferencing with the Army's mission-driven requirements, we aim
                to accelerate the deployment of advanced solutions for the
                tactical edge."
              </p>
              <p className="text-base md:text-base text-[#000000] dark:text-gray-400 mt-4 font-semibold">
                — Dr. Raj Iyer, President, Global Public Sector Markets at
                Tsecond
              </p>
            </div>

            <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 leading-relaxed">
              The agreement, executed under the authority of the Federal
              Technology Transfer Act of 1986, will allow joint testing,
              demonstrations, and exploratory research between Tsecond and the
              C5ISR Center. The collaboration aligns with the Army's mission to
              advance next-generation technologies for intelligence,
              surveillance, and reconnaissance, ensuring U.S. forces maintain a
              decisive edge in contested and data-intensive environments.
            </p>
          </div>
        </div>

        {/* Section 3 - Research Scope */}
        <div className="md:py-10 py-4 content-threesixty">
          <div className="container-padding">
            {/* Full-width Heading with Gradient */}
            <h2
              className="text-[28px] leading-[1.15] md:text-[35px] w-full md:w-[100%] font-mont-bold mb-10 text-black dark:text-white text-center"
              style={{
                background:
                  "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Devcom-Enabled AI for Mission Intelligence
            </h2>

            {/* Two Column Layout – Text Left, Image Right */}
            <div className="flex flex-wrap items-start gap-8 mb-8">
              {/* Left Column - Text Content */}
              <div className="flex-1 min-w-[300px]">
                <h3 className="text-[24px] md:text-[32px] font-mont-bold mb-4 dark:text-white text-black">
                  AI-Driven Insights with Devcom and Tsecond
                </h3>

                <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 text-justify leading-relaxed md:w-[80%]">
                  Devcom and Tsecond work together to bring advanced AI and data
                  processing capabilities directly to the tactical edge,
                  enabling defense and government teams to act on critical
                  information in real time. By combining ruggedized storage,
                  secure data movement, and accelerated analytics, the solution
                  transforms raw sensor data into mission-ready intelligence,
                  even in bandwidth-constrained or disconnected environments.
                  <br />
                  <br />
                  This integrated architecture supports high-rate streams from
                  full-motion video, radar, and other ISR platforms, applying AI
                  models for detection, classification, and alerting without
                  needing constant connectivity to central data centers. The
                  result is faster decisions, reduced analyst workload, and a
                  more resilient intelligence pipeline that keeps pace with
                  rapidly evolving mission demands.
                </p>
              </div>

              {/* Right Column - Image */}
              <div className="flex-shrink-0 w-full md:w-[450px] ">
                <figure>
                  <img
                    loading="lazy"
                    src="/usecaseOPT/BryckDevcom.png"
                    alt="Devcom and Tsecond powering AI-driven mission intelligence at the tactical edge"
                    className="rounded-[10px] w-full h-auto mb-3"
                  />
                  <figcaption className="text-sm text-gray-500 mt-2 text-center">
                    Devcom and Tsecond streamlining secure mission data
                    workflows from collection to decision.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4 - Strategic Benefits */}
        <div className="md:py-10 py-4 content-threesixty">
          <div className="container-padding">
            <h2
              className="text-[28px] leading-[1.15] md:text-[35px] font-mont-bold mb-10 text-black dark:text-white"
              style={{
                background:
                  "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Strategic Benefits and Future Development
            </h2>

            <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 mb-6 leading-relaxed">
              For Tsecond, the CRADA represents an opportunity to incorporate
              direct field feedback into future iterations of its products,
              ensuring its edge AI infrastructure continues to meet the
              stringent performance, security, and interoperability standards
              demanded by modern defense operations.
            </p>

            <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 mb-6 leading-relaxed">
              The collaboration enables real-world validation of BRYCK's
              capabilities in mission-critical scenarios, providing valuable
              insights that will shape the next generation of edge AI solutions
              for defense applications. By working directly with the Army's
              premier research and development organization, Tsecond gains
              access to operational requirements and use cases that are
              essential for developing technology solutions that truly meet
              warfighter needs.
            </p>

            <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 leading-relaxed">
              The CRADA has an initial duration of three years, with the
              potential for extension up to five years, allowing for
              comprehensive testing and iterative development cycles.
            </p>
          </div>
        </div>

        {/* Section 5 - About Tsecond */}
        <div className="md:py-10 py-4 rounded-b-[10px] content-threesixty">
          <div className="container-padding">
            <h2
              className="text-[28px] leading-[1.15] md:text-[35px] font-mont-bold mb-6 text-black dark:text-white"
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

            <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 mb-6 leading-relaxed">
              Tsecond is a defense tech company specializing in
              mission-critical, low SWaP edge AI and storage infrastructure. Its
              flagship product, BRYCK, is engineered for secure, high-speed, and
              rugged edge AI processing, enabling customers to operate
              efficiently in the most complex and mission-critical environments.
            </p>

            <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 leading-relaxed">
              For more information about Tsecond and its BRYCK platform, please
              contact pr@tsecond.ai.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
export default Devcom;
