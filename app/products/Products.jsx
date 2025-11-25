"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useRouter } from "next/navigation";
import Breadcrumb from "@components/global/Breadcrumb";

const allProducts = [
  // EDGE AI
  {
    name: "ai-drive",
    displayName: "AI Drive",
    title: "COMPACT. INTELLIGENT. FAST.",
    category: "Edge AI",
    description:
      "AI Drive's U.2 form factor brings AI and storage together for seamless edge operations",
    img: "https://tsecondtest.thedigitaldrift.in/ai-drive-front.png",
    logoImg: "/productsOPT/ai-drive-logo.webp",
    link: "/products/edge-ai?tab=ai-drive",
  },
  {
    name: "bryck-ai-cube",
    displayName: "BRYCK AI CUBE",
    title: "COMPACT. RUGGED. MISSION-READY.",
    category: "Edge AI",
    description:
      "Delivering unmatched AI compute and storage at the tactical edge",
    img: "https://tsecondtest.thedigitaldrift.in/productsOPT/Bryck Ai Cube.webp",
    logoImg: "/productsOPT/Bryck Ai Cube.webp",
    link: "/products/edge-ai?tab=bryck-ai-cube",
  },
  {
    name: "bryck-ai-mini",
    displayName: "BRYCK AI Mini",
    title: "RUGGED. PORTABLE. INTELLIGENT.",
    category: "Edge AI",
    description:
      "Real-time AI inferencing and massive local storage - engineered for edge environments",
    img: "https://tsecondtest.thedigitaldrift.in/BRYCK-Mini.png",
    logoImg: "/productsOPT/BRYCKAIMini_Logo.webp",
    link: "/products/edge-ai?tab=bryck-ai-mini",
  },
  {
    name: "bryck-ai-mini-gpu",
    displayName: "BRYCK AI Mini GPU",
    title: "BRING AI TO YOUR DATA",
    category: "Edge AI",
    description:
      "High-performance GPU server optimized for real-time AI inferencing at the tactical edge",
    img: "https://tsecondtest.thedigitaldrift.in/products/BRYCK-AI-Mini-GPU.png",
    logoImg: "/productsOPT/BRYCK-AI-Gpu-logo.webp",
    link: "/products/edge-ai?tab=bryck-ai-mini-gpu",
  },
  {
    name: "bryck-ai",
    displayName: "BRYCK AI",
    title: "AI. Storage. Anywhere.",
    category: "Edge AI",
    description:
      "High-speed, rugged storage solution built for AI pipelines and edge data capture",
    img: "https://tsecondtest.thedigitaldrift.in/BRYCK_isolated.png",
    logoImg: "/productsOPT/BRYCKAI_Logo.webp",
    link: "/products/edge-ai?tab=bryck-ai",
  },

  // EDGE STORAGE
  {
    name: "bryck-block",
    displayName: "BRYCK Block",
    title: "EDGE-READY 128TB NVMe SSD",
    category: "Edge Storage",
    description:
      "In the demanding world of mission-critical operations, where data integrity define success",
    img: "https://tsecondtest.thedigitaldrift.in/block-image.png",
    logoImg: "/productsOPT/BRYCKBlock_Logo.webp",
    link: "/products/edge-storage?tab=bryck-block",
  },
  {
    name: "bryck-cube",
    displayName: "BRYCK CUBE",
    title: "Rugged Edge Storage: 256 TB Unbreakable in the Heat of Battle",
    category: "Edge Storage",
    description:
      "High-density edge storage system engineered for secure, deployable data centers",
    img: "https://tsecondtest.thedigitaldrift.in/productsOPT/Bryck-Cubelogo.webp",
    logoImg: "/productsOPT/Bryck-Cubelogo.webp",
    link: "/products/edge-storage?tab=bryck-cube",
  },
  {
    name: "bryck-mini",
    displayName: "BRYCK Mini",
    title: "Capture and Transport Massive Data Securely at the Edge",
    category: "Edge Storage",
    description:
      "BRYCK Mini: rugged, portable storage up to 512TB with low power use and seamless data transfer",
    img: "https://tsecondtest.thedigitaldrift.in/BRYCK-Mini.png",
    logoImg: "/productsOPT/BRYCKMini_Logo.webp",
    link: "/products/edge-storage?tab=bryck-mini",
  },
  {
    name: "bryck",
    displayName: "BRYCK",
    title: "PETABYTE-CLASS STORAGE, EDGE-READY",
    category: "Edge Storage",
    description:
      "Scalable petabyte-class edge storage for air-gapped and DDIL environments",
    img: "https://tsecondtest.thedigitaldrift.in/BRYCK_isolated.png",
    logoImg: "/productsOPT/BRYCK-Logo.webp",
    link: "/products/edge-storage?tab=bryck",
  },

  // DATA CENTER
  {
    name: "ai-rack",
    displayName: "AI Rack",
    title: "Enterprise to Edge AI Powerhouse",
    category: "Data Center",
    description:
      "Enterprise-grade AI rack servers designed for scalable, high-performance inferencing and model training",
    img: "https://tsecondtest.thedigitaldrift.in/landing/ai-rack.png",
    logoImg: "/productsOPT/Ai-racklogo.webp",
    link: "/products/data-center?tab=ai-rack",
  },
  {
    name: "bronto-stor",
    displayName: "BRONTO STOR",
    title:
      "Scale Exabytes, Ignite AI: BRONTOSTOR – Unified Storage for the Edge Revolution",
    category: "Data Center",
    description:
      "Massive-capacity storage system engineered for enterprise data centers and petabyte-scale workloads",
    img: "https://tsecondtest.thedigitaldrift.in/dashboarddemo/bronto-stor (2)v2.jpg",
    logoImg: "/productsOPT/BRONTO_STORlogo.webp",
    link: "/products/data-center?tab=bronto-stor",
  },
  {
    name: "t2-fx",
    displayName: "T2-FX",
    title: "T2-FX: Unified NVMe Storage for Mission-Critical Environments",
    category: "Data Center",
    description:
      "High-density compute node optimized for performance, energy efficiency, and enterprise-grade reliability",
    img: "https://tsecondtest.thedigitaldrift.in/landing/bronto-stor11.png",
    logoImg: "/productsOPT/T2-FX.webp",
    link: "/products/data-center?tab=t2-fx",
  },
  {
    name: "t2-hx",
    displayName: "T2-HX",
    title: "Cost-Optimized, Universally Compatible File & Object Storage",
    category: "Data Center",
    description:
      "Powerful hybrid compute node for data center AI and HPC workloads, supporting GPU acceleration and scalability",
    img: "https://tsecondtest.thedigitaldrift.in/products/t2hx.png",
    logoImg: "/productsOPT/T2-HX.webp",
    link: "/products/data-center?tab=t2-hx",
  },

  // DRIVE
  {
    name: "drive-bryck-ai-block",
    displayName: "BRYCK AI Block",
    title: "COMPACT. INTELLIGENT. FAST.",
    category: "Drive",
    description:
      "AI-accelerated U.2 drive built for high-speed data movement and edge inferencing in rugged environments",
    img: "https://tsecondtest.thedigitaldrift.in/ai-drive-front.png",
    logoImg: "/productsOPT/ai-drive-logo.webp",
    link: "/products/drive?tab=drive-bryck-ai-block",
  },
  {
    name: "bryck-block-drive",
    displayName: "BRYCK Block",
    title: "EDGE-READY 128TB NVMe SSD",
    category: "Drive",
    description:
      "Rugged U.2 portable storage drive designed for secure data transport in mission-critical operations",
    img: "https://tsecondtest.thedigitaldrift.in/products/subpage/block-image.png",
    logoImg: "/productsOPT/BRYCKBlock_Logo.webp",
    link: "/products/drive?tab=bryck-block",
  },
];

