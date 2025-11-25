"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const caseStudiesData = {
  Defense: [
    {
      title: "Operation Sentinel",
      desc: `An advanced defense initiative designed to modernize communication systems, enhance secure tactical networks, and improve rapid response capabilities in high-stakes environments. This project demonstrates how robust edge computing platforms can provide real-time intelligence, interoperability with legacy systems, and seamless integration into mission-critical operations.`,
      image: "/casestudyOPT/1-case-study.webp",
      labels: ["BRYCK AI", "Data Capture", "Edge Compute", "Backup"],
      images: [
        "/casestudyOPT/case3.webp",
        "/casestudyOPT/case4.webp",
        "/casestudyOPT/case15.webp",
        "/casestudyOPT/case5.webp",
      ],
    },
  ],
  Aerospace: [
    {
      title: "Space-Edge Computing",
      desc: `Explores how aerospace missions benefit from localized data processing at the edge. Key highlights include reduced communication latency, AI-driven anomaly detection, and resilient onboard systems for space operations.`,
      image: "/casestudyOPT/2-case-study.webp",
      labels: ["Flight Data", "Navigation", "Telemetry", "AI Systems"],
      images: [
        "/casestudyOPT/case1.webp",
        "/casestudyOPT/case2.webp",
        "/casestudyOPT/case4.webp",
        "/casestudyOPT/case3.webp",
      ],
    },
    {
      title: "Next-Gen Aviation Systems",
      desc: `Predictive maintenance of aircraft using real-time data streams processed at the edge. reducing operational downtime, improved passenger safety, and enhanced fleet efficiency.`,
      image: "/casestudyOPT/3-case-study.webp",
      labels: ["Flight Data", "Navigation", "Telemetry", "AI Systems"],
      images: [
        "/casestudyOPT/case1.webp",
        "/casestudyOPT/case2.webp",
        "/casestudyOPT/case4.webp",
        "/casestudyOPT/case3.webp",
      ],
    },
  ],
  Manufacturing: [
    {
      title: "Industry 4.0 Transformation",
      desc: `smart factories leveraging edge intelligence to monitor production lines, predict equipment failures, and optimize workflows in real-time. highlighting automation, robotics integration, and scalable infrastructure designed to meet global manufacturing demands.`,
      image: "/casestudyOPT/4a-case-study.webp",
      labels: ["Automation", "IoT", "Robotics", "Efficiency"],
      images: [
        "/casestudyOPT/case15.webp",
        "/casestudyOPT/case14.webp",
        "/casestudyOPT/case16.webp",
        "/casestudyOPT/case11.webp",
      ],
    },
    {
      title: "Supply Chain Visibility",
      desc: `Enhancing supply chain transparency with edge-based sensors and blockchain integration, resulting faster decision-making, reduced fraud risk, and improved logistics efficiency.`,
      image: "/casestudyOPT/4-case-study.webp",
      labels: ["Automation", "IoT", "Robotics", "Efficiency"],
      images: [
        "/casestudyOPT/case15.webp",
        "/casestudyOPT/case14.webp",
        "/casestudyOPT/case16.webp",
        "/casestudyOPT/case11.webp",
      ],
    },
  ],
  Enterprise: [
    {
      title: "Accelerated AI/ML Workloads at the Edge",
      desc: `Traditional HCI can struggle with the intense I/O demands of AI and machine learning. BRYCK Block (U.2) AI SSDs, designed for AI, provide unparalleled speed and low latency directly within the HCI nodes.`,
      image: "/casestudyOPT/5-case-study.webp",
      labels: ["Storage", "IOT", "Cloud", "AI Systems"],
      images: [
        "/casestudyOPT/case8.webp",
        "/casestudyOPT/case14.webp",
        "/casestudyOPT/case5.webp",
        "/casestudyOPT/case3.webp",
      ],
    },
  ],
  Energy: [
    {
      title: "Smart Grid Evolution",
      desc: `Transforming traditional energy infrastructure into intelligent, data-driven systems that enhances renewable energy adoption, predictive maintenance of power assets, and real-time monitoring at the edge.`,
      image: "/casestudyOPT/6-case-study.webp",
      labels: ["Smart Grid", "Storage", "Sustainability", "Renewables"],
      images: [
        "/casestudyOPT/case10.webp",
        "/casestudyOPT/case8.webp",
        "/casestudyOPT/case9.webp",
        "/casestudyOPT/case7.webp",
      ],
    },
  ],
  Media: [
    {
      title: "Next-Gen Broadcast",
      desc: `Live broadcasting by integrating ultra-low latency edge servers with advanced media compression techniques such as cloud-to-edge workflows, content security, and immersive viewer experiences for global audiences.`,
      image: "/casestudyOPT/7-case-study.webp",
      labels: ["Content Flow", "Streaming", "Low Latency", "Analytics"],
      images: [
        "/casestudyOPT/case6.webp",
        "/casestudyOPT/case13.webp",
        "/casestudyOPT/case11.webp",
        "/casestudyOPT/case12.webp",
      ],
    },
  ],
};

