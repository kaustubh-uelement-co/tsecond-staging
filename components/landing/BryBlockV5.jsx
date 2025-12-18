"use client";

import React, { useEffect, useRef, useState, Suspense } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FiChevronLeft, FiChevronRight, FiDownloadCloud } from "react-icons/fi";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls, useGLTF } from "@react-three/drei";
import Loading from "@components/global/Loading";
import { IoPause, IoPlay } from "react-icons/io5";

const BryBlockV5 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [popupModelUrl, setPopupModelUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);
  const router = useRouter();
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [loadedImages, setLoadedImages] = useState({});

  const tabs = [
    {
      src: "/publicOPT/BRYCK1.webp",
      modelSrc: "/BRYCK_Model-1.glb",
      datasheet: "/Tsecond_BRYCK_datasheet.pdf",
      img: "/productsNewOPT/BRYCK-Logo.webp",
      name: "BRYCK",
      activelink: "/products/edge-storage?tab=bryck",
      content:
        "Revolutionary AI and Storage Performance, Scalability, Efficiency & Security for Every Edge",
      highlights: ["Up to 1664 TOPS", "Up to 512TB Storage", "Up to 20 GB/s"],
    },
    {
      src: "/publicOPT/BRYCK1.webp",
      modelSrc: "/BRYCK_Model-1.glb",
      datasheet: "/Tsecond_BRYCK-AI_datasheet.pdf",
      img: "/productsNewOPT/BRYCKAI_Logo.webp",
      name: "BRYCK AI",
      activelink: "/products/edge-ai?tab=bryck-ai",
      AI: true,
      content:
        "Revolutionary AI and Storage Performance, Scalability, Efficiency & Security for Every Edge",
      highlights: ["Up to 1664 TOPS", "Up to 512TB Storage", "Up to 20 GB/s"],
    },
    {
      src: "/publicOPT/block-image.webp",
      modelSrc: "/bryck_block-v1.0.glb",
      datasheet: "/Tsecond_BRYCK-block2_datasheet.pdf",
      img: "/productsNewOPT/BRYCKBlock_Logo.webp",
      activelink: "/products/edge-storage?tab=bryck-block",
      name: "BRYCK Block (U.2)",
      content: "World's First 128 TB Fault Tolerance U.2 SSD",
      highlights: ["Up to 128TB", "3.5GB/s", "3PB in 2U"],
    },
    {
      src: "/publicOPT/ai-drive-front.webp",
      modelSrc: "/Block-AI-Drive.glb",
      datasheet: "/Tsecond_AI_Drive_datasheet.pdf",
      img: "/productsNewOPT/ai-drive-logo.webp",
      name: "AI Drive (U.2)",
      activelink: "/products/edge-ai?tab=ai-drive",
      AI: true,
      content: "World's First AI + Storage U.2 SSD",
      highlights: ["Up to 64TB", "Up to 160 TOPS", "Operates at just 25W"],
    },
    {
      src: "/publicOPT/BRYCK-Mini1.webp",
      modelSrc: "/Bryck-Block.glb",
      datasheet: "/Tsecond_BRYCK-Mini2_datasheet.pdf",
      img: "/productsNewOPT/BRYCKMini_Logo.webp",
      name: "BRYCK Mini",
      activelink: "/products/edge-storage?tab=bryck-mini",
      content:
        "Hyperconverged Compute, Storage performance, Scalability, Efficiency & Security for Every Edge",
      highlights: ["Up to 512TB", "5GB/s", "AES 256-bit data encryption"],
    },
    {
      src: "/publicOPT/BRYCK-Mini1.webp",
      modelSrc: "/Bryck-Block.glb",
      datasheet: "/Tsecond_BRYCK-AI-Mini_datasheet.pdf",
      img: "/productsNewOPT/BRYCKAIMini_Logo.webp",
      name: "BRYCK AI Mini",
      activelink: "/products/edge-ai?tab=bryck-ai-mini",
      AI: true,
      content:
        "High-performance AI inferencing and high-speed data storage in one unit for disadvantage edge, mobile, field deployments",
      highlights: ["Up to 256TB", "Up to 832 TOPS", "260W"],
    },
    {
      src: "/productsNewOPT/Bryck-Ai-Cube.webp",
      modelSrc: "/Block-APU.glb",
      datasheet: "/Tsecond_BRYCK-AI-CUBE_datasheet.pdf",
      img: "/productsNewOPT/Bryck-Ai-Cube.webp",
      name: "BRYCK AI Cube",
      activelink: "/products/edge-storage?tab=bryck-cube",
      AI: true,
      content:
        "SOSA-aligned, CMOSS-compliant Edge Al platform delivering scalable, secure compute and storage for rugged airborne and ground mobile inferencing ",
      highlights: ["Up to 256TB", "Up to 416 TOPS", "15 lbs"],
    },
  ];

  // 3D Model Component
  function Model({ url }) {
    const gltf = useGLTF(url);
    return <primitive object={gltf.scene} scale={2.5} />;
  }

  // Preload all images
  useEffect(() => {
    tabs.forEach((tab, index) => {
      const img = new window.Image();
      img.onload = () => {
        setLoadedImages((prev) => ({ ...prev, [index]: true }));
      };
      img.src = tab.src;
    });
  }, []);

  // Toggle autoplay - exact same pattern as your working testimonials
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

  const handleViewIn360 = (modelUrl) => {
    setPopupModelUrl(modelUrl);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setPopupModelUrl("");
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div
      className="bg-[#ffffff] dark:bg-[#323232] text-[var(--foreground)] section-block-padding container-padding overflow-hidden"
      id="product"
    >
      <div className="">
        <div className="relative ">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            speed={1400}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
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
            navigation={false}
            pagination={{
              el: paginationRef.current,
              clickable: true,
              bulletClass: "swiper-pagination-bullet hero-bullet",
              bulletActiveClass:
                "swiper-pagination-bullet-active hero-bullet-active",
            }}
            className="hero-swiper has-custom-pagination"
          >
            {tabs.map((tab, index) => (
              <SwiperSlide key={index}>
                {/* Mobile layout */}
                <div className="flex md:hidden flex-col gap-6">
                  <div className="rounded-[8px] pb-4 pt-4 px-6 flex flex-col gap-5">
                    {/* Logo */}
                    <div className="flex justify-center">
                      {tab.img ? (
                        <Image
                          src={tab.img}
                          alt={tab.name}
                          width={180}
                          height={50}
                          className="h-12 w-auto object-contain"
                          priority={index === 0}
                        />
                      ) : (
                        <h2 className="text-2xl font-bold font-mont-bold text-[var(--black-white)]">
                          {tab.name}
                        </h2>
                      )}
                    </div>

                    {/* Image box (grey) */}
                    <div className="relative w-full h-[260px] bg-[#e9e9e9] dark:bg-[#252525] rounded-[8px] flex items-center justify-center">
                      {!loadedImages[index] && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10 rounded-[8px]">
                          <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                        </div>
                      )}

                      {/* inner wrapper to make actual image smaller */}
                      <div className="relative w-[75%] h-[75%]">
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
                        {tab.AI && (
                          <div className="absolute -top-2 right-2 -translate-x-1/2">
                            <Image
                              loading="lazy"
                              src="/landingOPT/Ailogo.webp"
                              alt="AI Logo"
                              width={40}
                              height={40}
                              className="w-6 z-10"
                            />
                          </div>
                        )}
                      </div>

                      {/* 360 icon - now clickable */}
                      {/* <button
                        onClick={() => handleViewIn360(tab.modelSrc)}
                        className="absolute left-3 bottom-3 w-[40px] h-[40px] flex items-center justify-center hover:scale-110 transition-transform duration-200 cursor-pointer"
                      >
                        <div className="relative w-[40px] h-[40px]">
                          <Image
                            src="/publicOPT/360Bryckbutton.svg"
                            alt="360 view"
                            fill
                            className="w-full h-full"
                            style={{ objectFit: "contain" }}
                            sizes="40px"
                            loading="lazy"
                            quality={75}
                          />
                        </div>
                      </button> */}

                      {/* nav arrows - mobile */}
                      {/* <button
                        ref={prevRef}
                        className="absolute left-2 top-1/2 -translate-y-1/2 flex md:hidden w-7 h-7 rounded-full bg-white dark:bg-[#ACACAC] dark:text-white text-gray-800 text-lg shadow-md items-center justify-center transition z-10"
                        onClick={() => swiperRef.current?.slidePrev()}
                      >
                        <FiChevronLeft />
                      </button>
                      <button
                        ref={nextRef}
                        className="absolute right-2 top-1/2 -translate-y-1/2 flex md:hidden w-7 h-7 rounded-full bg-white dark:bg-[#ACACAC] dark:text-white text-gray-800 text-lg shadow-md items-center justify-center transition z-10"
                        onClick={() => swiperRef.current?.slideNext()}
                      >
                        <FiChevronRight />
                      </button> */}
                    </div>

                    <h1 className="fl1 text-center md:text-left mb-0">
                      Pioneering Edge AI + Storage
                    </h1>

                    {/* Content */}
                    <p className="text-center text-sm text-[var(--black-white)] dark:text-white leading-relaxed mb-4">
                      {tab.content}
                    </p>

                    {/* Highlights */}
                    <ul className="flex flex-col justify-center items-center space-y-3">
                      {tab.highlights?.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="pb-3 border-b-[3px] border-dotted border-[#808080]/20 text-center text-sm text-gray-800 dark:text-white w-8/12"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    {/* Buttons */}
                    <div className="flex flex-row sm:flex-row gap-4 pt-6">
                      <button
                        className="flex-1 py-2 rounded-[6px] bg-gradient-to-r from-[#aa00f8] to-[#2080f9] text-white text-sm font-semibold"
                        onClick={() => router.push(tab.activelink)}
                      >
                        Know More
                      </button>
                      <a
                        className="flex-1 py-2 rounded-[6px]  text-white text-sm font-medium flex items-center justify-center gap-2 bg-[#323232] hover:bg-[#323232]/90 transition"
                        href={tab.datasheet}
                        download
                      >
                        <FiDownloadCloud className="text-white" />
                        Datasheet
                      </a>
                    </div>
                  </div>
                </div>

                {/* Desktop layout */}
                <div className="hidden md:flex pt-6 2xl:pb-6">
                  <div className="p-8 flex items-center gap-10 w-full min-h-[50vh]">
                    {/* Left: image box */}
                    <div className="w-[55%] h-full ">
                      <div className="relative w-full h-full bg-[#e9e9e9] dark:bg-[#252525] rounded-[8px] flex items-center justify-center">
                        {!loadedImages[index] && (
                          <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10 rounded-[8px]">
                            <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                          </div>
                        )}

                        {/* inner wrapper to make image smaller */}
                        <div className="relative w-[70%] h-[70%]">
                          <Image
                            src={tab.src}
                            alt={tab.name}
                            fill
                            className={`object-contain transition-opacity duration-300 ${
                              loadedImages[index] ? "opacity-100" : "opacity-0"
                            }`}
                            sizes="(max-width: 1200px) 50vw, 600px"
                            priority={index === 0}
                          />
                          {tab.AI && (
                            <div className="absolute -top-2 right-10 -translate-x-1/2">
                              <Image
                                loading="lazy"
                                src="/landingOPT/Ailogo.webp"
                                alt="AI Logo"
                                width={40}
                                height={40}
                                className="w-10 z-10"
                              />
                            </div>
                          )}
                        </div>

                        {/* 360 icon - now clickable */}
                        {/* <button
                          onClick={() => handleViewIn360(tab.modelSrc)}
                          className="absolute left-5 bottom-5 w-[44px] h-[44px] flex items-center justify-center hover:scale-110 transition-transform duration-200 cursor-pointer"
                        >
                          <div className="relative w-[40px] h-[40px]">
                            <Image
                              src="/publicOPT/360Bryckbutton.svg"
                              alt="360 view"
                              fill
                              className="block dark:hidden w-full h-full"
                              style={{ objectFit: "contain" }}
                              sizes="40px"
                              loading="lazy"
                              quality={75}
                            />
                             <Image
                              src="/publicOPT/360Bryckbutton-white.webp"
                              alt="360 view"
                              fill
                              className="dark:block hidden w-full h-full"
                              style={{ objectFit: "contain" }}
                              sizes="40px"
                              loading="lazy"
                              quality={75}
                            />
                          </div>
                        </button> */}
                      </div>
                    </div>

                    {/* Right: text + highlights */}
                    <div className="w-[45%] h-full flex flex-col ">
                      <div className="mb-4">
                        {tab.img ? (
                          <Image
                            src={tab.img}
                            alt={tab.name}
                            width={220}
                            height={40}
                            className="h-12 w-auto object-contain"
                            priority={index === 0}
                          />
                        ) : (
                          <h2 className="text-3xl font-bold text-[var(--black-white)]">
                            {tab.name}
                          </h2>
                        )}
                      </div>

                      <h1 className="fl1 text-left mb-4">
                        Pioneering Edge AI + Storage
                      </h1>

                      <p className="fl3 text-[#232323] dark:text-white mb-6">
                        {tab.content}
                      </p>

                      <ul className="space-y-4 mb-12">
                        {tab.highlights?.map((highlight, idx) => (
                          <li
                            key={idx}
                            className="pb-3 border-b-[3px] border-dotted border-[#808080]/20 fl4 text-gray-800 dark:text-white flex items-center justify-between"
                          >
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex gap-4">
                        <button
                          className="gradient-bg-btn min-w-[190px]"
                          onClick={() => router.push(tab.activelink)}
                        >
                          Know More
                        </button>
                        <div className="gradient-btn-wrapper min-w-[190px]">
                          <a
                            className="gradient-btn min-w-[190px] flex gap-2 items-center justify-center"
                            href={tab.datasheet}
                            download
                          >
                            <FiDownloadCloud className="text-white" />
                            Datasheet
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Play/Pause + Pagination Controls - exact same structure as testimonials */}
          <div className="w-full flex justify-center items-center">
            <div className="flex justify-center items-center gap-0">
              <button
                onClick={toggleAutoplay}
                className="play-pause-btn"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <IoPause className="md:w-4 w-3 h-3 md:h-4 text-[#c0c0c0] dark:text-[#555]" />
                ) : (
                  <IoPlay className="md:w-4 w-3 h-3 md:h-4 text-[#c0c0c0] dark:text-[#555]" />
                )}
              </button>
              <div className="h-6 items-center flex justify-center">
                <div ref={paginationRef} className="custom-pagination"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 360 View Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          {/* Outer container */}
          <div className="bg-[#EEE]/50 backdrop-blur-md md:mt-10 w-full max-w-4xl h-full max-h-[75vh] p-4 rounded-[8px]">
            {/* Inner gray box */}
            <div className="relative bg-[#EEE] flex flex-col w-full h-full overflow-hidden rounded-[8px]">
              {/* Close Button */}
              <button
                onClick={closePopup}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
              >
                <X size={20} className="text-gray-600 sm:w-6 sm:h-6" />
              </button>

              {/* 3D Model Canvas */}
              <div className="flex-1">
                <Canvas
                  key={popupModelUrl}
                  className="w-full h-full"
                  camera={{
                    position: [3, 3, 3],
                    fov: window.innerWidth <= 768 ? 12 : 7,
                  }}
                >
                  <ambientLight intensity={1.5} />
                  <directionalLight position={[5, 5, 5]} intensity={2} />
                  <directionalLight position={[-5, -5, -5]} intensity={1.2} />
                  <directionalLight position={[0, 5, -5]} intensity={1.5} />

                  <Suspense
                    fallback={
                      <Html center>
                        <div className="!w-[100vw] !h-[100vh]">
                          <Loading />
                        </div>
                      </Html>
                    }
                  >
                    {popupModelUrl && <Model url={popupModelUrl} />}
                  </Suspense>

                  <OrbitControls
                    enablePan={true}
                    enableRotate={true}
                    autoRotate={false}
                    maxDistance={10}
                    minDistance={1}
                  />
                </Canvas>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BryBlockV5;
