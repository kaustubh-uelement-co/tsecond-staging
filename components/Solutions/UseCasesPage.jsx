"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Breadcrumb from "@components/global/Breadcrumb";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const applicationData = {
  "distributed-command-control": {
    title: "Use Cases",
    breadcrumbPath: "/solutions",
    sections: [
      {
        imgTitle: "Distributed Command and Control",
        img: "/applicationsOPT/Autonomousguidanceandnavi.webp",
        title: "Unified Command. Instant Decisions. Total Domain Control.",
        text: "Our intelligent command platforms deliver distributed mission control with real-time communication and AI-driven decision support. Built to synchronize operations across air, land, sea, and cyber domains, it ensures resilient and adaptive command structures. This application empowers leaders to act quickly, even in complex and contested environments.",
        btn: "Book A Demo",
      },
      {
        imgTitle: "Autonomous Guidance and Navigation of Unmanned Systems",
        img: "/applicationsOPT/Autonomousguidance.webp",
        title: "Real-time Tactical Decision Support Systems",
        text: "Enable field commanders with AI-assisted decision-making tools that process battlefield intelligence, troop movements, and resource allocation in real-time. Our platform provides strategic recommendations and tactical options based on current operational conditions and mission objectives.",
        btn: "Book A Demo",
      },
      {
        imgTitle: "Safeguard National Security Data",
        img: "/applicationsOPT/safeguardnational.webp",
        title: "Joint Operations Command Integration",
        text: "Coordinate complex multi-domain operations across land, sea, air, space, and cyber domains with unified command interfaces. Our system ensures seamless communication and synchronized execution between different military branches and allied forces.",
        btn: "Book A Demo",
      },
      {
        imgTitle: "Critical Infrastructure Protection",
        img: "/applicationsOPT/criticalinfrastructure protection.webp",
        title: "Emergency Response & Crisis Coordination",
        text: "Manage large-scale emergency responses and crisis situations with centralized command and control capabilities. Our platform coordinates multiple agencies, resources, and response teams while maintaining situational awareness and operational effectiveness.",
        btn: "Book A Demo",
      },
      {
        imgTitle:
          "Synthetic Simulation & Training in Multi-domain Environments",
        img: "/applicationsOPT/multidomainsensor.webp",
        title: "Real-time Autonomous Management of Unmanned Systems",
        text: "We enable drones, ground vehicles, and robotic platforms with advanced AI navigation. Achieve obstacle avoidance, mission routing, and real-time autonomy even in GPS-denied or adversarial conditions. Designed for critical missions, our solutions deliver unmatched precision, adaptability, and operational safety.",
        btn: "Book A Demo",
      },
      {
        imgTitle:
          "Multi-domain Sensor Data Collection, Analysis & Forecasting at the Edge",
        img: "/applicationsOPT/multidomain sensondata.webp",
        title: "Advanced Drone Swarm Coordination",
        text: "Orchestrate multiple autonomous aerial vehicles with intelligent swarm algorithms that enable collective decision-making and mission execution. Our systems provide seamless coordination between drones, ensuring optimal coverage, collision avoidance, and mission success even in dynamic environments.",
        btn: "Book A Demo",
      },
      {
        imgTitle: "Contested Logistics",
        img: "/applicationsOPT/generated-image.webp",
        title: "Autonomous Ground Vehicle Navigation",
        text: "Deploy unmanned ground vehicles with advanced pathfinding and terrain analysis capabilities. Our AI-driven navigation systems adapt to changing environments, obstacles, and mission parameters while maintaining operational security and stealth requirements.",
        btn: "Book A Demo",
      },
      {
        imgTitle: "Object Detection Using Computer Vision",
        img: "/applicationsOPT/objectdetection.webp",
        title: "Air-gapped Protection for Sensitive Information",
        text: "Our AI-powered data protection ensures the security of classified and sensitive information through air-gapped systems. By combining real-time monitoring, advanced encryption, and anomaly detection, we defend against evolving cyber threats. This application safeguards mission-critical operations and reinforces national defense strategies with zero network connectivity.",
        btn: "Book A Demo",
      },
      {
        imgTitle: "GIS Data Mapping",
        img: "/applicationsOPT/Gisdatamapping.webp",
        title: "Intelligent Document Classification & Redaction",
        text: "Automatically classify, tag, and redact sensitive information in documents using advanced AI models. Our system identifies personally identifiable information (PII), classified data markers, and sensitive content while maintaining document integrity and operational workflow efficiency.",
        btn: "Book A Demo",
      },
      {
        imgTitle: "Offline Chatbots with Generative AI",
        img: "/applicationsOPT/offlinechatbot.webp",
        title: "Behavioral Anomaly Detection for Insider Threats",
        text: "Monitor user behavior patterns and data access to identify potential insider threats and unauthorized activities. Our AI-driven system learns normal user behavior and flags anomalous activities that could compromise national security data integrity.",
        btn: "Book A Demo",
      },
    ],
  },
};

