"use client"

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Select from "react-select";

const categories = [
  "Defense",
  "Aerospace",
  "Manufacturing",
  "Enterprise",
  "Energy",
  "Media",
];

const caseStudies = {
  Defense: [
    //     {
    //       title: "BRYCK Platform",
    //       desc: `BRYCK Platform – A unified, high-performance solution for edge data infrastructure.

    // BRYCK AI – An extension of the BRYCK Platform focused on enabling AI inferencing right at the edge, reducing latency and power demands (Carahsoft Tech Field Day).

    // DataDart – A service model that complements BRYCK hardware, providing flexible, secure, network-independent data migration and transport via subscription or rental.`,
    //       image: "/casestudyOPT/casestudy-1.webp",
    //       isNew: true,
    //     },
    {
      title: "Operation Sentinel",
      desc: `An advanced defense initiative designed to modernize communication systems, enhance secure tactical networks, and improve rapid response capabilities in high-stakes environments.

This project demonstrates how robust edge computing platforms can provide real-time intelligence, interoperability with legacy systems, and seamless integration into mission-critical operations.`,
      image: "/casestudyOPT/1-case-study.webp",
      isNew: false,
    },
  ],
  Aerospace: [
    {
      title: "Space-Edge Computing",
      desc: `Explores how aerospace missions benefit from localized data processing at the edge.  
Key highlights include reduced communication latency, AI-driven anomaly detection, and resilient onboard systems for space operations.`,
      image: "/casestudyOPT/2-case-study.webp",
      isNew: false,
    },
    {
      title: "Next-Gen Aviation Systems",
      desc: `Predictive maintenance of aircraft using real-time data streams processed at the edge.  
reducing operational downtime, improved passenger safety, and enhanced fleet efficiency.`,
      image: "/casestudyOPT/3-case-study.webp",
      isNew: false,
    },
  ],
  Manufacturing: [
    {
      title: "Industry 4.0 Transformation",
      desc: `smart factories leveraging edge intelligence to monitor production lines, predict equipment failures, and optimize workflows in real-time.

highlighting automation, robotics integration, and scalable infrastructure designed to meet global manufacturing demands.`,
      image: "/casestudyOPT/4a-case-study.webp",
      isNew: false,
    },
    {
      title: "Supply Chain Visibility",
      desc: `Enhancing supply chain transparency with edge-based sensors and blockchain integration,
resulting faster decision-making, reduced fraud risk, and improved logistics efficiency.`,
      image: "/casestudyOPT/4-case-study.webp",
      isNew: false,
    },
  ],
  Enterprise: [
    {
      title: "Accelerated AI/ML Workloads at the Edge",
      desc: `Traditional HCI can struggle with the intense I/O demands of AI and machine learning. BRYCK Block (U.2) AI SSDs, designed for AI, provide unparalleled speed and low latency directly within the HCI nodes. This allows for real-time inferencing and data processing closer to the data source the edge, significantly reducing the need to send massive datasets back to a central cloud, saving bandwidth and improving response times for applications like smart factories, autonomous vehicles, and real-time analytics.`,
      image: "/casestudyOPT/5-case-study.webp",
      isNew: false,
    },
  ],
  Energy: [
    {
      title: "Smart Grid Evolution",
      desc: `Transforming traditional energy infrastructure into intelligent, data-driven systems., 
that enhances renewable energy adoption, predictive maintenance of power assets, and real-time monitoring at the edge.
resulting in improved efficiency, reduced downtime, and sustainable energy distribution across large-scale grids.`,
      image: "/casestudyOPT/6-case-study.webp",
      isNew: false,
    },
  ],
  Media: [
    {
      title: "Next-Gen Broadcast",
      desc: `Live broadcasting by integrating ultra-low latency edge servers with advanced media compression techniques 
such as cloud-to-edge workflows, content security, and immersive viewer experiences for global audiences.`,
      image: "/casestudyOPT/7-case-study.webp",
      isNew: false,
    },
  ],
};

const circleLabels = {
  Defense: ["BRYCK AI", "Data Capture", "Edge Compute", "Backup"],
  Aerospace: ["Flight Data", "Navigation", "Telemetry", "AI Systems"],
  Manufacturing: ["Automation", "IoT", "Robotics", "Efficiency"],
  Enterprise: ["Storage", "IOT", "Cloud", "AI Systems"],
  Energy: ["Smart Grid", "Storage", "Sustainability", "Renewables"],
  Media: ["Content Flow", "Streaming", "Low Latency", "Analytics"],
};

