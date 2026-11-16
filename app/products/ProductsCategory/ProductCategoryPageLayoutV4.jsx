"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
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
  const [countryCode, setCountryCode] = useState("US");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem("selectedCountry");
    setCountryCode(stored === "IN" ? "IN" : "US");
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const router = useRouter();

  const activeContent = tabContent[activeTab.label];
  const resolvedDatasheet = activeContent?.datasheets
    ? (activeContent.datasheets[countryCode] ?? activeContent.datasheets["US"])
    : activeContent?.datasheet;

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
      {/* <div className="pt-10 mb-12">
        <Breadcrumb breadObj={breadObj} />
      </div> */}

      <div className="pb-8 sm:pb-10 ">
        <div className="">
          <div className="flex flex-col">
            <div
              className="flex flex-col w-full relative py-16 md:py-22 3xl:py-26 container-padding"
              style={{
                backgroundColor: "#050816",
                backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="absolute md:top-7 3xl:top-10 top-3 left-1/2 -translate-x-1/2 z-20">
                <Breadcrumb breadObj={breadObj} />
              </div>

              <section
                className={`w-full text-center flex lg:flex-row  ${
                  tabContent[activeTab.label]?.isCubeimage ||
                  tabContent[activeTab.label]?.secondaryImage
                    ? "items-center"
                    : "items-start"
                } container-padding flex-col gap-10 lg:gap-2 lg:p-10 p-4 rounded-[8px] border-[0.5px] border-white/60 overflow-hidden`}
                style={{
                  background: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                }}
              >
                <div
                  className={`text-left ${
                    tabContent[activeTab?.label]?.secondaryImage
                      ? "lg:w-[46%]"
                      : "lg:w-[55%]"
                  } w-full`}
                >
                  <div className="flex w-fit items-center justify-between mx-auto lg:mx-0 border border-[#ffffff80] dark:border-white title-content-gap rounded-[4px] p-1 pl-6 pr-3 min-h-[64px]">
                    <h1 className="fl3 !text-white whitespace-nowrap">
                      {tabContent[activeTab?.label]?.category}
                    </h1>

                    <div className="w-[2px] ml-6 mr-3 h-6 lg:h-12 bg-white opacity-40 dark:opacity-90"></div>

                    <div className="relative" ref={dropdownRef}>
                      <div
                        onClick={() => setOpenDropdown(!openDropdown)}
                        className="cursor-pointer p-2 rounded-[4px] border-2 border-transparent bg-clip-padding hover:opacity-90 flex items-center gap-3"
                      >
                        {/* LOGO WRAPPER */}
                        <div className="relative h-10 w-fit flex items-center justify-center">
                          <img
                            src={tabContent[activeTab?.label]?.logoimage}
                            alt=""
                            className="w-full h-full object-contain"
                          />
                        </div>

                        {/* Arrow Icon */}
                        <FaChevronDown
                          className={`transition-transform text-white ${
                            openDropdown ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      </div>

                      {/* DROPDOWN MENU */}
                      {openDropdown && (
                        <div className="absolute right-0 mt-3 w-56 bg-white rounded-[8px] border border-gray-200 z-50">
                          {tabs.map((tab) => (
                            <div
                              key={tab.value}
                              onClick={() => {
                                setOpenDropdown(false);
                                tabActiveHandler(tab);
                              }}
                              className="px-4 py-3 text-lg hover:bg-gray-100 rounded-[8px] cursor-pointer"
                            >
                              {tab.label}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="lg:mt-20">
                    <h1 className="fl2 text-center lg:text-left !text-white">
                      {tabContent[activeTab?.label]?.hero?.title}
                    </h1>
                    <p className="mt-5 !text-white text-center lg:text-left lg:w-[85%] fl3 w-full">
                      {tabContent[activeTab?.label]?.hero?.desc}
                    </p>
                  </div>

                  {tabContent[activeTab.label]?.isCubeimage && (
                    <img
                      loading="lazy"
                      src={tabContent[activeTab.label]?.isCubeimage}
                      alt={activeTab.label}
                      className={`
                      drop-shadow-md lg:h-20 h-12 my-3 w-auto lg:-ml-6 mx-auto lg:mx-0
                      
                      `}
                    />
                  )}
                </div>
                <div
                  className={`flex items-center py-3 relative w-full self-center my-auto ${
                    tabContent[activeTab.label]?.secondaryImage
                      ? "lg:w-[54%] justify-center gap-4 sm:gap-6"
                      : "lg:w-[45%] justify-center"
                  }`}
                >
                  <img
                    loading="lazy"
                    src={tabContent[activeTab.label]?.image}
                    alt={activeTab.label}
                    className={`
    drop-shadow-md
    ${
      tabContent[activeTab.label]?.secondaryImage
        ? "lg:h-[280px] 3xl:h-[320px] h-[140px] sm:h-[190px] max-w-[42%] w-auto object-contain"
        : tabContent[activeTab.label]?.id === "t2fx"
          ? "lg:h-[200px] h-[100px] lg:w-[600px] w-[200px]"
          : tabContent[activeTab.label]?.id === "airack"
            ? "lg:!h-[300px] 3xl:!h-[400px] !h-[250px]"
            : "lg:h-[300px] 3xl:h-[350px] h-[150px] sm:h-[225px]"
    }
  `}
                  />

                  {tabContent[activeTab.label]?.secondaryImage && (
                    <img
                      loading="lazy"
                      src={tabContent[activeTab.label]?.secondaryImage}
                      alt={`${activeTab.label} E`}
                      className="drop-shadow-md lg:h-[240px] 3xl:h-[270px] h-[120px] sm:h-[160px] max-w-[54%] w-auto object-contain"
                    />
                  )}

                  {tabContent[activeTab?.label]?.isAi && (
                    <div className="absolute -top-2 right-6 md:right-10 -translate-x-1/2">
                      <Image
                        loading="lazy"
                        src="/landingOPT/Ailogo.webp"
                        alt="AI Logo"
                        width={40}
                        height={40}
                        className="w-6 md:w-10 z-10"
                      />
                    </div>
                  )}
                </div>
              </section>
            </div>

            <div className="w-full flex flex-col items-center container-padding section-block-padding">
              <p className="fl2 title-content-gap text-center  md:w-[75%] w-full">
                {tabContent[activeTab?.label]?.hero?.desc2}
              </p>
              <p className="text-[var(--black-white)] fl3 md:w-[75%] w-full bg-[#FBFBFB] dark:bg-[#323232] text-center p-8 rounded-[8px]">
                {tabContent[activeTab?.label]?.hero?.desc3}
              </p>
            </div>

            <div className="container-padding pb-10 md:pb-16 3xl:pb-20">
              <section className="w-full flex flex-col gap-4 md:gap-6">
                {tabContent[activeTab.label]?.sectionTwo?.map((item, index) => (
                  <div
                    key={index}
                    className="border-[#23222350] dark:border-[#ffffff60] border-b"
                  >
                    <button
                      onClick={() =>
                        setOpenSectionTwo(
                          openSectionTwo === index ? null : index,
                        )
                      }
                      className="fl2-1 text-[var(--black-white)] flex justify-between items-center w-full bg-white dark:bg-[#323232] py-6 rounded-[10px]"
                    >
                      {item.title}

                      {openSectionTwo === index ? (
                        <Minus className="md:w-7 md:h-7 h-5 w-5 text-gray-500 dark:text-white ml-2 text-gradient-primary" />
                      ) : (
                        <Plus className="md:w-7 md:h-7 h-5 w-5 text-gray-500 dark:text-white ml-2" />
                      )}
                    </button>

                    <div
                      className={`overflow-hidden rounded-[10px] transition-all duration-500 ease-in-out bg-white dark:bg-[#323232] ${
                        openSectionTwo === index ? "max-h-50" : "max-h-0"
                      }`}
                    >
                      <div className="mt-1 fl4 w-[90%] mb-3 md:mb-6">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </section>

              <section className="w-full flex flex-col gap-6 section-block-top">
                <h6 className="fl1 text-[var(--black-white)]">
                  Key Capabilities
                </h6>
                {tabContent[activeTab.label]?.keycapabilities?.map((data) => (
                  <div key={data.title}>
                    <h1 className="fl2-1 text-[var(--black-white)]">
                      {data.title}
                    </h1>
                    <p className="text-[var(--black-white)] fl4">{data.desc}</p>
                  </div>
                ))}
              </section>
            </div>

            {/* Deployment-Ready Platforms with Swiper */}
            {deploymentPlatforms.length > 0 && (
              <section className="w-full flex flex-col p-4 gap-6 bg-[#fafafa] dark:bg-[#555] container-padding section-block-padding">
                <h6 className="fl1">Deployment-Ready Platforms</h6>

                {/* Desktop - Show grid if 4 or less, Swiper if more */}
                <div className="">
                  <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={10}
                    slidesPerView="auto"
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
                    touchEventsTarget="container"
                    simulateTouch={true}
                    allowTouchMove={true}
                    className="overflow-hidden hero-swiper"
                  >
                    {deploymentPlatforms.map((data, idx) => (
                      <SwiperSlide
                        key={idx}
                        className="!h-auto p-4 pr-0 pb-6 mb-6 "
                        style={{
                          width: "min(400px, 90vw)",
                        }}
                      >
                        <div className="bg-[var(--card-bg)] shadow-global p-6 rounded-[12px] flex flex-col items-center h-full">
                          <h1 className="fl3 text-center flex items-center justify-center">
                            {data.title}
                          </h1>

                          <p className="mt-1 fl4 text-center dark:text-white leading-relaxed">
                            {data.desc}
                          </p>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </section>
            )}

            {tabContent[activeTab.label]?.accordionData && (
              <section
                className={`w-full container-padding ${
                  tabContent[activeTab.label]?.deploymentReadyPlatforms
                    ?.length > 0
                    ? "section-block-padding"
                    : tabContent[activeTab.label]?.secondTable
                      ? "pb-6 md:pb-8"
                      : "pb-10 md:pb-16 3xl:pb-20"
                }`}
              >
                <div className="flex items-center gap-3 sm:gap-4 mb-4 md:mb-6 3xl:mb-8 flex-wrap">
                  <h4 className="fl1">
                    Technical Specifications
                  </h4>
                  {tabContent[activeTab.label]?.secondTable && tabContent[activeTab.label]?.logoimage && (
                    <div className="flex items-center">
                      <img
                        src={tabContent[activeTab.label]?.logoimage}
                        alt={activeTab.label}
                        className="h-7 md:h-9 w-auto object-contain"
                      />
                    </div>
                  )}
                </div>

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
              fl3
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
              !text-gray-700 dark:!text-gray-300 
              fl4
              md:pl-20 pl-6
              flex items-center font-poppins-light whitespace-pre-line
            "
                        >
                          {item.content}
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </section>
            )}

            {/* Datasheet download button */}
            {resolvedDatasheet && (
              <div className={`gradient-btn-wrapper min-w-[170px] mx-auto md:min-w-0 ${tabContent[activeTab.label]?.secondTable ? "mb-16 md:mb-20" : "mb-12"}`}>
                <a
                  className="gradient-btn flex items-center justify-center gap-2 w-fit min-w-[170px] md:min-w-0"
                  href={resolvedDatasheet}
                  download
                >
                  <FiDownloadCloud />
                  Datasheet
                </a>
              </div>
            )}

            {/* Second Table (e.g. BRYCK Block E) */}
            {tabContent[activeTab.label]?.secondTable && (
              <>
                <section className="w-full container-padding pb-6 md:pb-8">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 md:mb-6 3xl:mb-8 flex-wrap">
                    <h4 className="fl1">
                      {tabContent[activeTab.label]?.secondTable?.title || "Technical Specifications"}
                    </h4>
                    {tabContent[activeTab.label]?.secondTable?.logo && (
                      <div className="flex items-center">
                        <img
                          src={tabContent[activeTab.label]?.secondTable?.logo}
                          alt="BRYCK Block E"
                          className="h-7 md:h-9 w-auto object-contain rounded"
                        />
                      </div>
                    )}
                  </div>

                  <div className="mt-8 w-full">
                    {tabContent[activeTab.label]?.secondTable?.data?.map(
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
                fl3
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
                !text-gray-700 dark:!text-gray-300 
                fl4
                md:pl-20 pl-6
                flex items-center font-poppins-light whitespace-pre-line
              "
                          >
                            {item.content}
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </section>

                {tabContent[activeTab.label]?.secondTable?.datasheet && (
                  <div className="gradient-btn-wrapper min-w-[170px] mx-auto mb-12 md:min-w-0">
                    <a
                      className="gradient-btn flex items-center justify-center gap-2 w-fit min-w-[170px] md:min-w-0"
                      href={tabContent[activeTab.label]?.secondTable?.datasheet}
                      download
                    >
                      <FiDownloadCloud />
                      Datasheet
                    </a>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsCategoryPageLayoutV4;
