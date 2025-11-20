"use client";
import Image from "next/image";
import { useState, useRef } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Plus, Minus } from "lucide-react";
import { useRouter } from "next/navigation";
import Select from "react-select";
import { FiDownloadCloud } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { FaChevronDown } from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";

const ProductsCategoryPageLayoutV4 = ({
  tabs,
  tabContent,
  breadObj,
  activeTab,
  setActiveTab,
}) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [openSectionTwo, setOpenSectionTwo] = useState(0);
  const [openDropdown, setOpenDropdown] = useState(false);

  const customDropdownOptions = tabs.map((t) => ({
    ...t,
    label: (
      <div className="flex items-center gap-3">
        <span
          className={`text-base font-semibold ${
            t.label === activeTab.label ? "text-black" : "text-gray-700"
          }`}
        >
          {t.label}
        </span>
      </div>
    ),
  }));

  const router = useRouter();

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const tabActiveHandler = (tab) => {
    setActiveTab(tab);
    const activeTabCont = tabContent[tab.label];
    router.push(activeTabCont?.to);
  };

  // Check if pagination is needed
  const deploymentPlatforms =
    tabContent[activeTab.label]?.deploymentReadyPlatforms || [];
  const showPaginationDesktop = deploymentPlatforms.length > 4;
  const showPaginationMobile = deploymentPlatforms.length > 1;

  return (
    <div>
      <div className="pt-10 mb-12">
        <Breadcrumb breadObj={breadObj} />
      </div>

      <div className="pb-8 sm:pb-10 ">
        {/* Content */}
        <div className="">
          <div className="flex flex-col items-center">
            <div className="flex flex-col bg-[#EEE] dark:bg-[#555] container-padding section-block-padding">
              <section className="w-full text-center flex md:flex-row flex-col gap-10 md:gap-2">
                {/* Image & Description */}
                <div className="text-left md:w-[60%] w-full">
                  <div className="flex w-fit items-center justify-between mx-auto md:mx-0 border border-[#00000080] dark:border-white title-content-gap rounded-[4px] p-1 px-3">
                    <h1 className="text-[16px] md:text-[22px] font-bold text-black dark:text-white font-poppins-bold">
                      {tabContent[activeTab?.label]?.category}
                    </h1>

                    <div className="w-[2px] mx-4 h-12 bg-black dark:bg-white  opacity-40 dark:opacity-90"></div>

                    <div className="relative">
                      <div
                        onClick={() => setOpenDropdown(!openDropdown)}
                        className="cursor-pointer p-2 rounded-[4px] text-xl font-semibold
      border-2 border-transparent
      bg-clip-padding
      hover:opacity-90
      flex items-center gap-3
      relative
      "
                      >
                        <img
                          src={tabContent[activeTab?.label]?.logoimage}
                          alt=""
                          className="md:max-w-[200px] md:h-[50px] max-w-[100px] w-auto h-[30px] object-contain"
                        />

                        {/* Arrow Icon */}
                        <FaChevronDown
                          className={`transition-transform dark:text-white ${
                            openDropdown ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      </div>

                      {/* DROPDOWN MENU */}
                      {openDropdown && (
                        <div className="absolute right-0 mt-3 w-56 bg-white shadow-xl rounded-xl border border-gray-200 z-50">
                          {tabs.map((tab) => (
                            <div
                              key={tab.value}
                              onClick={() => {
                                setOpenDropdown(false);
                                tabActiveHandler(tab);
                              }}
                              className="px-4 py-3 text-lg hover:bg-gray-100 cursor-pointer"
                            >
                              {tab.label}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <h1 className="text-xl md:text-3xl font-mont-bold text-center md:text-left text-[var(--black-white)]">
                    {tabContent[activeTab?.label]?.hero?.title}
                  </h1>
                  <p className="mt-5 title-content-gap text-[var(--black-white)] text-center md:text-left md:w-[85%] text-xl md:text-2xl w-full font-poppins font-bold">
                    {tabContent[activeTab?.label]?.hero?.desc}
                  </p>
                  <p className="font-poppins-bold text-[var(--black-white)] text-center md:text-left md:text-[18px] text-[15px] md:w-[85%] w-full font-bold">
                    {tabContent[activeTab?.label]?.hero?.desc2}
                  </p>
                  {tabContent[activeTab.label]?.iscube && (
                    <img
                      loading="lazy"
                      src={tabContent[activeTab.label]?.isCubeimage}
                      alt={activeTab.label}
                      className={`
                      drop-shadow-md md:h-20 h-12 my-3 w-auto md:-ml-6 mx-auto md:mx-0
                      
                      `}
                    />
                  )}
                </div>
                <div className="flex items-center justify-end py-3 relative md:w-[40%] w-full">
                  <img
                    loading="lazy"
                    src={tabContent[activeTab.label]?.image}
                    alt={activeTab.label}
                    className={`
                  drop-shadow-md h-auto
                  ${
                    tabContent[activeTab.label]?.iscube
                      ? "md:h-16 h-8 w-auto"
                      : tabContent[activeTab.label]?.id === "t2fx"
                      ? "md:h-[200px] h-[100px] md:w-[600px] w-[200px]"
                      : "md:h-[250px] 3xl:h-[350px] h-[125px]"
                  }
                `}
                  />

                  {tabContent[activeTab?.label]?.isAi && (
                    <div className="absolute -top-2 right-1 -translate-x-1/2">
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
              </section>
              <p className="md:mt-20 mt-10 text-[var(--black-white)] bg-[#FBFBFB] dark:bg-[#323232] p-8 rounded-[12px] font-poppins md:text-[20px] text-[16px]">
                {tabContent[activeTab?.label]?.hero?.desc3}
              </p>
            </div>

            <div className="container-padding section-block-padding">
              <section className="w-full flex flex-col gap-4 md:gap-6">
                {tabContent[activeTab.label]?.sectionTwo?.map((item, index) => (
                  <div key={index} className="border-[#23222350] border-b">
                    <button
                      onClick={() =>
                        setOpenSectionTwo(
                          openSectionTwo === index ? null : index
                        )
                      }
                      className="text-[18px] text-left sm:text-2xl font-poppins-bold font-bold text-[var(--black-white)] flex justify-between items-center w-full bg-white dark:bg-[#323232] py-3 rounded-[10px]"
                    >
                      {item.title}

                      {openSectionTwo === index ? (
                        <Minus className="w-5 h-5 text-gray-500 dark:text-white ml-2" />
                      ) : (
                        <Plus className="w-5 h-5 text-gray-500 dark:text-white ml-2" />
                      )}
                    </button>

                    <div
                      className={`overflow-hidden rounded-[10px] transition-all duration-500 ease-in-out bg-white dark:bg-[#323232] ${
                        openSectionTwo === index ? "max-h-50" : "max-h-0"
                      }`}
                    >
                      <div className="mt-1 text-[var(--black-white)] mb-3 md:mb-6">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </section>

              <section className="w-full flex flex-col gap-6 pt-10 md:pt-16 3xl:pt-20">
                <h6
                  className="text-lg sm:text-3xl font-bold font-poppins-bold text-[var(--black-white)]"
                  style={{
                    background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Key Capabilities
                </h6>
                {tabContent[activeTab.label]?.keycapabilities?.map((data) => (
                  <div key={data.title}>
                    <h1 className="text-lg sm:text-2xl font-poppins-bold font-bold text-[var(--black-white)]">
                      {data.title}
                    </h1>
                    <p className="mt-2 text-[var(--black-white)]">
                      {data.desc}
                    </p>
                  </div>
                ))}
              </section>
            </div>

            {/* Deployment-Ready Platforms with Swiper */}
            {deploymentPlatforms.length > 0 && (
              <section className="w-full p-6 md:px-20 flex flex-col gap-6 bg-[#EEE] dark:bg-[#555] container-padding section-block-padding">
                <h6
                  className="text-lg sm:text-3xl font-bold font-poppins-bold text-[var(--black-white)]"
                  style={{
                    background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Deployment-Ready Platforms
                </h6>

                {/* Desktop - Show grid if 4 or less, Swiper if more */}
                <div className="hidden md:block">
                  {deploymentPlatforms.length <= 4 ? (
                    <div className="grid grid-cols-4 gap-4">
                      {deploymentPlatforms.map((data) => (
                        <div
                          key={data.title}
                          className="bg-white dark:bg-[#323232] p-4 rounded-[12px] flex flex-col items-center h-full"
                        >
                          {/* Title - Fixed at top with min-height */}
                          <h1 className="text-lg sm:text-2xl font-poppins-bold text-center font-bold text-[var(--black-white)] min-h-[80px] flex items-center justify-center">
                            {data.title}
                          </h1>

                          {/* Description - Starts at same level with line spacing */}
                          <p className="mt-1 font-poppins text-center dark:text-white leading-relaxed">
                            {data.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <Swiper
                      modules={[Pagination, Autoplay]}
                      spaceBetween={16}
                      slidesPerView={4}
                      autoplay={{
                        delay: 3000,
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
                      {deploymentPlatforms.map((data, idx) => (
                        <SwiperSlide key={idx}>
                          <div className="bg-white dark:bg-[#323232] p-4 rounded-[12px] flex flex-col items-center h-full">
                            {/* Title - Fixed at top with min-height */}
                            <h1 className="text-lg sm:text-2xl font-poppins-bold text-center font-bold text-[var(--black-white)] min-h-[80px] flex items-center justify-center">
                              {data.title}
                            </h1>

                            {/* Description - Starts at same level with line spacing */}
                            <p className="mt-1 font-poppins text-center dark:text-white leading-relaxed">
                              {data.desc}
                            </p>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  )}
                </div>

                {/* Mobile - Show single card if 1, Swiper if more */}
                <div className="block md:hidden">
                  {deploymentPlatforms.length <= 1 ? (
                    <div className="flex justify-center">
                      {deploymentPlatforms.map((data) => (
                        <div
                          key={data.title}
                          className="bg-white dark:bg-[#323232] pb-8 rounded-[12px] flex flex-col items-center justify-center w-full min-h-[200px] mx-8"
                        >
                          {/* Title - Fixed at top with min-height */}
                          <h1 className="text-lg sm:text-2xl font-poppins-bold text-center font-bold text-[var(--black-white)] min-h-[60px] flex items-center justify-center">
                            {data.title}
                          </h1>

                          {/* Description - Starts at same level with line spacing */}
                          <p className="mt-1 font-poppins text-center dark:text-white leading-relaxed">
                            {data.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <Swiper
                      modules={[Pagination, Autoplay]}
                      spaceBetween={16}
                      slidesPerView={1}
                      autoplay={{
                        delay: 3000,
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
                      {deploymentPlatforms.map((data, idx) => (
                        <SwiperSlide key={idx}>
                          <div className="bg-white dark:bg-[#323232] pb-8 rounded-[12px] flex flex-col items-center justify-center min-h-[200px] mx-8">
                            {/* Title - Fixed at top with min-height */}
                            <h1 className="text-lg sm:text-2xl font-poppins-bold text-center font-bold text-[var(--black-white)] min-h-[60px]  flex items-center justify-center">
                              {data.title}
                            </h1>

                            {/* Description - Starts at same level with line spacing */}
                            <p className="mt-1 font-poppins text-center dark:text-white leading-relaxed">
                              {data.desc}
                            </p>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  )}
                </div>
              </section>
            )}

            {tabContent[activeTab.label]?.accordionData && (
              <section
                className={`w-full container-padding min-h-[450px] ${
                  tabContent[activeTab.label]?.deploymentReadyPlatforms
                    ?.length > 0
                    ? "section-block-padding"
                    : "pb-10 md:pb-16 3xl:pb-20"
                }`}
              >
                <h4
                  className="text-lg sm:text-3xl font-bold font-poppins-bold text-[var(--black-white)]"
                  style={{
                    background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Technical Specification
                </h4>

                <div className="mt-8 w-full">
                  {tabContent[activeTab.label]?.accordionData?.map(
                    (item, index) => (
                      <div
                        key={index}
                        className="
            grid grid-cols-[45%_55%]
            py-4
            border-b dark:border-[#6b6b6b] border-[#00000030]
          "
                      >
                        {/* TITLE */}
                        <div
                          className="
              font-poppins-bold 
              text-[15px] sm:text-[18px] md:text-[20px]
              text-black dark:text-white
              pr-4
              border-r border-[#00000030] dark:border-[#6b6b6b]
              flex items-center
            "
                        >
                          {item.title}
                        </div>

                        {/* VALUE */}
                        <div
                          className="
              text-gray-700 dark:text-gray-300 
              text-[14px] sm:text-[16px] md:text-[17px]
              md:pl-20 pl-6
              flex items-center
            "
                        >
                          {item.content}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}

            {tabContent[activeTab.label]?.datasheet && (
              <div className="gradient-btn-wrapper min-w-[170px] mb-12 md:min-w-0">
                <button
                  className="gradient-btn flex items-center justify-center gap-2 min-w-[170px] md:min-w-0"
                  onClick={() =>
                    window.open(
                      `${tabContent[activeTab.label]?.datasheet}`,
                      "_blank"
                    )
                  }
                >
                  <FiDownloadCloud />
                  Datasheet
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsCategoryPageLayoutV4;