const imageMap = {
  Defense: {
    "BRYCK AI": "/casestudyOPT/case3.webp",
    "Data Capture": "/casestudyOPT/case4.webp",
    "Edge Compute": "/casestudyOPT/case15.webp",
    Backup: "/casestudyOPT/case5.webp",
  },
  Energy: {
    "Smart Grid": "/casestudyOPT/case10.webp",
    Storage: "/casestudyOPT/case8.webp",
    Sustainability: "/casestudyOPT/case9.webp",
    Renewables: "/casestudyOPT/case7.webp",
  },
  Media: {
    "Content Flow": "/casestudyOPT/case6.webp",
    Streaming: "/casestudyOPT/case13.webp",
    "Low Latency": "/casestudyOPT/case11.webp",
    Analytics: "/casestudyOPT/case12.webp",
  },
  Manufacturing: {
    Automation: "/casestudyOPT/case15.webp",
    IoT: "/casestudyOPT/case14.webp",
    Robotics: "/casestudyOPT/case16.webp",
    Efficiency: "/casestudyOPT/case11.webp",
  },
  Aerospace: {
    "Flight Data": "/casestudyOPT/case1.webp",
    Navigation: "/casestudyOPT/case2.webp",
    Telemetry: "/casestudyOPT/case4.webp",
    "AI Systems": "/casestudyOPT/case3.webp",
  },
  Enterprise: {
    Storage: "/casestudyOPT/case8.webp",
    IOT: "/casestudyOPT/case14.webp",
    Cloud: "/casestudyOPT/case5.webp",
    "AI Systems": "/casestudyOPT/case3.webp",
  },
};

const customStyles = {
  control: (provided) => ({
    ...provided,
    borderRadius: "9999px", // rounded-full
    minHeight: "50px",
    padding: "0 8px",
    boxShadow: "none",
    borderColor: "var(--border-color, #ddd)",
    zIndex: 10,
    "&:hover": {
      borderColor: "#8200f4",
    },
  }),
  option: (provided, state) => ({
    ...provided,
    fontSize: "14px",
    backgroundColor: state.isSelected
      ? "#8200f4"
      : state.isFocused
      ? "#05abe020"
      : "transparent",
    color: state.isSelected ? "#fff" : "inherit",
    cursor: "pointer",
  }),
};

