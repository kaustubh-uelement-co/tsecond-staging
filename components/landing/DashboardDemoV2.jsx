"use client";
import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import { useRouter } from "next/navigation";

const DashboardDemoV2 = () => {
  const [expandedCard, setExpandedCard] = useState(1); // First card expanded by default
  const [isMobile, setIsMobile] = useState(false);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (swiperRef.current && prevRef.current && nextRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  const handleCardHover = (id) => {
    setExpandedCard(id);
  };

  const slides = [
    {
      id: 1,
      title: "/productsOPT/bryck-oslogo3.webp",
      subtitle: "Data Migration Made Effortless",
      description:
        "Data Dart delivers the flexibility to transport any capacity between edges, clouds and data centers.",
      image: "/dashboarddemoOPT/bryck-os.webp",
      primaryBtn: "Know More",
      redirectlink: "/products/data-center?tab=bronto-stor",
      secondaryBtn: "Schedule a Demo",
      highlights: [
        "Cloud Agnostic",
        "Migrate Multiple PB's of Data Simultaneously",
        "Move 1PB daily",
      ],
    },
    {
      id: 2,
      title: "/productsOPT/DataDart.webp",
      subtitle: "Data Migration Made Effortless",
      description:
        "Data Dart delivers the flexibility to transport any capacity between edges, clouds and data centers.",
      image: "/dashboarddemoOPT/datadart.webp",
      primaryBtn: "Know More",
      redirectlink: "https://datadart.services/",
      secondaryBtn: "Schedule a Demo",
      highlights: [
        "Cloud Agnostic",
        "Migrate Multiple PB's of Data Simultaneously",
        "Move 1PB daily",
      ],
    },
    {
      id: 3,
      title: "/productsOPT/DataDart.webp",
      subtitle: "Data Migration Made Effortless",
      description:
        "Data Dart delivers the flexibility to transport any capacity between edges, clouds and data centers.",
      image: "/dashboarddemoOPT/datadart.webp",
      primaryBtn: "Know More",
      redirectlink: "https://datadart.services/",
      secondaryBtn: "Schedule a Demo",
      highlights: [
        "Cloud Agnostic",
        "Migrate Multiple PB's of Data Simultaneously",
        "Move 1PB daily",
      ],
    },
    {
      id: 4,
      title: "/productsOPT/DataDart.webp",
      subtitle: "Data Migration Made Effortless",
      description:
        "Data Dart delivers the flexibility to transport any capacity between edges, clouds and data centers.",
      image: "/dashboarddemoOPT/datadart.webp",
      primaryBtn: "Know More",
      redirectlink: "https://datadart.services/",
      secondaryBtn: "Schedule a Demo",
      highlights: [
        "Cloud Agnostic",
        "Migrate Multiple PB's of Data Simultaneously",
        "Move 1PB daily",
      ],
    },
  ];

  return (
    <section
      className="w-full relative pt-10 md:pt-16 3xl:pt-20 pb-10 md:pb-16"
      style={{
        backgroundColor: "#171717",
        backgroundImage: "url('/landingOPT/dashboardDemobg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute bg-black/50 inset-0"></div>

      <div className="w-full relative container-padding">
        {isMobile ? (
          // Mobile View - Keep click behavior
          <div className="flex flex-col gap-6">
            {slides.map((slide) => (
              <ProductCard
                key={slide.id}
                slide={slide}
                isExpanded={expandedCard === slide.id}
                onHover={() => handleCardHover(slide.id)}
                onClick={() =>
                  setExpandedCard(expandedCard === slide.id ? null : slide.id)
                }
                isMobile={isMobile}
                router={router}
              />
            ))}
          </div>
        ) : (
          // Desktop View - Hover behavior
          <div className="relative">
            <Swiper
              modules={[Navigation, FreeMode]}
              spaceBetween={20}
              slidesPerView="auto"
              freeMode={true}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
                swiperRef.current = swiper;
              }}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
                disabledClass: "opacity-30 pointer-events-none",
              }}
              className="!pb-4"
            >
              {slides.map((slide) => (
                <SwiperSlide
                  key={slide.id}
                  style={{
                    width: expandedCard === slide.id ? "650px" : "300px",
                    transition: "width 0.5s ease-in-out",
                  }}
                >
                  <ProductCard
                    slide={slide}
                    isExpanded={expandedCard === slide.id}
                    onHover={() => handleCardHover(slide.id)}
                    isMobile={isMobile}
                    router={router}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Navigation Buttons */}
            <div
              ref={prevRef}
              className="absolute top-1/2 -translate-y-1/2 -left-4 z-20 
                size-12 flex items-center justify-center 
                rounded-full bg-black/60 text-white text-2xl 
                cursor-pointer hover:scale-110 transition"
            >
              <FiChevronLeft />
            </div>

            <div
              ref={nextRef}
              className="absolute top-1/2 -translate-y-1/2 -right-4 z-20 
                size-12 flex items-center justify-center 
                rounded-full bg-black/60 text-white text-2xl 
                cursor-pointer hover:scale-110 transition"
            >
              <FiChevronRight />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// Product Card Component - Hover to Expand
const ProductCard = ({
  slide,
  isExpanded,
  onHover,
  onClick,
  isMobile,
  router,
}) => {
  return (
    <div
      onMouseEnter={!isMobile ? onHover : undefined} // Hover on desktop
      onClick={isMobile ? onClick : undefined} // Click on mobile
      className={`
        bg-white rounded-[20px] cursor-pointer
        transition-all duration-500 ease-in-out
        ${isExpanded ? "shadow-2xl" : "shadow-lg hover:shadow-xl"}
      `}
      style={{
        height: isMobile ? (isExpanded ? "auto" : "280px") : "720px",
        minHeight: isMobile ? "280px" : "720px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className={`${isMobile ? "p-6" : "p-6"} flex flex-col h-full`}>
        {/* Logo/Title Badge */}
        <div className="flex justify-center mb-4 flex-shrink-0">
          <div className="relative w-36 h-auto">
            <Image
              src={slide.title}
              alt={slide.subtitle}
              width={144}
              height={45}
              className="w-full h-auto"
              loading="lazy"
              quality={75}
            />
          </div>
        </div>

        {/* Expanded Content - Dashboard Image */}
        <div
          className={`
            transition-all duration-500 ease-in-out flex-shrink-0
            ${
              isExpanded
                ? "opacity-100 max-h-[2000px] mb-4"
                : "opacity-0 max-h-0 overflow-hidden mb-0"
            }
          `}
        >
          {/* Dashboard Image with Gradient Shadow */}
          <div className="relative mb-4">
            <div className="gradient-shadow-wrapper">
              <div className="rounded-lg overflow-hidden relative z-10 bg-white">
                <Image
                  src={slide.image}
                  alt={slide.subtitle}
                  width={600}
                  height={300}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  quality={75}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Title */}
        <h3
          className={`text-black font-bold text-center flex-shrink-0 ${
            isMobile ? "text-[20px] mb-3" : "text-[22px] "
          } ${isExpanded ? "my-3" : "my-8"}`}
        >
          {slide.subtitle}
        </h3>

        {/* Description - Always visible */}
        <p
          className={`text-gray-600 text-center leading-relaxed flex-shrink-0 ${
            isMobile ? "text-[14px] mb-4" : "text-[14px] mb-3"
          }`}
        >
          {slide.description}
        </p>

        {/* Expanded State - Highlights */}
        {isExpanded && (
          <div className="space-y-4 animate-fade-in flex-shrink-0">
            {/* Highlights - Side by side with dividers */}
            <div className="flex items-center justify-center gap-0 py-3">
              {slide.highlights?.map((highlight, idx) => (
                <React.Fragment key={idx}>
                  <div className="flex-1 text-center px-3">
                    <span className="text-gray-700 font-normal text-[13px] leading-tight">
                      {highlight}
                    </span>
                  </div>
                  {idx < slide.highlights.length - 1 && (
                    <div className="w-[1px] h-12 bg-gray-300"></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Spacer to push buttons to bottom */}
        <div className="flex-grow"></div>

        {/* Buttons Section */}
        <div
          className={`flex flex-row gap-3 pt-4 flex-shrink-0 ${
            isExpanded ? "" : "mt-auto"
          }`}
        >
          {isExpanded ? (
            <>
              <button
                className="w-full py-3 rounded-full font-semibold text-white text-[15px]"
                style={{
                  background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (slide.id !== 3) {
                    window.open(slide.redirectlink, "_blank");
                  }
                }}
              >
                {slide.primaryBtn}
              </button>

              <button
                className="w-full py-3 rounded-full font-semibold text-[15px]
                  bg-white border-2 border-purple-600 text-purple-600
                  hover:bg-purple-50 transition-colors flex items-center justify-center gap-2"
                onClick={(e) => {
                  e.stopPropagation();
                  router.push("/contact");
                }}
              >
                <span className="text-purple-600">▶</span>
                {slide.secondaryBtn}
              </button>
            </>
          ) : (
            <button
              className="w-full py-3 rounded-full font-semibold text-white text-[15px]"
              style={{
                background: "linear-gradient(90deg, #7214FF, #14B7FF)",
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (!isMobile) onHover();
              }}
            >
              Know More
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardDemoV2;
