"use client";

import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import { useRouter } from "next/navigation";
import "swiper/css";
import "swiper/css/pagination";
import { IoPause, IoPlay } from "react-icons/io5";
import { defenceText } from "utils/localize";

const slides = [
  {
    id: 1,
    title: "/productsNewOPT/DataDart.webp",
    subtitle: "The fastest, efficient and cost-effective last-mile solution",
    shortDescription:
      "Data Dart delivers the flexibility to transport any capacity between edges, clouds and data centers.",
    description: `Tsecond DataDart is a hyperconverged, high-capacity data transport service that enables organizations to migrate any volume of data (up to petabytes) without network limitations. Using rugged BRYCK hardware, DataDart securely moves data to and from any cloud or on-premise location, with end-to-end management, encryption and seamless integration for rapid, reliable and physically secure transfers across enterprise, government and ${defenceText()} operations.`,
    image: "/dashboarddemoOPT/datadart.webp",
    primaryBtn: "Know More",
    redirectlink: "https://datadart.services/",
    secondaryBtn: "Schedule a Demo",
    highlights: [
      "Migrate Multiple Petabytes of data simultaneously",
      "Cloud Agnostic",
      "Move 1PB daily",
    ],
  },
  {
    id: 2,
    title: "/productsNewOPT/BRONTO_STORlogo.webp",
    subtitle: "Made For Exabyte Capability",
    shortDescription:
      "Scalable, software-defined data platform built for exabyte-level AI/ML, cloud and enterprise workloads—offering unified storage, self-healing protection and multi-protocol access with cloud-native flexibility.",
    description:
      "BRONTO STOR is a scale-out software-defined storage platform designed for exabyte-level capacity and high-performance access at enterprise scale. It features hyperconverged storage architecture, self-healing data protection, multi-protocol access and strong data security, making it ideal for modern AI/ML workloads, HPC, data analytics and containerized deployments. Its cloud-native design, Kubernetes support, multi-site WAN replication and simplified management enable robust and flexible solutions for demanding applications across various industries.",
    image: "/dashboarddemoOPT/bronto-stor.webp",
    primaryBtn: "Know More",
    redirectlink: "/products/data-center?tab=bronto-stor",
    secondaryBtn: "Schedule a Demo",
    highlights: [
      "Up to 3 PB NVMe storage per server",
      "Up to 8000 server nodes",
      "Up to 30 GB/s",
    ],
  },
  {
    id: 3,
    title: "/productsNewOPT/bryck-oslogo.webp",
    subtitle: "Edge Computing Platform",
    shortDescription:
      "Hyperconverged edge computing platform that combines storage and AI to deliver real-time, autonomous intelligence at scale.",
    description:
      "BRYCK OS is an advanced edge computing platform from Tsecond, designed to bring large-scale data processing and AI inferencing directly to the edge. It integrates storage and AI processing into a single unit, enabling real-time decision-making without reliance on cloud infrastructure, thereby overcoming network limitations and the challenges of enormous data volumes. Empowering enterprises by transforming edge data into immediate, actionable intelligence, ensuring low latency, data privacy and autonomy.",
    image: "/dashboarddemoOPT/bryck-os.webp",
    primaryBtn: "Know More",
    redirectlink: "/products/data-center?tab=bronto-stor",
    secondaryBtn: "Schedule a Demo",
    highlights: [
      "Eliminating cloud dependency",
      "Low latency",
      "Data security",
    ],
  },
];

