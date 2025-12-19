"use client";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Select from "react-select";

const videos = [
  {
    id: 1,
    src: "/usecaseOPT/usecase-image-1 (1).webp",
    title: "Distributed Command and Control",
    text: `NGC2 Command Center - AI & Data Platform for Tactical Edges`,
    bulletPoints: [
      "Deployable at any edge",
      "Capture large data",
      "Realtime AI inferencing",
      "Rugged & MIL STD 810 | MIL STD 416",
    ],
  },
  {
    id: 2,
    src: "/usecaseOPT/usecase-image-2 (1).webp",
    title: "UxS Guidance and Navigation",
    text: `Surveillance and Reconnaissance using UGVs.`,
    bulletPoints: [
      "Real-time processing",
      "Data collection and real-time AI inferencing",
      "Surveillance and reconnaissance at remote sites",
    ],
  },
  {
    id: 3,
    src: "/usecaseOPT/usecase-image-3 (1).webp",
    title: "Critical Infrastructure Protection",
    text: ` Tactical Edge AI Cybersecurity`,
    bulletPoints: [
      "Elastic software running locally and natively on the BRYCK Mini",
      "Walk through Cybersecurity management interfaces",
      "Demonstrate cyber security event detection by emulating security threats",
    ],
  },
  {
    id: 4,
    src: "/usecaseOPT/usecase-image-4v2.webp",
    title: "Intelligent Logistics",
    text: `Offline Chatbot using Smart Manuals`,
    bulletPoints: [
      "LLM-based generative AI",
      "AI agent for repair and replace parts assistance",
      "Intuitive natural language interface like chatgpt",
      "User specified data pipelines",
    ],
  },
  {
    id: 5,
    src: "/usecaseOPT/usecase-5.webp",
    title: "Intelligent Maritime Domain Awareness",
    text: `Sovereign Maritime Intelligence Infrastructure`,
    bulletPoints: [
      "Sovereign hardware manufacturing & software stack",
      "Air gapped architecture with data encryption at every stage",
      "Continued data ingestion even in networkdenied environment",
    ],
  },
  // {
  //   id: 6,
  //   src: "/usecaseOPT/usecase-6.webp",
  //   title: "Digital Backbone",
  //   text: `State of the Art National Security Digital Back Bone`,
  //   bulletPoints: [
  //     "State of the art nation security digital back bone",
  //     "Advanced multi domain data fusion",
  //     "Unified actionable operational picture",
  //     "Enhanced situational awareness & decision-making agility",
  //   ],
  // },
];

const VideoDemoSectionV2 = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  const [swiperReady, setSwiperReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const [progress, setProgress] = useState(0);
  const duration = 8000;
  const intervalTime = 50;
  const timerRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setTimeout(() => setSwiperReady(true), 0);
  }, []);

  // Progress bar + autoplay logic
  useEffect(() => {
    setProgress(0);

    if (isPaused) return;

    const step = (intervalTime / duration) * 100;

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          clearInterval(timerRef.current);
          if (swiperRef.current) swiperRef.current.slideNext();
          return 100;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timerRef.current);
  }, [activeIndex, isPaused]);

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.realIndex);
  };

  return (
    <div className="w-full md:h-[calc(100vh-80px)] relative" id="videodemo">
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
          onSlideChange={handleSlideChange}
          speed={1100}
        >
          {videos.map((video) => (
            <SwiperSlide key={video.id}>
              <div className="flex flex-col items-center h-full w-full relative">
                <Image
                  src={video.src}
                  alt={video.title}
                  width={1920}
                  height={1080}
                  className="w-full md:h-[calc(100vh-70px)] h-[calc(100vh-50px)] object-cover"
                  priority
                />

                <div className="p-6 z-10 hidden lg:flex absolute top-0 left-0 right-0 justify-between">
                  {videos.map((video, index) => {
                    const isActive = activeIndex === index;

                    return (
                      <div
                        key={video.id}
                        className="flex flex-col cursor-pointer select-none"
                        onClick={() =>
                          swiperRef.current &&
                          swiperRef.current.slideToLoop(index)
                        }
                      >
                        <span
                          className={`fl3 sm:max-w-[200px] xl:max-w-[225px] sm:h-[90px] xl:h-[70px] w-auto ${
                            isActive ? "!text-white" : "!text-white/70"
                          }`}
                        >
                          {video.title}
                        </span>

                        <div className="relative 3xl:w-[170px] w-[120px] h-[7px] mt-2">
                          {" "}
                          {!isActive && (
                            <div className="absolute left-0 top-0 w-full h-full bg-[#E4E4E433]"></div>
                          )}
                          {isActive && (
                            <div className="absolute left-0 top-0 w-full h-full bg-[#707070]">
                              <div
                                className="h-full bg-gradient-to-r from-[#AA00F8] to-[#2080F9]"
                                style={{
                                  width: `${progress}%`,
                                  transition: "width 50ms linear",
                                }}
                              ></div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="absolute inset-0 bg-gradient-to-b from-[#000000]/80 to-[#000000]/20"></div>

                <div
                  className="absolute md:bottom-[40px] 3xl:bottom-[60px] 3xl:right-[60px] md:right-[40px] bottom-4 right-2 z-10 title md:w-[45%] w-[90%] mr-[13px] mb-4 bg-[#434956] md:p-6 p-4 border-[0.5px] border-white rounded-[6px] backdrop-blur-lg text-left"
                  style={{
                    background: "rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                  }}
                >
                  <div className="!text-white fl3 mb-6">{video.text}</div>

                  {video.bulletPoints.length > 0 && (
                    <ul className="list-disc pl-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-4 gap-3">
                        {video.bulletPoints.map((p, i) => (
                          <li
                            key={i}
                            className="relative fl4 !text-white leading-[1.4] md:mr-6"
                          >
                            {p}
                          </li>
                        ))}
                      </div>
                    </ul>
                  )}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      <div className="absolute right-0 top-8 z-10 w-full px-4 lg:hidden">
        <Select
          isSearchable={false}
          value={{
            value: activeIndex,
            label: videos[activeIndex].title,
          }}
          options={videos.map((video, index) => ({
            value: index,
            label: video.title,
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
            singleValue: (base) => ({ ...base, color: "#fff" }),
            menu: (base) => ({ ...base, backgroundColor: "#1e1e1e" }),
            option: (base, state) => ({
              ...base,
              color: state.isSelected ? "#fff" : "#ddd",
              background: state.isSelected
                ? "linear-gradient(90deg, #AA00F8, #2080F9)"
                : "transparent",
              "&:hover": { background: "rgba(255,255,255,0.1)" },
            }),
          }}
        />
      </div>
    </div>
  );
};

export default VideoDemoSectionV2;