const Products = () => {
  const router = useRouter();
  const breadObj = {
    home: "/",
    products: "/products",
  };

  // Group products by category
  const categories = ["Edge AI", "Edge Storage", "Data Center", "Drive"];
  const productsByCategory = categories.reduce((acc, category) => {
    acc[category] = allProducts.filter((p) => p.category === category);
    return acc;
  }, {});

  // Get first product from each category for hero
  const heroProducts = categories
    .map((cat) => productsByCategory[cat][0])
    .filter(Boolean);

  return (
    <div className="bg-[var(--background)] text-[var(--foreground)] min-h-screen transition-colors">
      <div className="pt-6 mb-12 container-padding">
        <Breadcrumb breadObj={breadObj} />
      </div>

      {/* Hero Section */}
      <HeroSection products={heroProducts} />

      {/* Category Sections */}
      <section className="py-4 bg-[#ffffff] dark:bg-[var(--background)]">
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

// Hero Section Component
const HeroSection = ({ products }) => {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  return (
    <div
      className="w-full relative mb-12 transition-colors"
      style={{
        backgroundColor: "#050816",
        backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div className="px-6 pt-2">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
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
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          className="hero-swiper"
        >
          {products.map((product, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 px-4 py-8 mb-6 rounded-[8px] border-[0.5px] border-white/60 bg-[#16183450] backdrop-blur-lg ">
                {/* Right - Image (First on mobile) */}
                <div className="flex-1 flex justify-end order-1 md:order-2 w-full ">
                  <div className="relative w-full max-w-md h-[280px] md:h-[300px] rounded-[8px] border-[0.5px] border-white/60 bg-[rgba(212,212,212,0.08)] backdrop-blur-[40px] shadow-[0_14px_35px_rgba(0,0,0,0.8)] p-2 flex items-center justify-center">
                    <div className="relative w-full h-full">
                      <Image
                        src={product.img}
                        alt={product.displayName}
                        fill
                        className="object-contain"
                        priority={index === 0}
                        sizes="(max-width: 768px) 90vw, 45vw"
                      />
                    </div>
                  </div>
                </div>

                {/* Left - Content (Second on mobile) */}
                <div className="flex-1 text-center md:text-left pl-2 order-2 md:order-1">
                  <div className="mb-4 flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-0">
                    <span className="text-2xl md:text-3xl font-poppins-semibold text-white">
                      {product.category}
                    </span>
                    <div className="hidden md:block w-[1px] h-12 bg-gray-500 dark:bg-gray-400 mx-4"></div>
                    <div className="mb-2 md:mb-4 h-10 flex items-center">
                      {product.logoImg ? (
                        <div className="relative h-full w-32">
                          <Image
                            src={product.logoImg}
                            alt={product.displayName}
                            fill
                            className="object-contain object-center md:object-left"
                          />
                        </div>
                      ) : (
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm font-semibold">
                          {product.displayName}
                        </span>
                      )}
                    </div>
                  </div>
                  <h2 className="text-2xl md:text-4xl font-bold mb-4 text-white">
                    {product.title}
                  </h2>
                  <p className="text-white mb-6 max-w-xl mx-auto md:mx-0">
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
      </div>
    </div>
  );
};

// Category Section Component
const CategorySection = ({ category, products }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isDrive = category === "Drive";
  const slidesPerView = isDrive ? 2 : 3.2;

  return (
    <div className="container-padding mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="sub-title !font-poppins-semibold text-[var(--foreground)]">
          {category}
        </h2>

        <div className="flex gap-2">
          <button
            ref={prevRef}
            className={`w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-primary-700 text-gray-800 dark:text-black shadow-md hover:shadow-lg transition-all hover:scale-[1.01] ${
              isBeginning ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={isBeginning}
          >
            <FiChevronLeft className="w-[20px] h-[20px]" />
          </button>
          <button
            ref={nextRef}
            className={`w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-primary-700 text-gray-800 dark:text-black shadow-md hover:shadow-lg transition-all hover:scale-[1.01] ${
              isEnd ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={isEnd}
          >
            <FiChevronRight className="w-[20px] h-[20px]" />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: {
            slidesPerView: isDrive ? 1 : 2,
          },
          1024: {
            slidesPerView: slidesPerView,
          },
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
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
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active hero-bullet-active",
          }}
        className="hero-swiper "
      >
        {products.map((product, index) => (
          <SwiperSlide key={index}>
            {isDrive ? (
              <DriveCard product={product} />
            ) : (
              <StandardCard product={product} index={index} />
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

// Standard Card (Edge AI, Edge Storage, Data Center)
const StandardCard = ({ product, index }) => {
  const router = useRouter();

  return (
    <div className="bg-white dark:bg-[#3b3b3b] rounded-[6px] overflow-hidden shadow-lg h-[500px] flex flex-col transition-colors mb-8">
      <div className="p-4 bg-[#f4f4f4] dark:bg-[#2a2a2a]">
        <div className="h-48 bg-white dark:bg-[#3b3b3b] flex items-center justify-center p-4 flex-shrink-0 rounded-[4px]">
          <div
            className={`relative w-full ${
              product.name === "bryck-ai-cube" || product.name === "bryck-cube"
                ? "h-[60px]"
                : "h-full"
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

      <div className="p-6 flex-1 flex flex-col bg-[#f4f4f4] dark:bg-[#2a2a2a] justify-between transition-colors">
        <div className="mb-4 h-10 flex items-center flex-shrink-0">
          {product.logoImg ? (
            <div
              className={`relative ${
                product.name === "bryck-ai-mini"
                  ? "h-[50px] w-42 "
                  : "h-full w-42 "
              }`}
            >
              <Image
                src={product.logoImg}
                alt={product.displayName}
                fill
                className="object-contain object-left -ml-1"
              />
            </div>
          ) : (
            <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm font-semibold">
              {product.displayName}
            </span>
          )}
        </div>

        <p className="text-[var(--muted)] text-sm mb-6 flex-1 line-clamp-4">
          {product.description}
        </p>

        <div className="flex justify-center">
          <button
            className="px-8 py-2 border-1 border-[#232223] dark:border-white text-[#232223] dark:text-white rounded-[6px] hover:bg-[#232223] hover:text-white dark:hover:bg-white dark:hover:text-[#232223] transition min-w-[200px]"
            onClick={() => router.push(product.link)}
          >
            Know more
          </button>
        </div>
      </div>
    </div>
  );
};

// Drive Card (Larger format)
const DriveCard = ({ product }) => {
  const router = useRouter();

  return (
    <div className="bg-white dark:bg-[#1e1e1e] rounded-lg overflow-hidden shadow-lg h-[600px] flex flex-col transition-colors">
      <div className="p-4 bg-[#f4f4f4] dark:bg-[#252525]">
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

      <div className="p-6 flex-1 flex flex-col bg-[#f4f4f4] dark:bg-[#252525] justify-between transition-colors">
        <div className="mb-6 h-10 flex items-center flex-shrink-0">
          {product.logoImg ? (
            <div className="relative h-full w-32">
              <Image
                src={product.logoImg}
                alt={product.displayName}
                fill
                className="object-contain object-left"
              />
            </div>
          ) : (
            <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm font-semibold">
              {product.displayName}
            </span>
          )}
        </div>

        <p className="text-[var(--muted)] mb-6 flex-1 line-clamp-3">
          {product.description}
        </p>

        <div className="flex justify-center">
          <button
            className="px-8 py-2 border-1 border-[#232223] dark:border-white text-[#232223] dark:text-white rounded-[6px] hover:bg-[#232223] hover:text-white dark:hover:bg-white dark:hover:text-[#232223] transition min-w-[200px]"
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
