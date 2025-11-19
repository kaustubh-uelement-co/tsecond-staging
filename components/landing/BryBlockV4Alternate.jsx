"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FiChevronLeft, FiChevronRight, FiDownloadCloud } from "react-icons/fi";
import { useRouter } from "next/navigation";

const BryBlockV4Alternate = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  const router = useRouter();
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [loadedImages, setLoadedImages] = useState({});

  const tabs = [
    {
      src: "/publicOPT/BRYCK1.webp",
      datasheet: "/datasheet/BRYCK Platform_Datasheet.pdf",
      img: "/productsOPT/BRYCK-Logo.webp",
      name: "BRYCK",
      activelink: "/products/edge-storage?tab=bryck",
      content:
        "Revolutionary AI and Storage Performance, Scalability, Efficiency & Security for Every Edge",
      highlights: ["Up to 1664 TOPS", "Up to 512TB Storage", "Up to 20 GB/s"],
    },
    {
      src: "/publicOPT/BRYCK1.webp",
      datasheet: "/datasheet/BRYCK-AI2.pdf",
      img: "/productsOPT/BRYCKAI_Logo.webp",
      name: "BRYCK AI",
      activelink: "/products/edge-ai?tab=bryck-ai",
      AI: true,
      content:
        "Revolutionary AI and Storage Performance, Scalability, Efficiency & Security for Every Edge",
      highlights: ["Up to 1664 TOPS", "Up to 512TB Storage", "Up to 20 GB/s"],
    },
    {
      src: "/publicOPT/block-image.webp",
      datasheet: "/datasheet/BRYCK-block2.pdf",
      img: "/productsOPT/BRYCKBlock_Logo.webp",
      activelink: "/products/edge-storage?tab=bryck-block",
      name: "BRYCK Block (U.2)",
      content: "World's First 128 TB Fault Tolerance U.2 SSD",
      highlights: ["Up to 128TB", "3.5GB/s", "3PB in 2U"],
    },
    {
      src: "/publicOPT/ai-drive-front.webp",
      datasheet: "/datasheet/AI_Drive2.pdf",
      img: "/productsOPT/ai-drive-logo.webp",
      name: "AI Drive (U.2)",
      activelink: "/products/edge-ai?tab=ai-drive",
      AI: true,
      content: "World's First AI + Storage U.2 SSD",
      highlights: ["Up to 64TB", "Up to 160 TOPS", "Operates at just 25W"],
    },
    {
      src: "/publicOPT/BRYCK-Mini1.webp",
      datasheet: "/datasheet/BRYCK_Mini2.pdf",
      img: "/productsOPT/BRYCKMini_Logo.webp",
      name: "BRYCK Mini",
      activelink: "/products/edge-storage?tab=bryck-mini",
      content:
        "Hyperconverged Compute, Storage performance, Scalability, Efficiency & Security for Every Edge",
      highlights: ["Up to 512TB", "5GB/s", "AES 256-bit data encryption"],
    },
    {
      src: "/publicOPT/BRYCK-Mini1.webp",
      datasheet: "/datasheet/BRYCK AI_Mini2.pdf",
      img: "/productsOPT/BRYCKAIMini_Logo.webp",
      name: "BRYCK AI Mini",
      activelink: "/products/edge-ai?tab=bryck-ai-mini",
      AI: true,
      content:
        "High-performance AI inferencing and high-speed data storage in one unit for disadvantage edge, mobile, field deployments",
      highlights: ["Up to 256TB", "Up to 832 TOPS", "260W"],
    },
    {
      src: "/productsOPT/Bryck Ai Cube.webp",
      datasheet: "/datasheet/Tsecond_BRYCK AI CUBE_Datasheet.pdf",
      img: "",
      name: "BRYCK AI Cube",
      activelink: "/products/edge-storage?tab=bryck-cube",
      AI: true,
      content:
        "SOSA-aligned, CMOSS-compliant Edge Al platform delivering scalable, secure compute and storage for rugged airborne and ground mobile inferencing ",
      highlights: [" Up to 256TB", "Up to 416 TOPS", "15 lbs"],
    },
  ];

  // Preload all images on mount
  useEffect(() => {
    tabs.forEach((tab, index) => {
      const img = new window.Image();
      img.onload = () => {
        setLoadedImages((prev) => ({ ...prev, [index]: true }));
      };
      img.src = tab.src;
    });
  }, []);

  return (
    <div className="bg-[var(--eee-gray)] text-[var(--foreground)] section-block-padding overflow-hidden">
      <div className="container-padding">
        <h1 className="title text-left title-content-gap text-[var(--black-white)] mb-8">
          Pioneering Edge AI + Storage
        </h1>

        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            speed={600}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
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
            }}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet hero-bullet",
              bulletActiveClass:
                "swiper-pagination-bullet-active hero-bullet-active",
            }}
            className="hero-swiper"
          >
            {tabs.map((tab, index) => (
              <SwiperSlide key={index}>
                {/* Mobile View - Centered Layout */}
                <div className="flex md:hidden flex-col items-center py-4">
                  <div className="mb-6">
                    {tab.img ? (
                      <Image
                        src={tab.img}
                        alt={tab.name}
                        width={200}
                        height={60}
                        className="h-12 w-auto object-contain"
                        priority={index === 0}
                      />
                    ) : (
                      <h2 className="text-2xl font-bold font-mont-bold text-[var(--black-white)]">
                        {tab.name}
                      </h2>
                    )}
                  </div>

                  <div className="relative w-full max-w-[250px] h-48 mb-6">
                    {!loadedImages[index] && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10">
                        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                      </div>
                    )}
                    <Image
                      src={tab.src}
                      alt={tab.name}
                      fill
                      className={`object-contain transition-opacity duration-300 ${
                        loadedImages[index] ? "opacity-100" : "opacity-0"
                      }`}
                      sizes="(max-width: 600px) 100vw, 480px"
                      priority={index === 0}
                    />
                  </div>

                  <div className="flex items-center justify-center gap-0 w-full max-w-3xl mb-6 px-4">
                    {tab.highlights?.map((highlight, idx) => (
                      <React.Fragment key={idx}>
                        <div className="bg-white rounded-lg px-4 py-3 text-center shadow-md border border-gray-200 flex-1 min-h-[85px] flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-800">
                            {highlight}
                          </span>
                        </div>
                        {idx < tab.highlights.length - 1 && (
                          <div className="w-px h-12 bg-gray-400 mx-3"></div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <p className="text-center text-base text-[var(--black-white)] max-w-3xl mb-8 px-4">
                    {tab.content}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      className="gradient-bg-btn min-w-[170px]"
                      onClick={() => router.push(tab.activelink)}
                    >
                      Learn More
                    </button>
                    <button
                      className="px-6 py-2 rounded-full bg-black text-white font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition min-w-[170px]"
                      onClick={() => window.open(tab.datasheet, "_blank")}
                    >
                      <FiDownloadCloud />
                      Datasheet
                    </button>
                  </div>
                </div>

                {/* Desktop View - Split Layout */}
                <div className="hidden md:flex items-center gap-12 py-8">
                  {/* Left Side - Content */}
                  <div className="w-1/2 flex flex-col">
                    <div className="mb-8">
                      {tab.img ? (
                        <Image
                          src={tab.img}
                          alt={tab.name}
                          width={200}
                          height={60}
                          className="h-16 w-auto object-contain -pl-4"
                          priority={index === 0}
                        />
                      ) : (
                        <h2 className="text-3xl font-bold text-[var(--black-white)]">
                          {tab.name}
                        </h2>
                      )}
                    </div>

                    {/* Highlights - Horizontal */}
                    <div className="flex items-center gap-0 mb-8">
                      {tab.highlights?.map((highlight, idx) => (
                        <React.Fragment key={idx}>
                          <div className="bg-white rounded-lg px-3 py-4 text-center shadow-md border border-gray-200 w-[170px] min-h-[90px] flex items-center justify-center">
                            <span className="text-base font-medium text-gray-800 leading-tight">
                              {highlight}
                            </span>
                          </div>
                          {idx < tab.highlights.length - 1 && (
                            <div className="w-px h-16 bg-gray-400 mx-3"></div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-lg text-[var(--black-white)] mb-8 leading-relaxed">
                      {tab.content}
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-4 md:mb-10">
                      <button
                        className="gradient-bg-btn min-w-[170px]"
                        onClick={() => router.push(tab.activelink)}
                      >
                        Learn More
                      </button>
                      <button
                        className="px-6 py-3 rounded-full bg-black text-white font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition min-w-[170px]"
                        onClick={() => window.open(tab.datasheet, "_blank")}
                      >
                        <FiDownloadCloud />
                        Datasheet
                      </button>
                    </div>
                  </div>

                  {/* Right Side - Image */}
                  <div className="w-1/2 relative h-[300px]">
                    {!loadedImages[index] && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10">
                        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                      </div>
                    )}
                    <Image
                      src={tab.src}
                      alt={tab.name}
                      fill
                      className={`object-contain transition-opacity duration-300 ${
                        loadedImages[index] ? "opacity-100" : "opacity-0"
                      }`}
                      sizes="(max-width: 768px) 0px, 50vw"
                      priority={index === 0}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Arrows - Mobile: at image level, Desktop: at bottom */}
          <div
            ref={prevRef}
            className="absolute top-[35%] md:top-auto md:bottom-8 -translate-y-1/2 md:translate-y-0 left-2 md:left-0 z-20 
              w-8 h-8 md:w-12 md:h-12 flex items-center justify-center 
              rounded-full text-white text-xl md:text-2xl 
              cursor-pointer hover:scale-110 transition shadow-lg"
            style={{
              background:
                "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
            }}
          >
            <FiChevronLeft />
          </div>

          <div
            ref={nextRef}
            className="absolute top-[35%] md:top-auto md:bottom-8 -translate-y-1/2 md:translate-y-0 right-2 md:right-0 z-20 
              w-8 h-8 md:w-12 md:h-12 flex items-center justify-center 
              rounded-full text-white text-xl md:text-2xl 
              cursor-pointer hover:scale-110 transition shadow-lg"
            style={{
              background:
                "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
            }}
          >
            <FiChevronRight />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BryBlockV4Alternate;
