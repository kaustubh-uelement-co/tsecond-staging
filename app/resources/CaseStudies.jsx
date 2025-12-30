"use client";
import { useRouter } from "next/navigation";
import Breadcrumb from "@components/global/Breadcrumb";
import Image from "next/image";
import { defenceText } from "utils/localize";

const CaseStudies = () => {
  const router = useRouter();
  const breadObj = {
    home: "/",
    "case studies": "/resources/case-studies",
  };
  return (
    <div className="pt-8 sm:pt-10 bg-[var(--white-gray)]">
      <div className="mb-6">
        <Breadcrumb breadObj={breadObj} />
      </div>

      <section className="w-full text-[var(--darkGray-white)] px-6 md:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 md:gap-12 max-w-7xl mx-auto py-6 sm:py-10 mb-6">
        <div className="flex-1">
          <h1 className="title sm:pb-3">
            Our <span className="text-purple-600">Solutions</span>
          </h1>
          <h5 className="mt-2 text-3xl md:text-[24px] font-semibold leading-tight">
            Where Tsecond delivers impact with innovation and reliability.
          </h5>
        </div>
        <div className="flex-1 space-y-4 md:space-y-6">
          <p className="text-gray-600 dark:text-gray-400">
            Tsecond delivers impactful solutions across diverse sectors,
            including Media &amp; Entertainment, Enterprise, Federal &amp;
            ${defenceText()}, Manufacturing and Aerospace.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Focus on innovation, security and scalability, our technology
            empowers organizations to manage critical data efficiently, enhance
            performance and drive digital transformation tailored to their
            industry needs.
          </p>
          <button
            className="gradient-bg-btn"
            onClick={() => navigate("/solutions")}
          >
            Know more about our Solutions
          </button>
        </div>
      </section>

      <section className="bg-[var(--eee-gray)] w-full container-padding py-10">
        <div className="flex flex-col md:flex-row items-start gap-10">
          {/* Left Side - Case Studies Content */}
          <div className="flex-1 md:w-1/2">
            <h2 className="title mb-2">
              Case Studies
            </h2>

            <div className="space-y-6">
              <div className="border-b border-gray-300 pb-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Optimizing Data Workflows
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We helped a leading enterprise cut processing times by 45%
                  using edge computing solutions. The system now scales
                  seamlessly across regions with minimal downtime.
                </p>
              </div>

              <div className="border-b border-gray-300 pb-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  AI-Powered Security
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  By deploying AI-driven analytics at the edge, our client
                  detected anomalies 3x faster and reduced operational risks
                  significantly.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="flex-1 md:w-1/2 flex justify-center">
            <img
                loading="lazy"
                src="/publicOPT/BRYCK_isolated.webp"
                alt="Case Studies illustration"
                className="rounded-[10px] w-full max-w-md h-auto object-contain"
              />
          </div>
        </div>
      </section>

      <section className="relative w-full flex items-center justify-center text-white px-6 md:px-20 bg-cover bg-center bg-[url(/publicOPT/cloud-bg.webp)] py-10 border-b border-b-gray-700">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 max-w-6xl w-full flex flex-col items-start gap-6 sm:gap-8">
          <div className="title">
            Our <span className="text-purple-400">Applications</span>
          </div>
          <div className="sub-title">
            Capture. Store. Move. <br /> Without limits.
          </div>
          <div className="p-6 border border-purple-500 rounded-[10px] bg-black/50 backdrop-blur-md max-w-md">
            <p className="text-gray-200">
              Bridge the gap between legacy data and modern infrastructure by
              enabling seamless integration, secure migration and real-time
              accessibility.
            </p>
            <p className="text-gray-200 mt-4">
              Empowering organizations to unlock the full value of their
              information assets and accelerate transformation with confidence.
            </p>
          </div>
          <button
            className="gradient-bg-btn"
            onClick={() => navigate("/applications")}
          >
            Know More about our Applications
          </button>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
