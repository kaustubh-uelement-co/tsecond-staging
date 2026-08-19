"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useRouter } from "next/navigation";
import Breadcrumb from "@components/global/Breadcrumb";
import { IoPause, IoPlay } from "react-icons/io5";

const allProducts = [
  // EDGE AI
  {
    name: "bryck-mini",
    displayName: "BRYCK Mini",
    title: "Capture and Transport Massive Data Securely at the Edge",
    category: "Edge AI",
    description:
      "BRYCK Mini: rugged, portable storage up to 512TB with low power use and seamless data transfer",
    img: "/publicOPT/BRYCK-Mini.webp",
    logoImg: "/productsNewOPT/BRYCKMini_Logo.webp",
    link: "/products/edge-ai?tab=bryck-mini",
  },
  {
    name: "bryck-ai-mini-gpu",
    displayName: "BRYCK AI Mini GPU",
    title: "BRING AI TO YOUR DATA",
    category: "Edge AI",
    description:
      "High-performance GPU server optimized for real-time AI inferencing at the tactical edge",
    img: "/productsOPT/BRYCK-AI-Mini-GPU.webp",
    logoImg: "/productsNewOPT/BRYCK-AI-Gpu-logo.webp",
    link: "/products/edge-ai?tab=bryck-ai-mini-gpu",
  },
  {
    name: "bryck-micro-r",
    displayName: "BRYCK Micro-R",
    title:
      "Telemetry and health monitoring of tactical trucks for predictive sustainment",
    category: "Edge AI",
    description:
      "Ruggedized edge computing telemetry and health-monitoring platform designed for real-time mission readiness and vehicle diagnostics.",
    img: "/productsOPT/BRYCK_Micro-R.webp",
    logoImg: "/productsNewOPT/BRYCK-Micro-R_logo.webp",
    link: "/products/edge-ai?tab=bryck-micro-r",
  },
  // {
  //   name: "bryck-ai-mini",
  //   displayName: "BRYCK AI Mini",
  //   title: "RUGGED. PORTABLE. INTELLIGENT.",
  //   category: "Edge AI",
  //   description:
  //     "Real-time AI inferencing and massive local storage - engineered for edge environments",
  //   img: "/publicOPT/BRYCK-Mini.webp",
  //   logoImg: "/productsNewOPT/BRYCKAIMini_Logo.webp",
  //   link: "/products/edge-ai?tab=bryck-ai-mini",
  // },
  // {
  //   name: "ai-drive",
  //   displayName: "AI Drive",
  //   title: "COMPACT. INTELLIGENT. FAST.",
  //   category: "Edge AI",
  //   description:
  //     "AI Drive's U.2 form factor brings AI and storage together for seamless edge operations",
  //   img: "/publicOPT/ai-drive-front.webp",
  //   logoImg: "/productsNewOPT/ai-drive-logo.webp",
  //   link: "/products/edge-ai?tab=ai-drive",
  // },
  // {
  //   name: "bryck-ai-cube",
  //   displayName: "BRYCK AI CUBE",
  //   title: "COMPACT. RUGGED. MISSION-READY.",
  //   category: "Edge AI",
  //   description:
  //     "Delivering unmatched AI compute and storage at the tactical edge",
  //   img: "/productsOPT/Bryck Ai Cube.webp",
  //   logoImg: "/productsNewOPT/Bryck-Ai-Cube.webp",
  //   link: "/products/edge-ai?tab=bryck-ai-cube",
  // },
  // {
  //   name: "bryck-ai",
  //   displayName: "BRYCK AI",
  //   title: "AI. Storage. Anywhere.",
  //   category: "Edge AI",
  //   description:
  //     "High-speed, rugged storage solution built for AI pipelines and edge data capture",
  //   img: "/publicOPT/BRYCK_isolated.webp",
  //   logoImg: "/productsNewOPT/BRYCKAI_Logo.webp",
  //   link: "/products/edge-ai?tab=bryck-ai",
  // },
  // {
  //   name: "bryck-edge-hpc",
  //   displayName: "BRYCK Edge HPC",
  //   title: "Tactical Edge AI and Compute Powerhouse",
  //   category: "Edge AI",
  //   description:
  //     "Half-petabyte, fault-tolerant storage elabled directly at the tactical edge",
  //   img: "/publicOPT/BRYCK_Edge_HPC.webp",
  //   logoImg: "/productsNewOPT/BRYCK_Edge_HPC_logo.webp",
  //   link: "/products/edge-ai?tab=bryck-edge-hpc",
  // },

  // Software
  {
    name: "bronto-stor",
    displayName: "BRONTO STOR",
    title:
      "Scale Exabyte, Ignite AI: BRONTOSTOR – Unified Storage for the Edge Revolution",
    category: "Software",
    description:
      "Massive-capacity storage system engineered for enterprise data centers and petabyte-scale workloads",
    img: "/dashboarddemoOPT/bronto-stor (2)v2.webp",
    logoImg: "/productsNewOPT/BRONTO_STORlogo.webp",
    link: "/products/software?tab=bronto-stor",
  },

  // Edge HPC
  {
    name: "bryck-turbo-hpc",
    displayName: "BRYCK Turbo HPC",
    title: "Tactical Edge AI and Compute Powerhouse",
    category: "Edge HPC",
    description:
      "Half-petabyte, fault-tolerant storage elabled directly at the tactical edge",
    img: "/publicOPT/BRYCK_Edge_HPC.webp",
    logoImg: "/productsNewOPT/BRYCK_Edge_HPC_logo.webp",
    link: "/products/edge-hpc?tab=bryck-turbo-hpc",
  },
  {
    name: "bryck-fxr",
    displayName: "BRYCK-FXR",
    title: "RUGGEDIZED HIGH PERFORMANCE EDGE AI FLYAWAY KIT",
    category: "Edge HPC",
    description: "PETABYTE-SCALE STORAGE AND AI THAT MEETS TSA CABIN BAG SPECS",
    img: "/landingOPT/T2-FXR.webp",
    logoImg: "/productsNewOPT/BRYCK-FXR.png",
    link: "/products/edge-hpc?tab=bryck-fxr",
  },
  {
    name: "bryck-cube",
    displayName: "BRYCK CUBE",
    title: "Rugged Edge Storage: 256 TB Unbreakable in the Heat of Battle",
    category: "Edge HPC",
    description:
      "High-density edge storage system engineered for secure, deployable data centers",
    img: "/productsNewOPT/Bryck-Cube.webp",
    logoImg: "/productsNewOPT/Bryck-Cubelogo.webp",
    link: "/products/edge-hpc?tab=bryck-cube",
  },

  // EDGE STORAGE
  {
    name: "bryck",
    displayName: "BRYCK",
    title: "PETABYTE-CLASS STORAGE, EDGE-READY",
    category: "Edge Storage",
    description:
      "Scalable petabyte-class edge storage for air-gapped and DDIL environments",
    img: "/publicOPT/BRYCK_isolated.webp",
    logoImg: "/productsNewOPT/BRYCK-Logo.webp",
    link: "/products/edge-storage?tab=bryck",
  },
  {
    name: "bryck-block",
    displayName: "BRYCK Block",
    title: "EDGE-READY 128TB NVMe SSD",
    category: "Edge Storage",
    description:
      "In the demanding world of mission-critical operations, where data integrity define success",
    img: "/publicOPT/block-image.webp",
    logoImg: "/productsNewOPT/BRYCKBlock_Logo.webp",
    link: "/products/edge-storage?tab=bryck-block",
  },
  // {
  //   name: "bryck-mini",
  //   displayName: "BRYCK Mini",
  //   title: "Capture and Transport Massive Data Securely at the Edge",
  //   category: "Edge Storage",
  //   description:
  //     "BRYCK Mini: rugged, portable storage up to 512TB with low power use and seamless data transfer",
  //   img: "/publicOPT/BRYCK-Mini.webp",
  //   logoImg: "/productsNewOPT/BRYCKMini_Logo.webp",
  //   link: "/products/edge-storage?tab=bryck-mini",
  // },
  // {
  //   name: "bryck",
  //   displayName: "BRYCK",
  //   title: "PETABYTE-CLASS STORAGE, EDGE-READY",
  //   category: "Edge Storage",
  //   description:
  //     "Scalable petabyte-class edge storage for air-gapped and DDIL environments",
  //   img: "/publicOPT/BRYCK_isolated.webp",
  //   logoImg: "/productsNewOPT/BRYCK-Logo.webp",
  //   link: "/products/edge-storage?tab=bryck",
  // },

  // DATA CENTER
  {
    name: "bryck-fx",
    displayName: "BRYCK-FX",
    title: "BRYCK-FX: Unified NVMe Storage for Mission-Critical Environments",
    category: "Data Center",
    description:
      "High-density compute node optimized for performance, energy efficiency and enterprise-grade reliability",
    img: "/landingOPT/bronto-stor11.webp",
    logoImg: "/productsNewOPT/BRYCK-FX.png",
    link: "/products/data-center?tab=bryck-fx",
  },
  // {
  //   name: "ai-rack",
  //   displayName: "AI Rack",
  //   title: "Enterprise to Edge AI Powerhouse",
  //   category: "Data Center",
  //   description:
  //     "Enterprise-grade AI rack servers designed for scalable, high-performance inferencing and model training",
  //   img: "/landing/ai-rack.png",
  //   logoImg: "/productsNewOPT/Ai-racklogo.webp",
  //   link: "/products/data-center?tab=ai-rack",
  // },
  // {
  //   name: "bronto-stor",
  //   displayName: "BRONTO STOR",
  //   title:
  //     "Scale Exabyte, Ignite AI: BRONTOSTOR – Unified Storage for the Edge Revolution",
  //   category: "Data Center",
  //   description:
  //     "Massive-capacity storage system engineered for enterprise data centers and petabyte-scale workloads",
  //   img: "/dashboarddemoOPT/bronto-stor (2)v2.webp",
  //   logoImg: "/productsNewOPT/BRONTO_STORlogo.webp",
  //   link: "/products/data-center?tab=bronto-stor",
  // },
  // {
  //   name: "t2-fx",
  //   displayName: "T2-FX",
  //   title: "T2-FX: Unified NVMe Storage for Mission-Critical Environments",
  //   category: "Data Center",
  //   description:
  //     "High-density compute node optimized for performance, energy efficiency and enterprise-grade reliability",
  //   img: "/landingOPT/bronto-stor11.webp",
  //   logoImg: "/productsNewOPT/T2-FX.webp",
  //   link: "/products/data-center?tab=t2-fx",
  // },
  // {
  //   name: "t2-fxr",
  //   displayName: "T2-FXR",
  //   title: "RUGGEDIZED HIGH PERFORMANCE EDGE AI FLYAWAY KIT",
  //   category: "Data Center",
  //   description: "PETABYTE-SCALE STORAGE AND AI THAT MEETS TSA CABIN BAG SPECS",
  //   img: "/landingOPT/T2-FXR.webp",
  //   logoImg: "/productsNewOPT/T2-FXR.webp",
  //   link: "/products/data-center?tab=t2-fxr",
  // },
  // {
  //   name: "t2-hx",
  //   displayName: "T2-HX",
  //   title: "Cost-Optimized, Universally Compatible File & Object Storage",
  //   category: "Data Center",
  //   description:
  //     "Powerful hybrid compute node for data center AI and HPC workloads, supporting GPU acceleration and scalability",
  //   img: "/productsOPT/t2hx.webp",
  //   logoImg: "/productsNewOPT/T2-HX.webp",
  //   link: "/products/data-center?tab=t2-hx",
  // },

  // DRIVE
  {
    name: "drive-bryck-ai-block",
    displayName: "BRYCK AI Block",
    title: "COMPACT. INTELLIGENT. FAST.",
    category: "Drive",
    description:
      "AI-accelerated U.2 drive built for high-speed data movement and edge inferencing in rugged environments",
    img: "/publicOPT/ai-drive-front.webp",
    logoImg: "/productsNewOPT/ai-drive-logo.webp",
    link: "/products/drive?tab=drive-bryck-ai-block",
  },
  {
    name: "bryck-block-drive",
    displayName: "BRYCK Block",
    title: "EDGE-READY 128TB NVMe SSD",
    category: "Drive",
    description:
      "Rugged U.2 portable storage drive designed for secure data transport in mission-critical operations",
    img: "/productsOPT/subpage/block-image.webp",
    logoImg: "/productsNewOPT/BRYCKBlock_Logo.webp",
    link: "/products/drive?tab=bryck-block",
  },
];