const UseCasesPage = () => {
  const router = useRouter();
  const breadObj = {
    home: "/",
    Solutions: "/solutions",
    uses: "/solutions",
  };

  const data = applicationData["distributed-command-control"];

  const mainUseCases = [
    "Distributed Command and Control",
    "Autonomous Guidance and Navigation of Unmanned Systems",
    "Safeguard National Security Data",
    "Critical Infrastructure Protection",
    "Synthetic Simulation & Training in Multi-domain Environments",
    "Multi-domain Sensor Data Collection, Analysis & Forecasting at the Edge",
    "Contested Logistics",
    "Object Detection Using Computer Vision",
    "GIS Data Mapping",
    "Offline Chatbots with Generative AI",
  ];

  const orderedSections = mainUseCases
    .map((title) => data.sections.find((section) => section.imgTitle === title))
    .filter(Boolean);

  const sectionsBeforeOther = orderedSections.slice(0, 2);
  const sectionsAfterOther = orderedSections.slice(2);

  const featuredUseCases = [
    orderedSections[3],
    orderedSections[4],
    orderedSections[5],
  ].filter(Boolean);

  return (
    <div className="bg-white dark:bg-[#323232] min-h-screen">
      {/* <div className="pt-10 mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div> */}

      <HeroSection showBreadcrumb={true} breadObj={breadObj} />
      <IntroSection />

      <div className="container-padding pb-4 bg-white dark:bg-[#323232]">
        <h1 className="title text-center md:text-left text-black dark:text-white">
          Use Cases
        </h1>
      </div>

      {/* First 2 Use Cases */}
      {sectionsBeforeOther.map((section, index) => (
        <UseCaseSection
          key={index}
          section={section}
          index={index}
          router={router}
        />
      ))}

      {/* Other Use Cases Section */}
      <OtherUseCasesSection useCases={featuredUseCases} router={router} />

      {/* Remaining Use Cases */}
      {sectionsAfterOther.map((section, index) => (
        <UseCaseSection
          key={index + 2}
          section={section}
          index={index + 2}
          router={router}
        />
      ))}
    </div>
  );
};

const HeroSection = ({ showBreadcrumb = false, breadObj }) => {
  return (
    <div className="relative h-[400px] md:h-[500px] overflow-hidden flex items-center justify-center">
      <Image
        src="/applicationsOPT/solutionHeroSectionimg.png"
        alt="Hero Background"
        fill
        className="object-cover"
        priority
        loading="eager"
        sizes="100vw"
        quality={85}
      />

      <div className="absolute inset-0 bg-black/60 dark:bg-black/70"></div>

      {showBreadcrumb && (
        <div className="absolute top-6 md:top-10 left-1/2 -translate-x-1/2 z-20">
          <Breadcrumb breadObj={breadObj} />
        </div>
      )}

      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          NO CLOUD DEPENDENCY.
          <br />
          NO COMPROMISE.
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto">
          Empowering real-time intelligence at the Edge—secure, air-gapped, and
          built for the world's toughest environments.
        </p>
      </div>
    </div>
  );
};

