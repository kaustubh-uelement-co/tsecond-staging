
"use client"
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import {
  FiChevronLeft,
  FiChevronRight,
  FiPlay,
  FiPlayCircle,
} from "react-icons/fi";
import Select from "react-select";

const videos = [
  {
    id: 1,
    src: "/usecaseOPT/usecase-image-1 (1).webp",
    title: "NGC2 CC",
    text: `NGC2 Command Center - AI & Data Platform for Tactical Edges`,
    bulletPoints: [
      "• Deployable at any edge",
      "• Capture large data",
      "• Realtime AI inferencing",
      "• Rugged & MIL STD 810 | MIL STD 416"
    ],
    points: [
      "Instant data processing with zero cloud dependency",
      "Adaptive performance for diverse edge workloads",
    ],
  },
  {
    id: 2,
    src: "/usecaseOPT/usecase-image-2 (1).webp",
    title: "UGV S&R",
    text: `Surveillance and Reconnaissance using UGVs.`,
    bulletPoints: [
      "• Real-time processing",
      "• Data collection and real-time AI inferencing",
      "• Surveillance and reconnaissance at remote sites"
    ],
    points: [
      "Automated quality control and anomaly detection",
      "Seamless integration with industrial IOT systems",
    ],
  },
  {
    id: 3,
    src: "/usecaseOPT/usecase-image-3 (1).webp",
    title: "AI Cybersecurity",
    text: ` Tactical Edge AI Cybersecurity`,
    bulletPoints: [
      "• Elastic software running locally and natively on the BRYCK Mini",
      "• Walk through Cybersecurity management interfaces",
      "• Demonstrate cyber security event detection by emulating security threats"
    ],
    points: [
      "High-speed AI inferencing for autonomous navigation",
      "Reliable performance in dynamic and harsh environments",
    ],
  },
  {
    id: 4,
    src: "/usecaseOPT/usecase-image-4v2.webp",
    title: "Offline LLM",
    text: `Offline Chatbot using Smart Manuals`,
    bulletPoints: [
      "• LLM-based generative AI",
      "• AI agent for repair and replace parts assistance",
      "• Intuitive natural language interface like chatgpt",
      "• User specified data pipelines"
    ],
    points: [
      "Continuous equipment health monitoring",
      "Reduced downtime through proactive issue detection",
    ],
  },
  {
    id: 5,
    src: "/usecaseOPT/usecase-5.webp",
    title: "Maritime",
    text: `Sovereign Maritime Intelligence Infrastructure`,
    bulletPoints: [
      "• Sovereign hardware manufacturing & software stack",
      "• Air gapped architecture with data encryption at every stage",
      "• Continued data ingestion even in networkdenied environment"
    ],
    points: [
      "Real-time multi-stream video ingestion",
      "AI-driven threat detection and response at the edge",
    ],
  },
  {
    id: 6,
    src: "/usecaseOPT/usecase-6.webp",
    title: "Digital Backbone",
    text: `State of the Art National Security Digital Back Bone`,
    bulletPoints: [
      "• State of the art nation security digital back bone",
      "• Advanced multi domain data fusion",
      "• Unified actionable operational picture",
      "• Enhanced situational awareness & decision-making agility"
    ],
    points: [
      "Onboard mission data processing and fusion",
      "Secure and rugged performance under extreme conditions",
    ],
  },
];