// IN-only categories
const IN_ONLY_CATEGORIES = ["Software", "Data Center"];

const Products = () => {
  const router = useRouter();
  const [countryCode, setCountryCode] = useState("US");

  useEffect(() => {
    const stored = localStorage.getItem("selectedCountry");
    setCountryCode(stored === "IN" ? "IN" : "US");
  }, []);

  const breadObj = {
    home: "/",
    products: "/products",
  };

  const allCategories = [
    "Edge AI",
    "Edge Storage",
    "Edge HPC",
    "Software",
    "Data Center",
  ];

  // Filter categories based on country
  const categories = useMemo(() => {
    return allCategories.filter((cat) => {
      if (IN_ONLY_CATEGORIES.includes(cat)) {
        return countryCode === "IN";
      }
      return true;
    });
  }, [countryCode]);

  const productsByCategory = useMemo(() => {
    return categories.reduce((acc, category) => {
      acc[category] = allProducts.filter((p) => p.category === category);
      return acc;
    }, {});
  }, [categories]);

  const heroProducts = useMemo(() => {
    return categories.map((cat) => productsByCategory[cat][0]).filter(Boolean);
  }, [categories, productsByCategory]);

  return (
    <div className="bg-[var(--background)] text-[var(--foreground)] min-h-screen transition-colors">
      {/* Hero Section */}
      <HeroSection
        products={heroProducts}
        showBreadcrumb={true}
        breadObj={breadObj}
      />

      {/* Category Sections */}
      <section className="bg-[#ffffff] dark:bg-[var(--background)]">
        {categories.map((category) => (
          <CategorySection
            key={category}
            category={category}
            products={productsByCategory[category]}
          />
        ))}
      </section>
    </div>
  );
};