const IntroSection = () => {
  const router = useRouter();

  return (
    <div className="bg-white dark:bg-[#323232] py-16">
      <div className="container-padding">
        <div className="flex flex-col-reverse lg:flex-row gap-12">
          <div className="flex-1">
            <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg mb-6 leading-relaxed text-center lg:text-left">
              Our advanced Edge AI and storage platforms are engineered for the
              most demanding conditions disconnected, power-denied, and
              communication restricted.
            </p>

            <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg mb-8 leading-relaxed text-center lg:text-left">
              From Rugged & compact devices to petabyte-scale systems:
            </p>

            <div className="flex flex-row items-center justify-between gap-2 md:gap-0 mb-8 bg-[#eeeeee] dark:bg-[#444444] rounded-lg overflow-hidden p-4 md:p-6">
              <div className="flex-1 text-center lg:text-left">
                <p className="text-gray-800 dark:text-gray-200 font-medium text-[10px] md:text-base">
                  Onboard AI inferencing for instant insights
                </p>
              </div>

              <div className="w-px h-12 md:h-16 bg-gray-400 dark:bg-gray-600 mx-2 md:mx-4"></div>

              <div className="flex-1 text-center lg:text-left">
                <p className="text-gray-800 dark:text-gray-200 font-medium text-[10px] md:text-base">
                  Massive local storage for uninterrupted data capture
                </p>
              </div>

              <div className="w-px h-12 md:h-16 bg-gray-400 dark:bg-gray-600 mx-2 md:mx-4"></div>

              <div className="flex-1 text-center lg:text-left">
                <p className="text-gray-800 dark:text-gray-200 font-medium text-[10px] md:text-base">
                  Seamless data mobility across domains
                </p>
              </div>
            </div>

            <div className="flex justify-center lg:justify-start">
              <div className="gradient-border md:py-2 py-1 md:px-5 px-4 rounded-full flex gap-2 items-center justify-center text-center font-bold min-w-[180px]">
                <button
                  className={`text-transparent bg-clip-text bg-gradient-to-r from-[#aa00f8] to-[#2080f9] dark:text-white dark:bg-none text-center`}
                  onClick={() => router.push("/products")}
                >
                  Know More
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="relative w-full h-[300px] md:h-[400px] 3xl:h-[340px] rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700">
              <Image
                src="/applicationsOPT/solutionIntroSectionimg.png"
                alt="Edge AI Platform"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={80}
                unoptimized={false}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const UseCaseSection = ({ section, index, router }) => {
  const isEven = index % 2 === 0;
  const hasBackground = index % 2 === 0;

  return (
    <div
      className={`py-8 ${
        hasBackground
          ? "bg-[#eeeeee] dark:bg-[#3a3a3a]"
          : "bg-white dark:bg-[#323232]"
      }`}
    >
      <div className="container-padding">
        <div
          className={`flex flex-col ${
            isEven ? "md:flex-row" : "md:flex-row-reverse"
          } gap-4 md:gap-12 items-center`}
        >
          <div className="flex-1 w-full">
            <div className="relative w-full h-[250px] md:h-[400px] 3xl:h-[300px]">
              <Image
                src={section.img}
                alt={section.imgTitle}
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={80}
                loading={index < 2 ? "eager" : "lazy"}
              />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="sub-title font-bold !font-poppins-semibold text-black dark:text-white mb-4 md:mb-6">
              {section.imgTitle}
            </h2>
            <h3 className="!font-poppins-semibold text-[18px] md:text-[25px] text-black dark:text-white mb-4 md:mb-6">
              {section.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base mb-6 leading-relaxed">
              {section.text}
            </p>
            <div className="flex justify-center md:justify-start">
              <div className="gradient-border md:py-2 py-1 md:px-5 px-4 rounded-full flex gap-2 items-center font-bold w-fit">
                <button
                  className={`text-transparent bg-clip-text bg-gradient-to-r from-[#aa00f8] to-[#2080f9] dark:text-white dark:bg-none`}
                  onClick={() => router.push("/contact")}
                >
                  {section.btn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const OtherUseCasesSection = ({ useCases, router }) => {
  return (
    <div className="bg-gray-100 dark:bg-[#3a3a3a] py-8">
      <div className="container-padding">
        <h2 className="title text-center md:text-left text-black dark:text-white mb-4">
          Other Use Cases
        </h2>

        <div className="hidden md:grid grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <OtherUseCaseCard key={index} useCase={useCase} router={router} />
          ))}
        </div>

        <div className="block md:hidden">
          <Swiper
            modules={[Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet other-use-case-bullet",
              bulletActiveClass:
                "swiper-pagination-bullet-active other-use-case-bullet-active",
            }}
            className="other-use-case-swiper"
          >
            {useCases.map((useCase, index) => (
              <SwiperSlide key={index}>
                <OtherUseCaseCard useCase={useCase} router={router} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

const OtherUseCaseCard = ({ useCase, router }) => {
  return (
    <div className="bg-white dark:bg-[#444444] rounded-[12px] overflow-hidden shadow-lg dark:shadow-black/50 p-2 md:p-6 flex flex-col h-full min-h-[630px]">
      <div className="relative h-64 w-full flex-shrink-0">
        <Image
          src={useCase.img}
          alt={useCase.imgTitle}
          fill
          className="object-cover rounded-[12px]"
          sizes="(max-width: 768px) 100vw, 33vw"
          quality={75}
        />
      </div>

      <div className="py-6 flex-1 flex flex-col">
        <h3 className="!font-poppins-semibold text-[20px] md:text-[22px] text-black dark:text-white mb-3">
          {useCase.imgTitle}
        </h3>
        <h4 className="!font-poppins-semibold text-[16px] md:text-[18px] text-black dark:text-white mb-3">
          {useCase.title}
        </h4>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 flex-1">
          {useCase.text}
        </p>

        <div className="flex justify-center">
          <div className="gradient-border md:py-2 py-1 md:px-5 px-4 rounded-full flex gap-2 items-center font-bold w-fit">
            <button
              className={`text-transparent bg-clip-text bg-gradient-to-r from-[#aa00f8] to-[#2080f9] dark:text-white dark:bg-none`}
              onClick={() => router.push("/contact")}
            >
              {useCase.btn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UseCasesPage;
