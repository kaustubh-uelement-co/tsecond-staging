"use client";
import Breadcrumb from "@components/global/Breadcrumb";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Partners() {
  const router = useRouter();

  const breadObj = {
    home: "/",
    Solutions: "/solutions",
    Partners: "/solutions/partners",
  };

  return (
    <section className="container-padding md:mb-16 mb-8">
      <div className="pt-10 mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div>

      {/* Partnership Logo Header Section */}
      <div className="flex flex-col items-center justify-center mb-12 md:mb-16">
        <div className="flex items-center justify-center gap-6 md:gap-8 mb-6 md:mb-12">
          <Image
            loading="lazy"
            src="/usecaseOPT/tsecond+nvidia.webp"
            alt="Tsecond and NVIDIA Partnership"
            width={300}
            height={48}
            className="w-auto h-8 md:h-12"
          />
        </div>

        {/* Partnership Title */}
        <div className="text-center w-full md:w-3/4 lg:w-2/3 px-4">
          <h2
            className="text-[24px] leading-[1.15] md:text-[40px] font-mont-bold text-black dark:text-white"
            style={{
              background:
                "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Tsecond Collaborates with NVIDIA to Advance Security & Mission
            Critical Intelligence
          </h2>
        </div>
      </div>

      {/* Section 1 - Full Width Image with Text */}
      <div className="md:py-8 py-4 rounded-t-[10px] content-threesixty ">
        <div className="container-padding">
          {/* Author and Date */}
          <h3 className="font-mont-bold mb-4 text-black dark:text-white">
            October 28, 2025 | by Raj Iyer, Ph.D.
          </h3>

          <p className="text-lg text-[#000000] dark:text-gray-400 mb-6">
            With NVIDIA BlueField DPUs and NVIDIA RTX 4000 GPUs, Tsecond
            delivers accelerated ISR, enabling real-time intelligence and
            analytics at the edge.
          </p>

          {/* Full-width Image */}
          <Image
            loading="lazy"
            src="/usecaseOPT/partner1.webp"
            alt="Partnership"
            width={1200}
            height={675}
            className="w-full h-auto rounded-[10px] mb-8"
          />

          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            In today’s security and government operations, data is vital to
            intelligence. Modern ISR platforms can generate 10-20 terabytes of
            full-motion video per mission, while cyber monitoring systems may
            log multiple petabytes annually, and satellite imagery collections
            often exceed 50 terabytes in a single day. The challenge is not just
            capturing this data—it is securely storing, transporting, and
            analyzing it fast enough to drive actionable decisions, often in
            disconnected, bandwidth-constrained, or high-risk environments.
          </p>
        </div>
      </div>

      {/* Section 2 - BRYCK AI Mini.GPU with side-by-side layout */}
      <div className="md:py-10 py-4 content-threesixty ">
        <div className="container-padding">
          {/* Full-width text at top */}
          {/* <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 mb-8 leading-relaxed">
            With NVIDIA BlueField DPUs and NVIDIA RTX 4000 GPUs, Tsecond delivers accelerated ISR, enabling real-time intelligence and analytics at the edge.
          </p> */}

          {/* Image and Text Side by Side */}
          <div className="flex flex-row flex-wrap items-center gap-8 mb-8">
            {/* Left Side - Image */}
            <div className="flex-shrink-0 w-full md:w-[300px] !items-center my-auto">
              <Image
                loading="lazy"
                src="/usecaseOPT/bryck-ai-mini-with-logo.webp"
                alt="BRYCK AI Mini GPU"
                width={300}
                height={300}
                className="rounded-[10px] w-full h-auto md:ml-[8rem]"
              />
            </div>
            {/* <div className="flex-shrink-0 w-full md:w-[300px] !items-center my-auto">
              <Image
                loading="lazy"
                src="/usecaseOPT/BRYCK-AI-Mini-GPU-right.webp"
                alt="BRYCK AI Mini GPU"
                className="rounded-[10px] w-full h-auto"
              />
            </div> */}

            {/* Right Side - Text Content */}
            <div className="flex-1 min-w-[300px] justify-items-end">
              <p className="text-base md:text-lg text-[#000000] text-justify dark:text-gray-400 mb-4 leading-relaxed md:w-[80%]">
                Tsecond addresses these challenges with the BRYCK AI Mini.GPU, a
                hyperconverged compact edge AI and storage solution designed for
                challenging environments, particularly those with limited or
                unreliable network connectivity. Designed specifically to
                operate in low Size Weight and Power (SwaP) environments, the
                BRYCK AI Mini.GPU offers petabyte-scale storage in the smallest
                form factor available in the market today. It tackles data
                processing, security, and ingest speed at forward-deployed
                sites. <br />
                <br />
                The BRYCK AI Mini.GPU's key innovation lies in harnessing the
                combined acceleration capabilities of the{" "}
                <a
                  href="https://www.nvidia.com/en-us/networking/products/data-processing-unit/"
                  className="text-blue-500 underline"
                >
                  NVIDIA BlueField-3 Data Processing Unit (DPU)
                </a>{" "}
                and{" "}
                <a
                  href="https://www.nvidia.com/en-us/products/workstations/rtx-4000/"
                  className="text-blue-500 underline"
                >
                  NVIDIA RTX 4000 GPU
                </a>{" "}
                to deliver high-performance edge computing. This enables secure,
                high-volume data collection, transport, and processing from the
                point of collection to central facilities without relying on
                continuous network connectivity.
              </p>
            </div>
          </div>

          {/* Bottom Two Paragraphs - Full Width */}
          <div className="w-full">
            {/* <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 mb-4 leading-relaxed">
              GPU offers petabyte-scale storage in the
              smallest form factor available in the market today. It tackles data processing, security, and
              ingest speed at forward-deployed sites. The BRYCKAI Mini.GPU's key innovation lies in
              harnessing the combined acceleration capabilities of the NVIDIA BlueField-3 Data Processing
              Unit (DPU) and NVIDIA RTX 4000 GPU to deliver high-performance edge computing. This
              enables secure, high-volume data collection, transport, and processing from the point of
              collection to central facilities without relying on continuous network connectivity.

            </p> */}
            <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 leading-relaxed">
              Built from the ground-up for demanding operational environmental
              conditions, BRYCK AI Mini.GPU withstands shock, vibration, and
              temperature extremes, making it deployable across mobile,
              airborne, and maritime operation. By shifting security and
              data-movement tasks to BlueField, the BRYCK rapidly captures,
              transports, and consolidates intelligence, even where bandwidth is
              measured in kilobits per second or where connectivity is
              completely nonexistent.
            </p>
          </div>
        </div>
      </div>

      {/* Section 3 - BlueField DPU (Full Width Layout) */}
      <div className="md:py-10 py-4 content-threesixty  ">
        <div className="container-padding">
          {/* Full-width Heading */}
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
            Accelerating Secure Data Management with <br />
            NVIDIA BlueField DPU
          </h2>

          {/* Full-width Image */}
          <Image
            loading="lazy"
            src="/usecaseOPT/partner2.webp"
            alt="NVIDIA BlueField DPU"
            width={1200}
            height={675}
            className="rounded-[10px] w-full h-auto mb-8"
          />

          {/* Paragraph 1 */}
          <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 mb-4 leading-relaxed">
            NVIDIA BlueField DPU is an accelerated infrastructure platform that
            revolutionizes secure and efficient data management in
            high-performance and mission-critical environments. By offloading
            core infrastructure and security workloads from traditional CPUs,
            BlueField enables line-rate data encryption, accelerated networking,
            and isolated access control within a dedicated hardware environment.
            It’s hardware crypto acceleration facilitates real-time encryption
            and decryption with minimal latency, safeguarding sensitive datasets
            throughout their journey from edge collection to centralized
            processing. <br />
            <br />
            With distinct, purpose-built hardware acceleration engines for
            infrastructure and security operations, BlueField enables
            independent offloading of these tasks from the host CPU. This
            improves efficiency for analytics workloads and provides secure,
            isolated processing to meet stringent government compliance
            standards. This powerful combination of high bandwidth, host
            isolation, and in-line security makes BlueField an ideal foundation
            for demanding applications in geospatial intelligence, secure
            maritime chart processing, and airborne data workflows.
          </p>
        </div>
      </div>

      {/* Section 4 - AI-Driven Insights (Text Left, Image Right) */}
      <div className="md:py-10 py-4 content-threesixty  ">
        <div className="container-padding">
          {/* Two Column Layout */}
          <div className="flex flex-wrap items-start gap-8 mb-8">
            {/* Left Column - Text Content */}
            <div className="flex-1 min-w-[300px]">
              <h3 className="text-[24px] md:text-[32px] font-mont-bold mb-4 dark:text-white text-black">
                AI-Driven Insights processed with NVIDIA RTX 4000 GPU
              </h3>

              <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 text-justify leading-relaxed md:w-[80%]">
                The NVIDIA RTX 4000 GPU delivers powerful parallel computing and
                AI acceleration engineered for edge and high-performance data
                applications. With its advanced Tensor Cores and AI-optimized
                frameworks, it enables rapid analysis and processing of large
                datasets including satellite imagery, bathymetry, LiDAR, and
                other sensor data. RTX 4000 dramatically increases throughput
                for AI-driven analysis such as feature extraction,
                classification, segmentation, and anomaly detection, enabling
                faster and more accurate results in the field.
                <br />
                <br />
                By combining this acceleration with efficient energy use and
                compact design, with parallel computing capabilities and AI
                acceleration, the RTX 4000 enables rapid analysis and processing
                of large datasets, even in field environments with limited
                connectivity. The result is a seamless, high-speed bridge from
                data capture to actionable intelligence.
              </p>
            </div>

            {/* Right Column - Image */}
            <div className="flex-shrink-0 w-full md:w-[500px]">
              <Image
                loading="lazy"
                src="/usecaseOPT/NVIDIA BlueFieldv2.webp"
                alt="NVIDIA RTX 4000"
                width={500}
                height={400}
                className="rounded-[10px] w-full h-auto mb-3"
              />
              <p className="text-center font-black text-[30px] text-black dark:text-white text-lg">
                NVIDIA BlueField
              </p>
            </div>
          </div>

          {/* Bottom Full-Width Paragraph */}
          {/*  */}
        </div>
      </div>

      {/* Section 5 - Mission-Critical Applications (Full Width) */}
      <div className="md:py-10 py-4 content-threesixty  ">
        <div className="container-padding">
          {/* Full-width Heading with Gradient */}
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
            Mission-Critical Applications and Deployment Scenarios
          </h2>

          {/* Full-width Image */}
          <Image
            loading="lazy"
            src="/usecaseOPT/partner3.webp"
            alt="Mission-Critical Applications"
            width={1200}
            height={675}
            className="rounded-[10px] w-full h-auto mb-8"
          />

          {/* Full-width Paragraph */}
          <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 leading-relaxed">
            Tsecond supports mission-critical deployments for the public sector
            with cutting-edge technology that enables secure, high-performance
            data processing and analysis, including:
            <br />
            <br />
            <ul className="list-disc pl-6 md:pl-8 space-y-2">
              <li>
                <span className="font-semibold">
                  Secure ENC Processing for Government Agencies:
                </span>
                &nbsp;Accelerates and secures electronic navigational chart
                workflows by encrypting data at line speed and using AI
                analytics for faster validation and standardization.
              </li>
              <li>
                <span className="font-semibold">
                  Geospatial Data Capture & Processing:
                </span>
                &nbsp;Enables efficient ingestion and analysis of vast satellite
                and GIS datasets directly at the point of collection, delivering
                faster insights and secure transfer to central systems.
              </li>
              <li>
                <span className="font-semibold">Airborne Data Workflows:</span>
                &nbsp;Powers onboard data processing for UAV and aircraft sensor
                systems, offering rugged, real-time encryption and analytics
                while maintaining relentless throughput in disconnected or
                high-intensity conditions.
              </li>
            </ul>
            {/* ● Secure ENC Processing for Government Agencies: Accelerates and secures
electronic navigational chart workflows by encrypting data at line speed and using AI
analytics for faster validation and standardization. <b />
● Geospatial Data Capture & Processing: Enables efficient ingestion and analysis of
vast satellite and GIS datasets directly at the point of collection, delivering faster insights
and secure transfer to central systems. <b />
● Airborne Data Workflows: Powers onboard data processing for UAV and aircraft
sensor systems, offering rugged, real-time encryption and analytics while maintaining
relentless throughput in disconnected or high-intensity conditions. */}
          </p>
        </div>
      </div>

      {/* Section 6 - Futureproofing with Next-Generation Technology */}
      <div className="md:py-10 py-4 content-threesixty  ">
        <div className="container-padding">
          {/* Heading */}
          <h3 className="text-[24px] md:text-[28px] font-mont-bold  mb-4 dark:text-white text-black">
            Futureproofing with Next-Generation Technology
          </h3>

          {/* Paragraph 1 */}
          <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 mb-6 leading-relaxed">
            As Tsecond continues to push the boundaries of edge intelligence
            with BRYCK AI Mini.GPU, the integration of NVIDIA's latest
            technology remains a key factor in ongoing innovation. With the
            upcoming release of{" "}
            <a
              href="https://blogs.nvidia.com/blog/bluefield-4-ai-factory/"
              className="text-blue-500 underline"
            >
              NVIDIA BlueField-4
            </a>
            , we can anticipate even greater advancements in data processing and
            security at the edge.
          </p>

          {/* Bold Heading for List */}
          <h4 className="text-[24px] md:text-[28px] font-mont-bold mb-4 dark:text-white text-black">
            We expect BRYCK AI Mini.GPU to build upon the successes of its
            predecessor by offering:
          </h4>

          {/* Bullet List */}
          <ul className="list-disc list-inside text-base md:text-lg text-[#000000] dark:text-gray-400 mb-6 leading-relaxed space-y-2">
            <li>
              {" "}
              Enhanced performance capabilities for real-time data processing in
              even more demanding environments
            </li>
            <li>
              Improved security features to address evolving threats in
              intelligence operations
            </li>
            <li>
              Greater efficiency in handling the increasingly large datasets
              generated by modern ISR platforms and other sensor systems
            </li>
          </ul>

          {/* Paragraph 2 - Full Width */}
          <p className="text-base md:text-lg text-[#000000] dark:text-gray-400 leading-relaxed">
            The integration of BlueField-4 with BRYCK AI Mini.GPU will further
            accelerate the consolidation of intelligence, reduce latency, and
            enhance the overall security posture of mission-critical operations.
            As the defense and intelligence communities continue to rely on
            actionable intelligence at the edge, solutions like BRYCK AI
            Mini.GPU, empowered by next-generation DPUs like BlueField-4, will
            be crucial in meeting these challenges head-on.
          </p>
        </div>
      </div>

      {/* Conclusion Section */}
      <div className="md:py-10 py-4 rounded-b-[10px] content-threesixty ">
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
            Conclusion
          </h2>
          <p className="text-lg text-[#000000] dark:text-gray-400 mb-6">
            Tsecond's BRYCK AI Mini.GPU, powered by NVIDIA BlueField DPU
            revolutionizes the way intelligence communities handle
            mission-critical data at the edge. By providing secure, rugged, and
            high-performance solutions, Tsecond enables faster decision-making
            and more effective operations. As DPU and GPU technology continue to
            evolve with advancements like BlueField-4 and NVIDIA RTX PRO 6000
            Server Edition, we can expect even greater capabilities in the
            future.
          </p>
        </div>
      </div>
    </section>
  );
}