const DashboardDemoV3 = () => {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);

  const toggleAutoplay = () => {
    if (swiperRef.current && swiperRef.current.autoplay) {
      if (isPlaying) {
        swiperRef.current.autoplay.stop();
      } else {
        swiperRef.current.autoplay.start();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleKnowMore = (slide) => {
    if (!slide.redirectlink) return;
    if (slide.redirectlink.startsWith("http")) {
      window.open(slide.redirectlink, "_blank");
    } else {
      router.push(slide.redirectlink);
    }
  };

  const handleScheduleDemo = () => {
    router.push("/contact#footer");
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section
      className="w-full relative pt-12 pb-2 px-4"
      id="dashboard"
      style={{
        backgroundColor: "#050816",
        backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative container-padding section-block-padding">
        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={10}
          loop
          speed={1400}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            if (paginationRef.current) {
              swiper.params.pagination.el = paginationRef.current;
              swiper.pagination.destroy();
              swiper.pagination.init();
              swiper.pagination.render();
              swiper.pagination.update();
            }
          }}
          onInit={(swiper) => {
            if (paginationRef.current && isMounted) {
              swiper.params.pagination.el = paginationRef.current;
              swiper.pagination.destroy();
              swiper.pagination.init();
              swiper.pagination.render();
              swiper.pagination.update();
            }
          }}
          pagination={{
            el: paginationRef.current,
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active hero-bullet-active",
          }}
          className="hero-swiper has-custom-pagination"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="pb-8 mx-auto ">
                {/* Card container */}
                <div
                  className="relative overflow-hidden rounded-[6px] border-[0.5px] border-white/60 bg-red-600 min-h-[720px] md:min-h-[1040px] lg:min-h-[600px] "
                  style={{
                    background: "rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                  }}
                >
                  {/* Optional inner gradient sheen */}
                  <div className="absolute inset-0 pointer-events-none " />
                  <div className="relative z-10 flex flex-col md:flex-row items-stretch gap-8 md:gap-14 section-block-padding container-padding">
                    {/* Left: Text content */}
                    <div className="flex-1 flex flex-col justify-between gap-6 md:gap-8 lg:w-1/2">
                      {/* Logo */}
                      <div className="w-full flex lg:block justify-center lg:justify-start">
                        <div className=" h-10 md:h-12 w-full">
                          <div className="relative h-full w-full">
                            <Image
                              src={slide.title}
                              alt={slide.subtitle}
                              fill
                              loading="lazy"
                              className="object-contain object-center md:object-left"
                              sizes="(max-width: 768px) 90vw, 45vw"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right: Dashboard image mobile*/}
                      <div className="flex-1 flex lg:hidden items-center justify-center w-full md:h-[55vh]">
                        <div className="w-full ">
                          <div className="relative overflow-hidden rounded-[8px] border-[0.5px] border-white/60 bg-[rgba(212,212,212,0.08)] backdrop-blur-[40px] shadow-[0_14px_35px_rgba(0,0,0,0.8)] p-2 w-full ">
                            <Image
                              src={slide.image}
                              alt={slide.subtitle}
                              width={900}
                              height={540}
                              className="w-full h-auto object-cover rounded-[6px]"
                              loading="lazy"
                              quality={95}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Heading & description */}
                      <div className="space-y-3 md:space-y-4 text-center lg:text-start">
                        <h2 className="fl1 !text-white">{slide.subtitle}</h2>
                        <p className="fl4 !text-gray-200 leading-relaxed lg:text-left text-center">
                          {slide.shortDescription}
                        </p>
                      </div>

                      {/* Highlights row */}
                      <div className="flex flex-row items-center gap-4 sm:gap-6 text-xs md:text-sm !text-gray-100 h-[80px] py-4">
                        {slide.highlights.map((h, idx) => (
                          <React.Fragment key={idx}>
                            <span className="fl4 px-2 text-center w-full md:w-auto !text-gray-100">
                              {h}
                            </span>
                            {idx < slide.highlights.length - 1 && (
                              <div className="block w-px h-6 !bg-white/90 " />
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="flex flex-col md:flex-row lg:justify-start justify-center items-center gap-4 pt-2 md:pt-4">
                        {slide.id !== 3 && (
                          <button
                            className="gradient-bg-btn w-[200px]"
                            onClick={() => handleKnowMore(slide)}
                          >
                            {slide.primaryBtn}
                          </button>
                        )}

                        <div className="gradient-btn-wrapper ">
                          <button
                            className="gradient-btn w-[200px]"
                            onClick={() => router.push("/contact#footer")}
                          >
                            Schedule a Demo
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Right: Dashboard image desktop*/}
                    <div className="flex-1 hidden lg:flex items-center justify-center w-full lg:w-1/2">
                      <div className="w-full">
                        <div className="relative w-full">
                          {/* Glow Layer */}
                          <div
                            className="absolute inset-0 rounded-[10px] blur-3xl opacity-60
                      bg-gradient-to-l from-[#aa00f8] via-purple-500 to-[#008dff]"
                          ></div>

                          {/* Card */}
                          <div
                            className="relative overflow-hidden rounded-[6px] border-[0.5px] border-white/60 
                      bg-black/10 backdrop-blur-[1px] p-4 w-full"
                          >
                            <div className="relative w-full aspect-[16/9]">
                              <Image
                                src={slide.image}
                                alt={slide.subtitle}
                                fill
                                className="object-cover rounded-[6px]"
                                loading="lazy"
                                quality={95}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Play/Pause + Pagination Controls */}
        <div className="w-full flex justify-center items-center">
          <div className="flex justify-center items-center gap-0">
            <button
              onClick={toggleAutoplay}
              className="play-pause-btn"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <IoPause className="md:w-4 w-3 h-3 md:h-4 text-[#fff] dark:text-[#555]" />
              ) : (
                <IoPlay className="md:w-4 w-3 h-3 md:h-4 text-[#fff] dark:text-[#555]" />
              )}
            </button>
            <div className="h-6 items-center flex justify-center">
              <div ref={paginationRef} className="custom-pagination"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardDemoV3;
