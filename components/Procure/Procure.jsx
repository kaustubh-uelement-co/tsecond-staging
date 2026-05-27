"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Link from "next/link";
import Breadcrumb from "@components/global/Breadcrumb";

const Procure = ({ data }) => {
  const defaultData = {
    distributors: [
      // {
      //   id: 1,
      //   name: "Immix Group",
      //   image: "/Procure/distributor/immix-logo.png",
      //   text: "Immix Group",
      //   slug: "https://www.arrow.com/globalecs/immixgroup/contact-us/",
      // },
      {
        id: 2,
        name: "XMA",
        image: "/Procure/distributor/xma-logo.png",
        text: "XMA",
        slug: "https://www.xma.co.uk/contact/",
      },
      {
        id: 3,
        name: "Carahsoft",
        image: "/Procure/distributor/carahsoft-logo.png",
        text: "Carahsoft",
        slug: "https://www.carahsoft.com/tsecond",
      },
      // {
      //   id: 4,
      //   name: "TD Synnex",
      //   image: "/Procure/distributor/td-synnex-logo.png",
      //   text: "TD Synnex",
      //   slug: "https://www.tdsynnex.com/us/en/contact-us.html",
      // },
    ],
    resellers: [
      {
        id: 1,
        name: "Alt Systems",
        image: "/Procure/reseller/alt-systems-logo.png",
        text: "Alt Systems",
        slug: "https://altsystems.com/about-us/",
      },
      {
        id: 2,
        name: "CASE Consulting LLC",
        image: "/Procure/reseller/case-logo.png",
        text: "CASE Consulting LLC",
        slug: " https://www.consultwithcase.com/",
      },
      {
        id: 3,
        name: "Flywheel Data",
        image: "/Procure/reseller/flywheel-logo.png",
        text: "Flywheel Data",
        slug: "https://flywheeldata.com/contact-us/",
      },
      {
        id: 4,
        name: "GSN360",
        image: "/Procure/reseller/gsn360-logo.png",
        text: "GSN360",
        slug: "https://www.gsn360.com/contact",
      },
    ],
    partners: [
      {
        id: 1,
        name: "Bigbear.ai",
        image: "/Procure/partners/bigbear-ai-logo.png",
        text: "Bigbear.ai",
        slug: "https://bigbear.ai/",
      },
      {
        id: 2,
        name: "NextGen Technology Solutions Group",
        image: "/Procure/partners/nextgen-logo.png",
        text: "NextGen Technology Solutions Group",
        slug: "https://www.ngtsgroup.com/contact",
      },
    ],
    marketplace: [
      {
        id: 1,
        name: "Tradewinds: The CDAO's Acquisition Ecosystem",
        image: "/Procure/market/tradewinds-logo.png",
        text: "Tradewinds: The CDAO's Acquisition Ecosystem",
        slug: "https://www.tradewindai.com/tw-marketplace",
      },
      {
        id: 2,
        name: "AWS Marketplace",
        image: "/Procure/market/aws-market-logo.png",
        text: "AWS Marketplace",
        slug: "https://aws.amazon.com/marketplace/pp/prodview-3f24dqzdnng34?sr=0-1&ref_=beagle&applicationId=AWSMPContessa",
      },
    ],
  };

  const procureData = data || defaultData;
  const breadObj = {
    home: "/",
    "How to Procure": "/procure",
  };

  return (
    <div className="w-full relative transition-colors md:section-block-padding">
      <section
        className="w-full relative transition-colors py-0 md:py-8"
        style={{
          backgroundColor: "#050816",
          backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-[#050816]/30" />
        <div className="absolute md:top-10 top-3 left-1/2 -translate-x-1/2 z-20">
          <Breadcrumb breadObj={breadObj} />
        </div>
        {/* Content */}
        <div className="relative container-padding section-block-padding">
          <div className="flex flex-col lg:flex-row items-center gap-4 md:gap-8 p-10 rounded-[10px] border-[0.5px] border-white/60 bg-[#16183450] backdrop-blur-lg ">
            {/* TEXT BLOCK */}
            <div className="text-center md:text-left order-2 md:order-1">
              <h1 className="fl1 mb-8 !text-white">How to Procure</h1>

              <p className="fl3 !text-white/80 w-[90%] mx-auto md:mx-0">
                Tsecond products are accessible through multiple channels,
                ensuring flexibility in procurement.
              </p>
            </div>

            {/* IMAGE BLOCK */}
            <div className="flex-1 flex justify-center order-1 md:order-2 w-full ">
              <div className="relative w-full sm:w-[560px] xl:w-[616px] rounded-[10px] border-[0.5px] border-white/60 bg-[rgba(212,212,212,0.08)] backdrop-blur-[40px] shadow-[0_14px_35px_rgba(0,0,0,0.8)] p-2 flex items-center justify-center overflow-hidden">
                <div className="relative w-full aspect-[16/9] rounded-[8px] overflow-hidden">
                  <Image
                    src="/Procure/procure-hero.webp"
                    alt="Procurement Platforms"
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 616px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <CategorySection
          category="Our Distributors"
          products={procureData.distributors}
        />
        {/* <CategorySection
          category="Our Resellers"
          products={procureData.resellers}
          bg="white"
        />
        <CategorySection
          category="Our Partners"
          products={procureData.partners}
        /> */}
        <CategorySection
          category="Marketplaces"
          products={procureData.marketplace}
          bg="white"
        />
      </section>
      <section>
        <p className="pb-10 flex justify-center items-center gap-2 text-[26px] font-poppins-semibold">
          <span className="text-black">Feel free to reach out to us</span>

          <Link
            href="#footer"
            className="gradient-text-hover scroll-mt-[var(--navbar-height)]"
          >
            directly
          </Link>
        </p>
      </section>
    </div>
  );
};

const CategorySection = ({ category, products, bg = "gray" }) => {
  const prevRefDesktop = useRef(null);
  const nextRefDesktop = useRef(null);
  const prevRefMobile = useRef(null);
  const nextRefMobile = useRef(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const needsDesktopNavigation = products.length > 3;
  const needsMobileNavigation = products.length > 1;

  useEffect(() => {
    if (!needsMobileNavigation) return;

    // Force buttons to render on mount
    setIsBeginning(true);
    setIsEnd(products.length <= 1);
  }, [products.length, needsMobileNavigation]);

  return (
    <div
      className={`md:p-10 px-10 py-5 bg-white ${
        bg === "white" ? "md:bg-white" : "md:bg-[#F6F6F6]"
      }`}
    >
      <div className="flex items-center justify-between text-center md:text-start">
        <div className="w-fit">
          <h2 className="font-poppins-semibold md:text-[26px] w-full text-center md:text-left text-[20px] pb-4 gradient-text">
            {category}
          </h2>
        </div>

        {needsDesktopNavigation && (
          <div className="hidden md:flex gap-2">
            <button
              ref={prevRefDesktop}
              className={`w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-primary-700 text-gray-800 dark:text-black shadow-md hover:shadow-lg transition-all hover:scale-[1.01] ${
                isBeginning ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              aria-label="Previous"
            >
              <FiChevronLeft className="w-[20px] h-[20px]" />
            </button>
            <button
              ref={nextRefDesktop}
              className={`w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-primary-700 text-gray-800 dark:text-black shadow-md hover:shadow-lg transition-all hover:scale-[1.01] ${
                isEnd ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              aria-label="Next"
            >
              <FiChevronRight className="w-[20px] h-[20px]" />
            </button>
          </div>
        )}
      </div>

      <div className="relative">
        {needsMobileNavigation && (
          <div className="md:hidden">
            <button
              ref={prevRefMobile}
              className={`absolute left-0 top-[35%] -translate-y-1/2 z-10 p-2 rounded-full w-8 h-8 flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all pointer-events-auto dark:bg-[#424242] ${
                isBeginning ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              aria-label="Previous"
            >
              <FiChevronLeft className="w-4 h-4 text-gray-800 dark:text-white" />
            </button>
            <button
              ref={nextRefMobile}
              className={`absolute right-0 top-[35%] -translate-y-1/2 z-10 p-2 rounded-full w-8 h-8 flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all pointer-events-auto dark:bg-[#424242] ${
                isEnd ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              aria-label="Next"
            >
              <FiChevronRight className="w-4 h-4 text-gray-800 dark:text-white" />
            </button>
          </div>
        )}

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={10}
          // slidesPerView="auto"
          centeredSlides={false}
          loop={false}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 10,
              centeredSlides: true,
            },
            640: {
              slidesPerView: 2,
              centeredSlides: false,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 3.2,
              centeredSlides: false,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 4.2,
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
          // navigation={{
          //   prevEl: [prevRefDesktop.current, prevRefMobile.current],
          //   nextEl: [nextRefDesktop.current, nextRefMobile.current],
          // }}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active hero-bullet-active",
          }}
          className="hero-swiper category-swiper-mobile !pb-[30px]"
        >
          {products.map((product, index) => (
            <SwiperSlide
              key={index}
              className="p-2 pr-4"
              style={{
                width: "min(400px, 90vw)",
              }}
            >
              <ProcureCard
                product={product}
                cardBg={bg === "white" ? "gray" : "default"}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

const ProcureCard = ({ product, cardBg = "default" }) => {
  return (
    <>
      <div
        className={`px-10 md:px-12 md:py-4 mt-5 md:mt-0 rounded-[6px]
  overflow-hidden flex flex-col
  transition-all duration-300 shadow-global
  mb-6 cursor-pointer hover:scale-[1.01]
  bg-[#F6F6F6]
  ${cardBg === "gray" ? "md:bg-[#F6F6F6]" : "md:bg-white"}
`}
      >
        <div className="flex items-center justify-center p-4 flex-shrink-0 rounded-[4px]">
          <div className="relative w-full h-[100px] ">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain"
              />
            ) : null}
          </div>
        </div>
      </div>
      <p className="fl3 text-center mb-4 md:h-14 h-5">{product?.text}</p>
      <Link href={`${product.slug}`} target="_blank" rel="noopener noreferrer">
        <button className="w-full mx-auto transition-colors fl4-1 !font-bold whitespace-nowrap">
          Visit Now →
        </button>
      </Link>
    </>
  );
};

export default Procure;
