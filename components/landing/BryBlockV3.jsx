import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Select, { components } from "react-select";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import { FaDownload } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const MenuList = (props) => {
  return (
    <components.MenuList {...props}>
      <div className="max-h-64 overflow-y-auto">{props.children}</div>
    </components.MenuList>
  );
};

const tabs = [
  {
    id: 1,
    src: "/publicOPT/BRYCK1.webp",
    datasheet: "/Tsecond_BRYCK_datasheet.pdf",
    modelSrc: "/BRYCK_Model-1.glb",
    img: "/productsNewOPT/BRYCK-Logo.webp",
    name: "BRYCK",
    activelink: "/products/edge-storage?tab=bryck",
    content: "Activating the Data that runs the world",
    highlights: ["Up to 1PB Storage", "14 lbs", "Up to 40GB/s"],
    isAi: false,
  },
  {
    id: 2,
    src: "/publicOPT/BRYCK1.webp",
    datasheet: "/Tsecond_BRYCK-AI_datasheet.pdf",
    modelSrc: "/BRYCK_Model-1.glb",
    img: "/productsNewOPT/BRYCKAI_Logo.webp",
    name: "BRYCK AI",
    activelink: "/products/edge-ai?tab=bryck-ai",
    AI: true,
    content:
      "Revolutionary AI and Storage Performance, Scalability, Efficiency & Security for Every Edge",
    highlights: ["Up to 1664 TOPS", "Up to 512TB Storage", "Up to 20 GB/s"],
    isAi: true,
  },
  {
    id: 3,
    src: "/publicOPT/block-image.webp",
    datasheet: "/Tsecond_BRYCK-block2_datasheet.pdf",
    modelSrc: "/bryck_block-v1.0.glb",
    img: "/productsNewOPT/BRYCKBlock_Logo.webp",
    name: "BRYCK Block (U.2)",
    content: "World's First 128 TB Fault Tolerance U.2 SSD",
    highlights: ["Up to 128TB", "3.5GB/s", "3PB in 2U"],
    isAi: false,
  },
  {
    id: 4,
    src: "/publicOPT/ai-drive-front.webp",
   datasheet: "/Tsecond_AI_Drive_datasheet.pdf",
    modelSrc: "/Block-AI-Drive.glb",
    img: "/productsNewOPT/ai-drive-logo.webp",
    name: "AI Drive (U.2)",
    content: "World's First AI + Storage U.2 SSD",
    highlights: ["Up to 64TB", "Up to 160 TOPS", "Operates at just 25W"],
    isAi: true,
  },
  {
    id: 5,
    src: "/publicOPT/BRYCK-Mini1.webp",
    datasheet: "/Tsecond_BRYCK-Mini2_datasheet.pdf",
    modelSrc: "/Bryck-Block.glb",
    img: "/productsNewOPT/BRYCKMini_Logo.webp",
    name: "BRYCK Mini",
    content:
      "Hyperconverged Compute, Storage performance, Scalability, Efficiency & Security for Every Edge",
    highlights: ["Up to 512TB", "5GB/s", "AES 256-bit data encryption"],
    isAi: false,
  },
  {
    id: 6,
    src: "/publicOPT/BRYCK-Mini1.webp",
    datasheet: "/Tsecond_BRYCK-AI-Mini_datasheet.pdf",
    modelSrc: "/Bryck-Block.glb",
    img: "/productsNewOPT/BRYCKAIMini_Logo.webp",
    name: "BRYCK AI Mini",
    content:
      "High-performance AI inferencing and high-speed data storage in one unit for disadvantage edge, mobile, field deployments",
    highlights: ["Up to 256TB", "Up to 832 TOPS", "260W"],
    isAi: true,
  },
  {
    id: 7,
    src: "/productsNewOPT/Bryck-Ai-Cube.webp",
    datasheet: "/Tsecond_BRYCK-AI-CUBE_datasheet.pdf",
    modelSrc: "/Bryck-Block.glb",
    img: "",
    name: "BRYCK AI Cube",
    content:
      "SOSA-aligned, CMOSS-compliant Edge Al platform delivering scalable, secure compute and storage for rugged airborne and ground mobile inferencing",
    highlights: ["Up to 256TB", "Up to 416 TOPS", "15 lbs"],
    isAi: true,
  },
];