const HeroSection = ({ products, showBreadcrumb = false, breadObj }) => {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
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

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div
      className="w-full mb-16 relative transition-colors container-padding section-block-breadcrumb"
      style={{
        backgroundColor: "#050816",
        backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />
      {showBreadcrumb && (
        <div className="absolute md:top-12 top-3 left-1/2 -translate-x-1/2 z-20">
          <Breadcrumb breadObj={breadObj} />
        </div>
      )}
      <div className="px-6 pt-2">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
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
          {products.map((product, index) => (
            <SwiperSlide key={index} className="">
              <div
                className="flex flex-col md:flex-row items-center gap-8 md:gap-12 p-10 mb-6 rounded-[6px] border-[0.5px] border-white/60"
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                }}
              >
                {/* Right - Image */}
                <div className="flex-1 flex justify-end order-1 md:order-2 w-full">
                  <div
                    className="relative w-full max-w-md h-[280px] md:h-[300px] rounded-[6px] border-[0.5px] border-white/60 shadow-[0_14px_35px_rgba(0,0,0,0.8)] p-2 flex items-center justify-center"
                    style={{
                      background: "rgba(255, 255, 255, 0.1)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                    }}
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={product?.img}
                        alt={product.displayName}
                        fill
                        loading="lazy"
                        className="object-contain"
                        sizes="(max-width: 768px) 90vw, 45vw"
                      />
                    </div>
                  </div>
                </div>

                {/* Left - Content */}
                <div className="flex-1 text-center md:text-left pl-2 order-2 md:order-1">
                  <div className="mb-4 flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-0">
                    <span className="fl1 !text-white">{product.category}</span>
                    <div className="hidden md:block w-[1px] h-12 bg-gray-500 dark:bg-gray-400 mx-4"></div>
                    <div className="mb-4 md:mb-8 h-10 flex items-center w-fit md:flex-1">
                      {product.logoImg ? (
                        <div className="relative flex justify-center items-center h-full w-full">
                          <Image
                            src={product.logoImg}
                            alt={product.displayName}
                            fill
                            className="object-contain object-center md:object-left"
                          />
                        </div>
                      ) : (
                        <span className="px-3 py-1 bg-blue-100 !text-blue-600 rounded fl1">
                          {product.displayName}
                        </span>
                      )}
                    </div>
                  </div>
                  <h2 className="fl2 mb-2 !text-white">{product.title}</h2>
                  <p className="fl4 !text-white mb-8 md:mb-10 max-w-xl mx-auto md:mx-0">
                    {product.description}
                  </p>
                  <button
                    className="gradient-bg-btn min-w-[200px] mt-4"
                    onClick={() => router.push(product.link)}
                  >
                    Know more
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Play/Pause + Pagination Controls */}
        <div className="w-full flex justify-center items-center relative z-10">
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
    </div>
  );
};

const CategorySection = ({ category, products }) => {
  const prevRefDesktop = useRef(null);
  const nextRefDesktop = useRef(null);
  const prevRefMobile = useRef(null);
  const nextRefMobile = useRef(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isDrive = category === "Drive";
  const slidesPerView = isDrive ? 2.01 : 3.2;

  const needsDesktopNavigation = isDrive
    ? products.length > 2
    : products.length > 3;

  const needsMobileNavigation = products.length > 1;

  return (
    <div className="container-padding section-block-bottom">
      <div className="flex items-center justify-between text-center md:text-start mb-6">
        <h2 className="fl1 !w-full">{category}</h2>

        {/* Desktop Navigation Buttons */}
        {needsDesktopNavigation && (
          <div className="hidden md:flex gap-2">
            <button
              ref={prevRefDesktop}
              className={`w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-primary-700 text-gray-800 dark:text-black shadow-md hover:shadow-lg transition-all hover:scale-[1.01] ${
                isBeginning ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <FiChevronLeft className="w-[20px] h-[20px]" />
            </button>
            <button
              ref={nextRefDesktop}
              className={`w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-primary-700 text-gray-800 dark:text-black shadow-md hover:shadow-lg transition-all hover:scale-[1.01] ${
                isEnd ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <FiChevronRight className="w-[20px] h-[20px]" />
            </button>
          </div>
        )}
      </div>

      <div className="relative">
        {/* Mobile Navigation Buttons */}
        {needsMobileNavigation && (
          <div className="md:hidden">
            <button
              ref={prevRefMobile}
              className={`category-nav-btn-mobile category-nav-btn-left transition-opacity ${
                isBeginning ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <FiChevronLeft className="w-[20px] h-[20px]" />
            </button>
            <button
              ref={nextRefMobile}
              className={`category-nav-btn-mobile category-nav-btn-right transition-opacity ${
                isEnd ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <FiChevronRight className="w-[20px] h-[20px]" />
            </button>
          </div>
        )}

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={10}
          slidesPerView="auto"
          centeredSlides={false}
          loop={false}
          breakpoints={{
            0: {
              slidesPerView: 1.1,
              spaceBetween: 10,
              centeredSlides: true,
            },
            640: {
              slidesPerView: isDrive ? 1.5 : 2,
              centeredSlides: false,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: slidesPerView,
              centeredSlides: false,
              spaceBetween: 20,
            },
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = [
              prevRefDesktop.current,
              prevRefMobile.current,
            ];
            swiper.params.navigation.nextEl = [
              nextRefDesktop.current,
              nextRefMobile.current,
            ];
          }}
          onSlideChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onInit={(swiper) => {
            swiper.navigation.init();
            swiper.navigation.update();
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          navigation={{
            prevEl: [prevRefDesktop.current, prevRefMobile.current],
            nextEl: [nextRefDesktop.current, nextRefMobile.current],
          }}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active hero-bullet-active",
          }}
          className="hero-swiper category-swiper-mobile !pb-[25px]"
        >
          {products.map((product, index) => (
            <SwiperSlide
              key={index}
              className="p-2 pr-0"
              style={{ width: "min(400px, 90vw)" }}
            >
              {isDrive ? (
                <></>
              ) : (
                <StandardCard product={product} index={index} />
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

const StandardCard = ({ product, index }) => {
  const router = useRouter();

  return (
    <div className="bg-white dark:bg-[#3b3b3b] rounded-[6px] overflow-hidden shadow-global h-[500px] flex flex-col transition-colors mb-6">
      <div className="p-4 bg-[#EFEFEF] dark:bg-[#2a2a2a]">
        <div className="h-48 bg-white dark:bg-[#3b3b3b] flex items-center justify-center p-4 flex-shrink-0 rounded-[4px]">
          <div
            className={`relative w-full ${
              product.name === "bryck-ai-cube" ? "h-[60px]" : "h-full"
            }`}
          >
            <Image
              src={product.img}
              alt={product.displayName}
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col bg-[#EFEFEF] dark:bg-[#2a2a2a] justify-between transition-colors">
        <div className="mb-4 h-10 flex justify-center items-center flex-shrink-0">
          {product.logoImg ? (
            <div className="relative flex justify-center items-center h-full w-full">
              <Image
                src={product.logoImg}
                alt={product.displayName}
                fill
                className="object-contain"
              />
            </div>
          ) : (
            <span className="px-3 py-1 bg-blue-100 rounded text-sm font-semibold">
              {product.displayName}
            </span>
          )}
        </div>

        <p className="fl5 mb-6 3xl:mx-10 md:mx-6 mx-2 flex-1 line-clamp-4 text-center">
          {product.description}
        </p>

        <div className="flex justify-center">
          <button
            className="card-btn"
            onClick={() => router.push(product.link)}
          >
            Know more
          </button>
        </div>
      </div>
    </div>
  );
};

const DriveCard = ({ product }) => {
  const router = useRouter();

  return (
    <div className="bg-white dark:bg-[#1e1e1e] rounded-[6px] overflow-hidden shadow-global h-[600px] flex flex-col transition-colors mb-6">
      <div className="p-4 bg-[#EFEFEF] dark:bg-[#252525]">
        <div className="h-72 bg-white dark:bg-[#1e1e1e] flex items-center justify-center p-6 flex-shrink-0 rounded-[4px]">
          <div className="relative w-full h-full">
            <Image
              src={product.img}
              alt={product.displayName}
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col bg-[#EFEFEF] dark:bg-[#252525] justify-between transition-colors">
        <div className="mb-6 h-10 flex justify-center items-center flex-shrink-0">
          {product.logoImg ? (
            <div className="relative flex justify-center items-center h-full w-full">
              <Image
                src={product.logoImg}
                alt={product.displayName}
                fill
                className="object-contain"
              />
            </div>
          ) : (
            <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm font-semibold">
              {product.displayName}
            </span>
          )}
        </div>

        <p className="fl5 mb-6 flex-1 3xl:mx-10 md:mx-6 mx-2 line-clamp-3 text-center">
          {product.description}
        </p>

        <div className="flex justify-center">
          <button
            className="card-btn"
            onClick={() => router.push(product.link)}
          >
            Know more
          </button>
        </div>
      </div>
    </div>
  );
};

export default Products;