const CaseStudy = () => {
  const [activeTab, setActiveTab] = useState("Energy");
  const [activeIndex, setActiveIndex] = useState(0);
  const navRef = useRef(null);
  const tabRefs = useRef({});
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [selectorStyle, setSelectorStyle] = useState({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    function updateSelector() {
      const currentTab = tabRefs.current[activeIndex];
      if (currentTab && navRef.current) {
        setSelectorStyle({
          left: currentTab?.offsetLeft,
          width: currentTab.clientWidth,
        });
      }
    }
    updateSelector();
    window.addEventListener("resize", updateSelector);
    return () => window.removeEventListener("resize", updateSelector);
  }, [activeIndex]);

  return (
    <div className="w-full bg-[var(--eee-gray)] text-[var(--foreground)] section-block-padding transition-colors duration-300  flex flex-col">
      <div className="container-padding title-content-gap flex flex-col md:flex-row md:items-center gap-2 md:gap-6 ">
        <div className="">
          <h1 className="title w-[300px]">Case Studies</h1>
        </div>

        {/* Tabs Bar */}
        <nav
          ref={navRef}
          className="hidden relative bg-[var(--white-black)] text-[var(--black-white)] shadow-lg xl:min-w-[400px] w-full xl:w-fit xl:flex xl:justify-start justify-between p-2 h-[50px] rounded-full"
        >
          {/* Animated Selector */}
          <span
            className="use-case-selector block absolute top-1/2 -translate-y-1/2  h-[35px] rounded-full"
            style={{
              left: selectorStyle.left,
              width: selectorStyle.width,
              background: "linear-gradient(45deg, #05abe0 0%, #8200f4 100%)",
              zIndex: 1,
            }}
          />
          {categories.map((cat, idx) => (
            <button
              key={cat}
              ref={(el) => (tabRefs.current[idx] = el)}
              onClick={() => {
                setActiveIndex(idx);
                setActiveTab(cat);
              }}
              className={`relative z-10 px-2 md:px-6 cursor-pointer text-[12px] md:text-[14px] font-medium transition-all duration-300 rounded-full ${
                activeIndex === idx
                  ? "text-white"
                  : "hover:text-[#7214FF] text-[var(--black-white)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </nav>

        <div className="block xl:hidden w-full z-50">
          <Select
            options={categories.map((c) => ({ value: c, label: c }))}
            value={{ value: activeTab, label: activeTab }}
            onChange={(option) => {
              const idx = categories.indexOf(option.value);
              setActiveIndex(idx);
              setActiveTab(option.value);
            }}
            styles={{
              control: (base, state) => ({
                ...base,
                borderRadius: "0.5rem",
                borderColor: state.isFocused ? "#667eea" : "#D1D5DB",
                padding: "2px 4px",
                fontSize: "0.875rem",
                backgroundColor: "var(--white-gray)",
                boxShadow: "var(--threesixty-content-shadow)",
                minHeight: "40px",
                zIndex: 20,
              }),
              menuPortal: (base) => ({
                ...base,
                zIndex: 9999,
              }),
              menu: (base) => ({
                ...base,
                borderRadius: "0.5rem",
                marginTop: "4px",
                backgroundColor: "white",
                border: "1px solid #D1D5DB",
              }),
              option: (base, state) => ({
                ...base,
                fontSize: "0.875rem",
                backgroundColor: state.isSelected
                  ? "#667eea"
                  : state.isFocused
                  ? "#E0E7FF"
                  : "white",
                color: state.isSelected ? "white" : "#111827",
                cursor: "pointer",
              }),
            }}
            isSearchable={false}
          />
        </div>
      </div>

      {/* Case Study Swiper */}
      <div className="w-full  py-3 2xl:py-8 3xl:py-12 relative flex-1 container-padding overflow-y-hidden  use-case">
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          speed={1400}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          onInit={(swiper) => {
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
            disabledClass: "opacity-30 pointer-events-none",
          }}
        >
          {caseStudies[categories[activeIndex]]?.map((study, i) => (
            <SwiperSlide key={i}>
              <div className="bg-[var(--white-black)] flex flex-col md:flex-row p-4 sm:p-6 lg:p-8 justify-between items-start relative w-full h-full rounded-[10px] transition-colors duration-300">
                {/* New Tag */}
                {study.isNew && (
                  <div
                    className="absolute top-0 right-0 flex items-center rounded-tr-[10px] justify-end px-3 sm:px-4 h-8 sm:h-12"
                    style={{
                      width: "65%",
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0) 0%, #64B3FD 70%)",
                    }}
                  >
                    <span className="text-[var(--white-black)] text-xs sm:text-sm md:text-base font-medium">
                      New
                    </span>
                  </div>
                )}

                {/* Mobile Image */}
                <div className="block md:hidden w-full mb-4">
                  <div className="relative w-full mb-4" style={{ aspectRatio: "3/2" }}>
                    <Image
                      src={study.image}
                      alt="Case study"
                      fill
                      className="rounded-[10px] object-cover"
                      loading="lazy"
                        sizes="(max-width: 768px) 100vw, 0px"
                      quality={75}
                    />
                  </div>
                </div>

                {/* Left Text */}
                <div className="flex flex-col gap-3 sm:gap-5 md:gap-6 w-full md:w-[55%] md:pr-6">
                  <h4 className="text-lg sm:text-xl md:text-2xl font-semibold text-[var(--black-white)] leading-snug">
                    {study.title}
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                    {study.desc}
                  </p>

                  {/* Circle Labels */}
                  <div className="grid grid-cols-4 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-4">
                    {circleLabels[activeTab].map((label, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-center text-center"
                      >
                        <div className="p-[2px] sm:p-[3px] rounded-full bg-transparent">
                          <div className="relative rounded-full w-14 h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 overflow-hidden">
                            <Image
                              src={imageMap[activeTab][label]}
                              alt={label}
                              fill
                                className="rounded-full"
                                style={{ objectFit: 'cover' }}
                              loading="lazy"
                              sizes="(max-width: 768px) 3.5rem, (max-width: 1024px) 4rem, 4.5rem"
                              quality={75}
                            />
                          </div>
                        </div>
                        <span className="mt-2 sm:mt-3 text-xs sm:text-sm font-medium">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Image (Desktop) */}
                <div className="hidden md:flex flex-col w-full md:w-[45%] mt-6 md:mt-8 flex-1">
                  <div
                    className="relative overflow-hidden w-full h-[500px] flex-1 rounded-[10px]"
                    style={{ boxShadow: "var(--shadow-neomorphism--white-bg" }}
                  >
                    <img
                      loading="lazy"
                      src={study?.image}
                      alt="Case study"
                      className="object-cover w-full h-full min-h-full rounded-[10px]"
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Arrows */}
        <div
          ref={prevRef}
          className="absolute md:top-1/2 top-1/3 -translate-y-1/2 left-2 md:left-8 z-20 
                    w-12 h-12 flex items-center justify-center 
                    rounded-full bg-black/60 text-white text-2xl 
                    cursor-pointer hover:scale-110 transition"
        >
          <FiChevronLeft className="text-2xl" />
        </div>

        <div
          ref={nextRef}
          className="absolute md:top-1/2 top-1/3 -translate-y-1/2 right-2 md:right-8 z-20 
                    w-12 h-12 flex items-center justify-center 
                    rounded-full bg-black/60 text-white text-2xl 
                    cursor-pointer hover:scale-110 transition"
        >
          <FiChevronRight className="text-2xl" />
        </div>
      </div>
    </div>
  );
};

export default CaseStudy;
