"use client";
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRouter } from "next/navigation";

const DashboardDemo = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (swiperRef.current && prevRef.current && nextRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, [swiperRef, prevRef, nextRef]);

  const slides = [
    {
      id: 1,
      title: "/productsNewOPT/DataDart.webp",
      subtitle: "Data Migration Made Effortless",
      description:
        "Tsecond DataDart is a unified, high-capacity data transport service that enables organizations to migrate any volume of data (up to petabytes) without network limitations. Using rugged BRYCK hardware, DataDart securely moves data to and from any cloud or on-premise location, with end-to-end management, encryption, and seamless integration for rapid, reliable, and physically secure transfers across enterprise, government, and defense operations.",
      image: "/dashboarddemoOPT/datadart.webp",
      primaryBtn: "Know More",
      redirectlink: "https://datadart.services/",
      secondaryBtn: "Schedule a Demo",
      bottomTitle:
        "The fastest, efficient and cost-effective last-mile solution",
      bottomSubtitle:
        "Data Dart delivers the flexibility to transport any capacity between edges, clouds and data centers.",
      highlights: [
        "Migrate Multiple Petabytes of data simultaneously",
        "Cloud Agnostic",
        "Move 1PB daily",
      ],
    },
    {
      id: 2,
      title: "/productsNewOPT/BRONTO_STORlogo.webp",
      subtitle: "Scale Out Software-Defined Storage",
      description:
        "BRONTO STOR is a scale-out software-defined storage platform designed for exabyte-level capacity and high-performance access at enterprise scale. It features unified storage architecture, self-healing data protection, multi-protocol access, and strong data security, making it ideal for modern AI/ML workloads, HPC, data analytics, and containerized deployments. Its cloud-native design, Kubernetes support, multi-site WAN replication, and simplified management enable robust and flexible solutions for demanding applications across various industries.",
      image: "/dashboarddemoOPT/bronto-stor (2)v2.webp",
      primaryBtn: "Know More",
      redirectlink: "/products/data-center?tab=bronto-stor",
      secondaryBtn: "Schedule a Demo",
      bottomTitle: "MADE FOR EXABYTES CAPABILITY",
      bottomSubtitle:
        "Scalable, software-defined data platform built for exabyte-level AI/ML, cloud, and enterprise workloads—offering unified storage, self-healing protection, and multi-protocol access with cloud-native flexibility.",
      highlights: [
        "Up to 3 PB NVMe storage per server",
        "Up to 8000 server nodes",
        "Up to 30 GB/s",
      ],
    },
    {
      id: 3,
      title: "/productsNewOPT/bryck-oslogo.webp",
      subtitle: "Activating Data That Runs World",
      description:
        "BRYCK OS is an advanced edge computing platform from Tsecond, designed to bring large-scale data processing and AI inferencing directly to the edge. It integrates storage and AI processing into a single unit, enabling real-time decision-making without reliance on cloud infrastructure, thereby overcoming network limitations and the challenges of enormous data volumes.Empowering enterprises by transforming edge data into immediate, actionable intelligence, ensuring low latency, data privacy, and autonomy. It is built on an ontology and leverages industrial AI to enhance visibility and adaptability across the entire product lifecycle",
      image: "/dashboarddemoOPT/bryck-os.webp",
      primaryBtn: "Know More",
      redirectlink: "/products/data-center?tab=bronto-stor",
      secondaryBtn: "Schedule a Demo",
      bottomTitle: "Edge Computing Platform",
      bottomSubtitle:
        "Unified edge computing platform that combines storage and AI to deliver real-time, autonomous intelligence at scale",
      highlights: [
        "Eliminating cloud dependency",
        "Low latency",
        "Data security",
      ],
    },
  ];

  return (
    <section
      className="w-full justify-center relative items-center pt-10 md:pt-16 3xl:pt-20 overflow-hidden"
      style={{
        backgroundColor: "#171717",
        backgroundImage: "url('/landingOPT/tsecond-bg-image.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute bg-black/50 inset-0"></div>
      <div className="w-full relative">
        <Swiper
          modules={[Navigation, Autoplay, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiperRef.current = swiper;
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
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 20000,
            disableOnInteraction: false,
          }}
          loop={true}
          speed={1200}
          className="overflow-hidden [&_.swiper-pagination]:!relative [&_.swiper-pagination]:!md:mt-20 [&_.swiper-pagination]:!mt-10 [&_.swiper-pagination-bullet]:!bg-white [&_.swiper-pagination-bullet]:!opacity-50 [&_.swiper-pagination-bullet-active]:!opacity-100"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="flex flex-col items-center title-content-gap">
                {/* <h2 className="text-white title !font-mont-bold md:!text-[40px] pb-2 md:pb-1 !text-[24px] font-bold text-center leading-[1.2]">
                  {slide.title} 
                </h2> */}

                <div className="relative md:w-60 w-30 h-auto mb-3">
                  <Image
                    src={slide.title}
                    alt={`${slide.title} Dashboard Title`}
                    width={240}
                    height={80}
                    className="w-full h-auto"
                    loading="lazy"
                    quality={75}
                    style={{ width: "auto", height: "auto" }}
                  />
                </div>

                <h3
                  className="text-center title !font-mont-bold font-bold md:!text-[38px] !text-[20px] md:text-left"
                  style={{
                    background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {slide.subtitle}
                </h3>
              </div>

              <div className="w-full mx-auto container-padding grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                <div className="order-2 md:order-1 text-center md:text-left md:pl-4 3xl:pl-8 space-y-6 font-poppins">
                  {/* Title and Subtitle */}
                  <div>
                    {slide.bottomTitle && (
                      <h3 className="text-white uppercase font-poppins-semibold text-[18px] md:text-[24px] mb-3 leading-tight">
                        {slide.bottomTitle}
                      </h3>
                    )}
                    <p className="text-gray-300 text-[14px] md:text-[16px] leading-relaxed">
                      {slide.bottomSubtitle}
                    </p>
                  </div>

                  {/* 3 Column Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {slide.highlights?.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="border border-[#8b8b8b] rounded-[10px] p-4 text-center flex items-center justify-center bg-white/20 hover:bg-white/30 backdrop-blur-[4px] transition-colors"
                      >
                        <span className="text-white font-medium text-[14px] md:text-[17px]">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex justify-center md:justify-start gap-4 pt-4 mt-[3.2rem]">
                    {slide?.id !== 3 && (
                      <button
                        className="gradient-bg-btn"
                        onClick={() =>
                          window.open(`${slide?.redirectlink}`, "_blank")
                        }
                      >
                        {slide.primaryBtn}
                      </button>
                    )}
                    <div className="gradient-btn-wrapper">
                      <a
                        href={slide.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <button
                          className="gradient-btn"
                          onClick={() => router.push("/contact")}
                        >
                          {slide.secondaryBtn}
                        </button>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="order-1 md:order-2 flex justify-center relative">
                  <div
                    className="relative"
                    style={{
                      boxShadow:
                        "0 12px 40px rgba(0,0,0,0.4), 0 0 40px rgba(155,14,248,0.6), 0 0 60px rgba(32,128,249,0.6)",
                    }}
                  >
                    <div className="relative max-w-full h-auto rounded-[10px]">
                      <Image
                        src={slide.image}
                        alt={`${slide.title} Dashboard Mockup`}
                        width={700}
                        height={450}
                        className="object-contain rounded-[10px]"
                        loading="lazy"
                        quality={75}
                        style={{ width: "auto", height: "auto" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div
          ref={prevRef}
          className="absolute top-1/2 -translate-y-1/2 left-1 md:left-6 z-20 
             size-10 md:size-12 flex items-center justify-center 
             rounded-full bg-black/60 text-white text-xl md:text-2xl 
             cursor-pointer hover:scale-110 transition"
          style={{ left: "0.5rem" }}
        >
          <FiChevronLeft className="text-xl md:text-2xl" />
        </div>

        <div
          ref={nextRef}
          className="absolute top-1/2 -translate-y-1/2 right-2 md:right-6 z-20 
             size-10 md:size-12 flex items-center justify-center 
             rounded-full bg-black/60 text-white text-xl md:text-2xl 
             cursor-pointer hover:scale-110 transition"
          style={{ right: "0.5rem" }}
        >
          <FiChevronRight className="text-xl md:text-2xl" />
        </div>
      </div>
    </section>
  );
};

export default DashboardDemo;