const CaseStudy = () => {
  const [progress, setProgress] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  // Flatten all case studies into single array with category names
  const allCaseStudies = Object.entries(caseStudiesData).flatMap(
    ([category, studies]) =>
      studies.map((study) => ({
        ...study,
        category,
      }))
  );

  const handleSlideChange = (swiper) => {
    // Calculate progress based on visible slides
    const totalSlides = swiper.slides.length;
    const slidesPerView =
      swiper.params.slidesPerView === "auto"
        ? swiper.slidesPerViewDynamic()
        : swiper.params.slidesPerView;

    const currentIndex = swiper.activeIndex;
    const maxIndex = totalSlides - slidesPerView;

    // Calculate percentage (starts at initial value, not 0)
    const progressPercentage =
      maxIndex > 0
        ? Math.min(((currentIndex + 1) / (maxIndex + 1)) * 100, 100)
        : 100;

    setProgress(progressPercentage);

    // Update beginning/end states
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  useEffect(() => {
    if (swiperRef.current) {
      // Set initial progress
      const swiper = swiperRef.current;
      const totalSlides = swiper.slides.length;
      const slidesPerView =
        swiper.params.slidesPerView === "auto"
          ? swiper.slidesPerViewDynamic()
          : swiper.params.slidesPerView;

      const maxIndex = totalSlides - slidesPerView;
      // Initial progress shows first segment (e.g., 1/7 = ~14%)
      const initialProgress = maxIndex > 0 ? (1 / (maxIndex + 1)) * 100 : 100;
      setProgress(initialProgress);

      // Set initial beginning/end states
      setIsBeginning(swiper.isBeginning);
      setIsEnd(swiper.isEnd);
    }
  }, []);

  return (
    <div className="w-full bg-[var(--eee-gray)] text-[var(--foreground)] section-block-padding transition-colors duration-300 overflow-hidden">
      {/* Header */}
      <div className="container-padding mb-6">
        <h1
          className="title"
          // style={{
          //   background: "linear-gradient(90deg, #7214FF, #14B7FF)",
          //   WebkitBackgroundClip: "text",
          //   WebkitTextFillColor: "transparent",
          //   backgroundClip: "text",
          // }}
        >
          Case Studies
        </h1>
      </div>

      {/* Swiper Section */}
      <div className="relative">
        <div className="container-padding">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 15,
              },
              768: {
                slidesPerView: 2.3,
                spaceBetween: 15,
              },
              1024: {
                slidesPerView: 2.7,
                spaceBetween: 20,
              },
              1440: {
                slidesPerView: 3.4,
                spaceBetween: 20,
              },
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiperRef.current = swiper;
            }}
            onSlideChange={handleSlideChange}
            onInit={(swiper) => {
              swiper.navigation.init();
              swiper.navigation.update();
              swiperRef.current = swiper;
              handleSlideChange(swiper);
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
              disabledClass: "opacity-30 pointer-events-none",
            }}
            watchSlidesProgress={true}
            className="!pb-4 case-study-swiper"
          >
            {allCaseStudies.map((study, index) => (
              <SwiperSlide key={index}>
                <CaseStudyCard study={study} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Progress Bar Section */}
      <div className="container-padding mt-6">
        <div className="flex items-center gap-4">
          {/* Left Arrow - Hidden at start */}
          {!isBeginning && (
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center 
                rounded-full bg-white shadow-lg text-gray-800 text-xl md:text-2xl 
                cursor-pointer hover:scale-110 transition flex-shrink-0"
            >
              <FiChevronLeft />
            </button>
          )}

          {/* Progress Bar */}
          <div className="flex-1 h-2 bg-gray-300 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #7214FF, #14B7FF)",
              }}
            />
          </div>

          {/* Right Arrow - Hidden at end */}
          {!isEnd && (
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center 
                rounded-full bg-white shadow-lg text-gray-800 text-xl md:text-2xl 
                cursor-pointer hover:scale-110 transition flex-shrink-0"
            >
              <FiChevronRight />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Case Study Card Component with Viewport-Based Height
const CaseStudyCard = ({ study }) => {
  return (
    <div className="bg-white dark:bg-[#444444] rounded-[12px] overflow-hidden shadow-lg flex flex-col case-study-card ">
      {/* Category Header */}
      <div className="px-4 md:px-6 pt-4 md:pt-5 pb-5 flex-shrink-0">
        <h3
          className="text-lg md:text-xl lg:text-2xl font-poppins-semibold text-black/60 dark:text-white"
          style={{ fontWeight: 900 }}
        >
          {study.category}
        </h3>
      </div>

      {/* Main Image */}
      <div className="px-4 md:px-6 pb-5 flex-shrink-0">
        <div className="relative w-full rounded-[8px] overflow-hidden case-study-image">
          <Image
            src={study.image}
            alt={study.title}
            fill
            className="object-cover"
            loading="lazy"
            quality={75}
          />
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-6 flex-1 flex flex-col min-h-0">
        {/* Title */}
        <h4 className="text-base md:text-lg lg:text-xl font-poppins-semibold text-[#232323] dark:text-white mb-2 flex-shrink-0">
          {study.title}
        </h4>

        {/* Description */}
        <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3 flex-shrink-0">
          {study.desc}
        </p>

        {/* Spacer */}
        <div className="flex-grow"></div>

        {/* Icon Grid */}
        <div className="grid grid-cols-4 gap-2 md:gap-3 pb-4 md:pb-5 flex-shrink-0">
          {study.labels.map((label, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="relative w-12 h-12 md:w-12 md:h-12 rounded-full overflow-hidden mb-1.5 ">
                <Image
                  src={study.images[idx]}
                  alt={label}
                  fill
                  className="object-cover"
                  loading="lazy"
                  quality={75}
                />
              </div>
              <span className="text-[10px] md:text-xs font-medium text-gray-700 line-clamp-2">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CaseStudy;
