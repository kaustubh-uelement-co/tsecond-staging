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

const BryBlockV4 = () => {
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
      modelSrc: "/BRYCK_Model-1.glb",
      img: "/productsOPT/BRYCK-Logo.webp",
      name: "BRYCK",
      activelink: "/products/edge-storage?tab=bryck",
      content: "Activating the Data that runs the world",
      highlights: ["Up to 1PB Storage", "14 lbs", "Up to 40GB/s"],
      specs: {
        Capacity: "Up to 1PB raw capacity",
        Dimension: "5″ x 5.4″ x 10″",
        Weight: "14 lbs",
        Throughput: "Up to 40 Gb/s",
        "Power Input": "240-800 W",
      },
    },
    {
      src: "/publicOPT/BRYCK1.webp",
      datasheet: "/datasheet/BRYCK-AI2.pdf",
      modelSrc: "/BRYCK_Model-1.glb",
      img: "/productsOPT/BRYCKAI_Logo.webp",
      name: "BRYCK AI",
      activelink: "/products/edge-ai?tab=bryck-ai",
      AI: true,
      content:
        "Revolutionary AI and Storage Performance, Scalability, Efficiency & Security for Every Edge",
      highlights: ["Up to 1664 TOPS", "Up to 512TB Storage", "Up to 20 GB/s"],
      specs: {
        Capacity: "448TB",
        Dimension: "5″ x 5.4″ x 10″",
        Weight: "14 lbs",
        Performance: "Up to 1664 TOPS",
        "Power Input": "240-320/800 W",
      },
    },
    {
      src: "/publicOPT/block-image.webp",
      datasheet: "/datasheet/BRYCK-block2.pdf",
      modelSrc: "/bryck_block-v1.0.glb",
      img: "/productsOPT/BRYCKBlock_Logo.webp",
      activelink: "/products/edge-storage?tab=bryck-block",
      name: "BRYCK Block (U.2)",
      content: "World's First 128 TB Fault Tolerance U.2 SSD",
      highlights: ["Up to 128TB", "3.5GB/s", "3PB in 2U"],
      specs: {
        Capacity: "Up to 128TB",
        Dimension: "0.60″ x 3.95″ x 2.75″",
        Weight: "1 lb",
        Throughput: "Up to 30 Gb/s",
        "Power Input": "25 W",
      },
    },
    {
      src: "/publicOPT/ai-drive-front.webp",
      datasheet: "/datasheet/AI_Drive2.pdf",
      modelSrc: "/Block-AI-Drive.glb",
      img: "/productsOPT/ai-drive-logo.webp",
      name: "AI Drive (U.2)",
      activelink: "/products/edge-ai?tab=ai-drive",
      AI: true,
      content: "World's First AI + Storage U.2 SSD",
      highlights: ["Up to 64TB", "Up to 160 TOPS", "Operates at just 25W"],
      specs: {
        Capacity: "64TB",
        Dimension: "0.60″ x 3.95″ x 2.75″",
        Weight: "1 lb",
        Performance: "104 TOPS",
        "Power Input": "25 W",
      },
    },
    {
      src: "/publicOPT/BRYCK-Mini1.webp",
      datasheet: "/datasheet/BRYCK_Mini2.pdf",
      modelSrc: "/Bryck-Block.glb",
      img: "/productsOPT/BRYCKMini_Logo.webp",
      name: "BRYCK Mini",
      activelink: "/products/edge-storage?tab=bryck-mini",
      content:
        "Hyperconverged Compute, Storage performance, Scalability, Efficiency & Security for Every Edge",
      highlights: ["Up to 512TB", "5GB/s", "AES 256-bit data encryption"],
      specs: {
        Capacity: "256TB",
        Dimension: "13.5″ x 7″ x 3″",
        Weight: "11 lbs",
        Throughput: "5+ Gb/s",
        "Power Input": "264V AC, 50-400 HZ, Internal PSU's",
      },
    },
    {
      src: "/publicOPT/BRYCK-Mini1.webp",
      datasheet: "/datasheet/BRYCK AI_Mini2.pdf",
      modelSrc: "/Bryck-Block.glb",
      img: "/productsOPT/BRYCKAIMini_Logo.webp",
      name: "BRYCK AI Mini",
      activelink: "/products/edge-ai?tab=bryck-ai-mini",
      AI: true,
      content:
        "High-performance AI inferencing and high-speed data storage in one unit for disadvantage edge, mobile, field deployments",
      highlights: ["Up to 256TB", "Up to 832 TOPS", "260W"],
      specs: {
        Capacity: "128TB",
        Dimension: "13.5″ x 7″ x 3″",
        Weight: "11 lbs",
        Performance: "416 TOPS",
        "Power Input": "260 W (Max)",
      },
    },
    {
      src: "/productsOPT/Bryck Ai Cube.webp",
      datasheet: "/datasheet/Tsecond_BRYCK AI CUBE_Datasheet.pdf",
      modelSrc: "/Bryck-Block.glb",
      img: "",
      name: "BRYCK AI Cube",
      activelink: "/products/edge-storage?tab=bryck-cube",
      AI: true,
      content:
        "SOSA-aligned, CMOSS-compliant Edge Al platform delivering scalable, secure compute and storage for rugged airborne and ground mobile inferencing ",
      highlights: [" Up to 256TB", "Up to 416 TOPS", "15 lbs"],
      specs: {
        Capacity: "512TB",
        Dimension: "17″ x 10″ x 15″",
        Weight: "30 lbs",
        Performance: "832 TOPS",
        "Power Input": "800 W (Max)",
      },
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

  const activeTab = tabs[activeIndex];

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
              bulletClass: "swiper-pagination-bullet product-bullet",
              bulletActiveClass:
                "swiper-pagination-bullet-active product-bullet-active",
            }}
            className="product-swiper"
          >
            {tabs.map((tab, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col items-center py-8">
                  {/* Product Logo */}
                  <div className="mb-6">
                    {tab.img ? (
                      <Image
                        src={tab.img}
                        alt={tab.name}
                        width={200}
                        height={60}
                        className="h-12 md:h-16 w-auto object-contain"
                        priority={index === 0}
                      />
                    ) : (
                      <h2 className="text-2xl md:text-3xl font-bold text-[var(--black-white)]">
                        {tab.name}
                      </h2>
                    )}
                  </div>

                  {/* Product Image */}
                  <div className="relative w-full max-w-md md:max-w-lg h-64 md:h-80 mb-2">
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
                      sizes="(max-width: 768px) 100vw, 600px"
                      priority={index === 0}
                    />
                  </div>

                  {/* Pagination dots - right below image */}
                  <div className="swiper-pagination-custom flex justify-center gap-2 mb-6"></div>

                  {/* Highlights - Single Row with Vertical Separators */}
                  <div className="flex items-center justify-center gap-0 w-full max-w-3xl mb-6 px-4">
                    {tab.highlights?.map((highlight, idx) => (
                      <React.Fragment key={idx}>
                        <div className="bg-white rounded-lg px-4 py-3 text-center shadow-md border border-gray-200 flex-1">
                          <span className="text-sm md:text-base font-medium text-gray-800">
                            {highlight}
                          </span>
                        </div>
                        {idx < tab.highlights.length - 1 && (
                          <div className="w-px h-12 bg-gray-400 mx-3"></div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-center text-base md:text-lg text-[var(--black-white)] max-w-3xl mb-8 px-4">
                    {tab.content}
                  </p>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Arrows */}
          <div
            ref={prevRef}
            className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 z-20 
              w-10 h-10 md:w-12 md:h-12 flex items-center justify-center 
              rounded-full text-white text-xl md:text-2xl 
              cursor-pointer hover:scale-110   transition shadow-lg "
            style={{
              background:
                "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
            }}
          >
            <FiChevronLeft />
          </div>

          <div
            ref={nextRef}
            className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 z-20 
              w-10 h-10 md:w-12 md:h-12 flex items-center justify-center 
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

export default BryBlockV4;
