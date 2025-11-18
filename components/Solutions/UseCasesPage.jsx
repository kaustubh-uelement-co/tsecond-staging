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
    solutions: "/solutions",
    uses: "/solutions",
  };

  const data = applicationData["distributed-command-control"];

  // Define the 10 use cases to show in order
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

  // Filter sections based on the order
  const orderedSections = mainUseCases
    .map((title) => data.sections.find((section) => section.imgTitle === title))
    .filter(Boolean);

  // Insert "Other Use Cases" after index 1 (after 2nd item)
  const sectionsBeforeOther = orderedSections.slice(0, 2);
  const sectionsAfterOther = orderedSections.slice(2);

  // Featured use cases for "Other Use Cases" section (choosing 3 relevant ones)
  const featuredUseCases = [
    orderedSections[3], // Critical Infrastructure Protection
    orderedSections[4], // Synthetic Simulation & Training
    orderedSections[5], // Multi-domain Sensor Data
  ].filter(Boolean);

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="pt-10 mb-6 md:mb-16 container-padding">
        <Breadcrumb breadObj={breadObj} />
      </div>

      {/* Hero Section */}
      <HeroSection />

      {/* NEW: Intro Section */}
      <IntroSection />

      {/* Use Cases Title */}
      <div className="container-padding py-12 bg-white">
        <h1 className="title text-center md:text-left text-black">Use Cases</h1>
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

// Hero Section Component
const HeroSection = () => {
  return (
    <div className="relative h-[400px] md:h-[500px] overflow-hidden flex items-center justify-center">
      {/* Background Image with proper aspect ratio */}
      <Image
        src="/applicationsOPT/solutionHeroSectionimg.png"
        alt="Hero Background"
        fill
        className="object-cover"
        priority
      />

      {/* Darker overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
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

// New Intro Section Component (After Hero)
const IntroSection = () => {
  const router = useRouter();

  return (
    <div className="bg-white py-16">
      <div className="container-padding">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Mobile: Image First, Desktop: Content First */}
          <div className="flex-1 order-2 md:order-1">
            <p className="text-gray-700 text-base md:text-lg mb-6 leading-relaxed text-center md:text-left">
              Our advanced Edge AI and storage platforms are engineered for the
              most demanding conditions disconnected, power-denied, and
              communication restricted.
            </p>

            <p className="text-gray-700 text-base md:text-lg mb-8 leading-relaxed text-center md:text-left">
              From Rugged & compact devices to petabyte-scale systems:
            </p>

            {/* Feature Boxes - Horizontal on both mobile and desktop */}
            <div className="flex flex-row items-center justify-between gap-2 md:gap-0 mb-8 bg-[#eeeeee] rounded-lg overflow-hidden p-4 md:p-6">
              <div className="flex-1 text-center md:text-left">
                <p className="text-gray-800 font-medium text-[10px] md:text-base">
                  Onboard AI inferencing for instant insights
                </p>
              </div>

              {/* Separator */}
              <div className="w-px h-12 md:h-16 bg-gray-400 mx-2 md:mx-4"></div>

              <div className="flex-1 text-center md:text-left">
                <p className="text-gray-800 font-medium text-[10px] md:text-base">
                  Massive local storage for uninterrupted data capture
                </p>
              </div>

              {/* Separator */}
              <div className="w-px h-12 md:h-16 bg-gray-400 mx-2 md:mx-4"></div>

              <div className="flex-1 text-center md:text-left">
                <p className="text-gray-800 font-medium text-[10px] md:text-base">
                  Seamless data mobility across domains
                </p>
              </div>
            </div>

            <div className="flex justify-center md:justify-start">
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

          {/* Image - First on mobile, Second on desktop */}
          <div className="flex-1 order-1 md:order-2">
            <div className="relative w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden">
              <Image
                src="/applicationsOPT/solutionIntroSectionimg.png"
                alt="Edge AI Platform"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Use Case Section Component (Alternating Layout with BG)
const UseCaseSection = ({ section, index, router }) => {
  const isEven = index % 2 === 0;
  const hasBackground = index % 2 === 0; // Start with #eeeeee for first (index 0)

  return (
    <div className={`py-16 ${hasBackground ? "bg-[#eeeeee]" : "bg-white"}`}>
      <div className="container-padding">
        <div
          className={`flex flex-col ${
            isEven ? "md:flex-row" : "md:flex-row-reverse"
          } gap-12 items-center`}
        >
          {/* Image - Always first on mobile */}
          <div className="flex-1">
            <div className="relative w-full h-[250px] md:h-[400px] 3xl:h-[300px]">
              <Image
                src={section.img}
                alt={section.imgTitle}
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Content - Always second on mobile */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="sub-title font-bold !font-poppins-bold text-black mb-4 md:mb-6">
              {section.imgTitle}
            </h2>
            <h3 className="!font-poppins-bold font-bold text-[18px] md:text-[25px] text-black mb-4 md:mb-6">
              {section.title}
            </h3>
            <p className="text-gray-600 text-sm md:text-base mb-6 leading-relaxed">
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

// Other Use Cases Section Component
const OtherUseCasesSection = ({ useCases, router }) => {
  return (
    <div className="bg-gray-100 py-16">
      <div className="container-padding">
        <h2 className="sub-title !font-poppins-bold font-bold text-black text-center mb-12">
          Other Use Cases
        </h2>

        {/* Desktop: Grid */}
        <div className="hidden md:grid grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <OtherUseCaseCard key={index} useCase={useCase} router={router} />
          ))}
        </div>

        {/* Mobile: Swiper */}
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
            className="other-use-case-swiper pb-12"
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

// Other Use Case Card Component
const OtherUseCaseCard = ({ useCase, router }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg flex flex-col">
      <div className="relative h-64">
        <Image
          src={useCase.img}
          alt={useCase.imgTitle}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="!font-poppins-bold font-bold text-[20px] md:text-[22px] text-black mb-3">
          {useCase.imgTitle}
        </h3>
        <h4 className="!font-poppins-bold font-bold text-[16px] md:text-[18px] text-black mb-3">
          {useCase.title}
        </h4>
        <p className="text-gray-600 text-sm mb-6 flex-1">{useCase.text}</p>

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