const VideoDemoSection = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);
  const [swiperReady, setSwiperReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setTimeout(() => setSwiperReady(true), 0);
  }, []);

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.realIndex);
  };

  return (
    <div className="w-full relative bg-black">
      {swiperReady && (
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
            disabledClass: "opacity-30 pointer-events-none",
          }}
          spaceBetween={30}
          slidesPerView={1}
          loop
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          onInit={(swiper) => {
            swiper.navigation.init();
            swiper.navigation.update();
            swiperRef.current = swiper;
          }}
          speed={1100}
          onSlideChange={handleSlideChange}
        >
          {videos.map((video, index) => (
            <SwiperSlide key={video.id}>
              <div className="flex flex-col items-center h-full w-full relative">
                <Image
                  src={video?.src}
                  alt={video?.title}
                  width={1920}
                  height={1080}
                  className="w-full h-[calc(100vh-var(--navbar-height))] object-cover"
                  priority
                />

                <div className="absolute inset-0 bg-black/50"></div>

                <div className="absolute md:bottom-[60px] 3xl:bottom-[80px] 3xl:right-[80px] md:right-[60px] bottom-4 right-2 z-10 title md:w-[45%] w-[90%] mr-[13px] mb-4 bg-white/20 md:p-6 p-4 rounded-[10px] backdrop-blur-md text-left">
                  <div className="title !font-mont md:!text-[20px] !text-[16px] !text-white">
                    {video?.text}
                  </div>

                  {/* Dynamic bullet points */}
                  {video?.bulletPoints && video.bulletPoints.length > 0 && (
                    <div className="mt-3 space-y-3">
                      {video.bulletPoints.map((point, index) => (
                        <div
                          key={index}
                          className="md:!text-[14px] !text-[12px] !text-white !font-mont"
                        >
                          {point}
                        </div>
                      ))}
                    </div>
                  )}
                  {/* <ul className="list-disc pl-3 md:pl-5 space-y-1 mt-2 !text-left">
                    {video.points.map((point, idx) => (
                      <li
                        className="md:!text-[20px] !text-[16px] !text-white !font-mont"
                        key={idx}
                      >
                        {point}
                      </li>
                    ))}
                  </ul> */}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {/* Desktop Buttons */}
      <div className="absolute left-2 top-4 z-10 3xl:top-10 3xl:left-10 gap-2 flex-wrap hidden md:flex">
        {videos.map((video, index) => (
          <div
            key={video.id}
            onClick={() =>
              swiperRef.current && swiperRef.current.slideToLoop(index)
            }
            className={`p-2 px-3 py-1 text-12 card-glass bg-white/30 !rounded-md !border-1 !border-[#b8b8b8] flex gap-1 items-center cursor-pointer shadow-sm transition-all duration-300 ${activeIndex === index
              ? "!bg-gradient-to-r from-purple-500 to-indigo-600 text-white"
              : "text-white"
              }`}
          >
            {video.title} 
            {/* <FiPlayCircle /> */}
          </div>
        ))}
      </div>

      {/* Mobile Dropdown */}
      <div className="absolute right-0 top-4 z-10 w-full px-4 md:hidden">
        <Select
          isSearchable={false}
          value={{
            value: activeIndex,
            label: (
              <div className="flex items-center gap-2">
                {videos[activeIndex].title}
              </div>
            ),
          }}
          options={videos.map((video, index) => ({
            value: index,
            label: (
              <div className="flex items-center gap-2">
                {video.title}
              </div>
            ),
          }))}
          onChange={(selected) =>
            swiperRef.current && swiperRef.current.slideToLoop(selected.value)
          }
          styles={{
            control: (base) => ({
              ...base,
              backgroundColor: "rgba(255,255,255,0.2)",
              borderColor: "#CECECE",
              borderRadius: "8px",
              color: "#fff",
            }),
            singleValue: (base) => ({
              ...base,
              color: "#fff",
            }),
            menu: (base) => ({
              ...base,
              backgroundColor: "#1e1e1e",
            }),
            option: (base, state) => ({
              ...base,
              color: state.isSelected ? "#fff" : "#ddd",
              background: state.isSelected
                ? "linear-gradient(90deg, #AA00F8, #2080F9)"
                : "transparent",
              "&:hover": {
                background: "rgba(255,255,255,0.1)",
              },
            }),
          }}
        />
      </div>

      {/* Navigation Arrows */}
      {/* <button
        ref={prevRef}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all"
        aria-label="Previous slide"
      >
        <FiChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        ref={nextRef}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all"
        aria-label="Next slide"
      >
        <FiChevronRight className="w-6 h-6 text-white" />
      </button> */}
    </div>
  );
};

export default VideoDemoSection;
