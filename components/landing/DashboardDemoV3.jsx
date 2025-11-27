"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import { useRouter } from "next/navigation";

import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    title: "/productsNewOPT/DataDart.webp",
    subtitle: "Data Migration Made Effortless",
    shortDescription:
      "Move petabytes of data securely without network limitations using rugged hardware and end-to-end encryption.",
    description:
      "Tsecond DataDart is a unified, high-capacity data transport service that enables organizations to migrate any volume of data (up to petabytes) without network limitations. Using rugged BRYCK hardware, DataDart securely moves data to and from any cloud or on-premise location, with end-to-end management, encryption, and seamless integration for rapid, reliable, and physically secure transfers across enterprise, government, and defense operations.",
    image: "/dashboarddemoOPT/datadart.webp",
    primaryBtn: "Know More",
    redirectlink: "https://datadart.services/",
    secondaryBtn: "Schedule a demo",
    highlights: [
      "Migrate Multiple PB's of data simultaneously",
      "Cloud Agnostic",
      "Move 1PB daily",
    ],
  },
  {
    id: 2,
    title: "/productsNewOPT/BRONTO_STORlogo.webp",
    subtitle: "Scale Out Software-Defined Storage",
    shortDescription:
      "Exabyte-scale software-defined storage with self-healing protection, multi-protocol access, and cloud-native architecture for AI/ML workloads.",
    description:
      "BRONTO STOR is a scale-out software-defined storage platform designed for exabyte-level capacity and high-performance access at enterprise scale. It features unified storage architecture, self-healing data protection, multi-protocol access, and strong data security, making it ideal for modern AI/ML workloads, HPC, data analytics, and containerized deployments. Its cloud-native design, Kubernetes support, multi-site WAN replication, and simplified management enable robust and flexible solutions for demanding applications across various industries.",
    image: "/dashboarddemoOPT/bronto-stor.webp",
    primaryBtn: "Know More",
    redirectlink: "/products/data-center?tab=bronto-stor",
    secondaryBtn: "Schedule a demo",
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
    shortDescription:
      "Advanced edge computing OS that brings AI processing and storage to the edge, enabling real-time decisions without cloud dependency.",
    description:
      "BRYCK OS is an advanced edge computing platform from Tsecond, designed to bring large-scale data processing and AI inferencing directly to the edge. It integrates storage and AI processing into a single unit, enabling real-time decision-making without reliance on cloud infrastructure, thereby overcoming network limitations and the challenges of enormous data volumes. Empowering enterprises by transforming edge data into immediate, actionable intelligence, ensuring low latency, data privacy, and autonomy.",
    image: "/dashboarddemoOPT/bryck-os.webp",
    primaryBtn: "Know More",
    redirectlink: "/products/data-center?tab=bronto-stor",
    secondaryBtn: "Schedule a demo",
    highlights: [
      "Eliminating cloud dependency",
      "Low latency",
      "Data security",
    ],
  },
];

const DashboardDemoV3 = () => {
  const router = useRouter();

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

  return (
    <section
      className="w-full relative pt-12 pb-2 px-4"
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
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active hero-bullet-active",
          }}
          className="hero-swiper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="pb-6 mx-auto">
                {/* Card container */}
                <div className="relative overflow-hidden rounded-[8px] border-[0.5px] border-white/60 bg-[#16183450] backdrop-blur-lg ">
                  {/* Optional inner gradient sheen */}
                  <div className="absolute inset-0 pointer-events-none " />

                  <div className="relative z-10 flex flex-col md:flex-row items-stretch gap-8 md:gap-14 px-6 md:px-8  py-8 md:py-10">
                    {/* Left: Text content */}
                    <div className="flex-1 flex flex-col justify-evenly gap-6 md:gap-8 lg:w-1/2">
                      {/* Logo */}
                      <div className="w-full flex lg:block justify-center lg:justify-start">
                        <div className="relative h-10 md:h-12 w-40 md:w-52">
                          <Image
                            src={slide.title}
                            alt={slide.subtitle}
                            fill
                            className="object-contain md:object-left"
                            loading="lazy"
                            quality={85}
                          />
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
                        <h2 className="text-white font-poppins-semibold text-xl md:text-3xl 3xl:text-4xl">
                          {slide.subtitle}
                        </h2>
                        <p className="text-sm md:text-base 3xl:text-lg text-gray-200 leading-relaxed  lg:text-left text-center">
                          {slide.shortDescription}
                        </p>
                      </div>

                      {/* Highlights row */}
                      <div className="flex flex-row items-center gap-4 sm:gap-6 text-xs md:text-sm text-gray-100 h-[80px] py-4">
                        {slide.highlights.map((h, idx) => (
                          <React.Fragment key={idx}>
                            <span className="px-2 text-center w-full md:w-auto">
                              {h}
                            </span>
                            {idx < slide.highlights.length - 1 && (
                              <div className="block w-px h-6 bg-white/90 " />
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="flex flex-col md:flex-row lg:justify-start justify-center items-center gap-4 pt-2 md:pt-4">
                        <button
                          className="gradient-bg-btn w-[250px]"
                          onClick={() => handleKnowMore(slide)}
                        >
                          {slide.primaryBtn}
                        </button>

                        <button
                          className="w-[250px] md:py-[9px] py-[6px] rounded-[6px] border border-white/70 bg-transparent text-white text-sm md:text-base font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-all bg-red-600"
                          onClick={handleScheduleDemo}
                        >
                          <svg
                            className="w-4 h-4 md:w-5 md:h-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                          <span>{slide.secondaryBtn}</span>
                        </button>
                      </div>
                    </div>

                    {/* Right: Dashboard image desktop*/}
                    <div className="flex-1 hidden lg:flex items-center justify-center w-full lg:w-1/2 md:h-[55vh]">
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
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default DashboardDemoV3;