export default function BryBlockV3() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const activeTab = tabs[activeIndex];

  // Create options for react-select
  const options = tabs.map((tab, index) => ({
    value: index,
    label: tab.name,
  }));

  return (
    <div className="bg-[#f5f5f5] container-padding section-block-padding">
      <h2 className="title title-content-gap">Pioneering Edge AI + Storage</h2>

      {/* Mobile Dropdown Selector */}
      <div className="md:hidden mb-6">
        <Select
          value={options[activeIndex]}
          onChange={(selected) => setActiveIndex(selected.value)}
          options={options}
          className="w-full"
          isSearchable={false}
          classNamePrefix="custom-select"
          menuPortalTarget={
            typeof document !== "undefined" ? document.body : null
          }
          components={{ MenuList }}
          styles={{
            control: (base, state) => ({
              ...base,
              borderRadius: "10px",
              borderColor: state.isFocused ? "#667eea" : "#D1D5DB",
              padding: "2px 4px",
              fontSize: "1rem",
              backgroundColor: "white",
              boxShadow: state.isFocused ? "0 0 0 1px #667eea" : "none",
              minHeight: "46px",
              zIndex: 20,
              border: "2px solid #D1D5DB",
              "&:hover": {
                borderColor: "#667eea",
              },
            }),
            menuPortal: (base) => ({
              ...base,
              zIndex: 9999,
            }),
            menu: (base) => ({
              ...base,
              borderRadius: "0.5rem",
              marginTop: "4px",
              backgroundColor: "white",
              border: "1px solid #D1D5DB",
            }),
            option: (base, state) => ({
              ...base,
              fontSize: "0.875rem",
              backgroundColor: state.isSelected
                ? "#667eea"
                : state.isFocused
                  ? "#E0E7FF"
                  : "white",
              color: state.isSelected ? "white" : "#111827",
              cursor: "pointer",
              padding: "10px 12px",
            }),
            singleValue: (base) => ({
              ...base,
              fontSize: "1rem",
              fontWeight: "500",
              color: "#111827",
            }),
          }}
        />
      </div>

      {/* Main Section */}
      <div className="relative flex md:flex-row flex-col bg-white shadow-md overflow-hidden md:min-h-[450px]">
        {/* Mobile Product Image - Shown on top for mobile */}
        <div className="md:hidden w-full bg-gradient-to-b from-[#Af2EF1] to-[#0db6ff] py-8 flex justify-center items-center relative min-h-[200px]">
          <div
            className={`absolute -bottom-10 -translate-x-1/2 left-1/3 ${activeTab?.id === 5 || activeTab?.id === 6 || activeTab?.id === 7 ? "w-[45%]" : "w-[65%]"
              } max-w-[200px]`}
          >
            <img
              loading="lazy"
              src={activeTab?.src}
              alt={activeTab.name}
              className="object-contain drop-shadow-xl w-full h-auto"
            />
            {activeTab?.isAi && (
              <img
                loading="lazy"
                fill={true}
                sizes="(min-width: 768px) 384px, 100vw"
                style={{ objectFit: 'contain' }}
                src="/landingOPT/Ailogo.webp"
                className="absolute -left-3 top-0 w-6 md:w-10"
                alt="AI Badge"
              />
            )}
          </div>
          {/* Highlights on mobile - overlay on image */}
          <div className="absolute top-4 right-4 flex flex-col items-start space-y-2">
            {activeTab.highlights.map((item, i) => (
              <p
                key={i}
                className="text-white text-sm font-medium leading-tight text-left"
              >
                • {item}
              </p>
            ))}
          </div>
        </div>

        {/* Left Section */}
        <div className="w-full md:w-3/4 p-6 md:p-10 flex flex-col justify-between space-y-6">
          <div>
            {activeTab.img && (
              <img
                loading="lazy"
                src={activeTab?.img}
                alt={activeTab?.name}
                className="w-28 md:w-32 md:-ml-2 mb-3 object-contain ml-auto"
              />
            )}
            <p className="text-[20px] md:text-[30px] font-bold font-poppins md:w-[60%] text-center md:text-left">{activeTab.content}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:space-x-4 mx-auto md:mx-0">
            <a
              href={activeTab.activelink}
              className="bg-gradient-to-r from-purple-500 max-w-[200px] md:w-auto to-blue-500 text-white px-5 py-2 font-poppins text-[15px] md:text-[17px] rounded-full font-medium text-center"
            >
              Learn More
            </a>
            <a
              href={activeTab.datasheet}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 max-w-[200px] md:w-auto bg-gray-900 text-white px-5 py-2 rounded-full font-poppins text-[15px] md:text-[17px] font-medium"
            >
              <FaDownload />
              Datasheet
            </a>
          </div>
        </div>

        {/* Right Section - Desktop Only */}
        <div className="hidden md:flex w-full md:w-1/4 bg-gradient-to-b from-[#Af2EF1] to-[#0db6ff] text-white flex-col items-end py-10">
          <div className="flex flex-col items-start space-y-3 w-[70%]">
            {activeTab.highlights.map((item, i) => (
              <p key={i} className="text-[20px] font-medium leading-tight">
                {item}
              </p>
            ))}
          </div>
        </div>

        {/* Product Image (Center Overlay) - Desktop Only */}
        <div className="hidden md:block absolute right-1/5 top-1/2 -translate-y-1/2 translate-x-1/3 w-[40%]">
          <img
            loading="lazy"
            src={activeTab?.src}
            alt={activeTab.name}
            className="object-contain drop-shadow-xl w-[70%] md:max-w-[350px] h-auto"
          />
          {activeTab?.isAi && (
            <img
              loading="lazy"
              src="/landingOPT/Ailogo.webp"
              className="absolute -left-3 top-2 w-10 -translate-x-1/2"
              alt="AI Badge"
            />
          )}
        </div>
      </div>

      {/* Product Slider */}
      <div className="mt-8 relative hidden md:block">
        <Swiper
          slidesPerView={5.5}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 4.5 },
            1024: { slidesPerView: 5.5 },
          }}
          modules={[Navigation]}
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
          className="pb-8"
        >
          {tabs.map((tab, index) => (
            <SwiperSlide key={index}>
              <div
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer bg-white p-4 border-2 border-b-3 border-b-[#cfcfcf] ${activeIndex === index
                    ? "gradient-border"
                    : "border-transparent"
                  } shadow hover:shadow-lg transition`}
              >
                <img
                  loading="lazy"
                  src={tab.src}
                  alt={tab.name}
                  className="w-full md:h-20 object-contain mx-auto"
                />
                <div
                  style={{
                    background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                  className="text-center mt-4"
                >
                  {tab?.name}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div
          ref={prevRef}
          className="absolute top-1/2 -translate-y-1/2 left-1 md:-left-6 z-20 
                     size-10 md:size-12 flex items-center justify-center 
                     rounded-full bg-black/60 text-white text-xl md:text-2xl 
                     cursor-pointer hover:scale-110 transition"
        >
          <FiChevronLeft className="text-xl md:text-2xl" />
        </div>

        <div
          ref={nextRef}
          className="absolute top-1/2 -translate-y-1/2 right-2 md:-right-6 z-20 
                     size-10 md:size-12 flex items-center justify-center 
                     rounded-full bg-black/60 text-white text-xl md:text-2xl 
                     cursor-pointer hover:scale-110 transition"
        >
          <FiChevronRight className="text-xl md:text-2xl" />
        </div>
      </div>
    </div>
  );
}
