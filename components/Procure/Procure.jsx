"use client";

import React, { useState, useRef } from "react";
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
  const categories = [
    "Our Distributors",
    "Our Resellers",
    "Our Partners",
    "Market Place",
  ];

  const defaultData = {
    distributors: [
      {
        id: 1,
        name: "Distributor 1",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "distributor-1",
      },
      {
        id: 2,
        name: "Distributor 2",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "distributor-2",
      },
      {
        id: 3,
        name: "Distributor 3",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "distributor-3",
      },
      {
        id: 4,
        name: "Distributor 4",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "distributor-4",
      },
      {
        id: 5,
        name: "Distributor 5",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "distributor-5",
      },
    ],
    resellers: [
      {
        id: 1,
        name: "Reseller 1",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "reseller-1",
      },
      {
        id: 2,
        name: "Reseller 2",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "reseller-2",
      },
      {
        id: 3,
        name: "Reseller 3",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "reseller-3",
      },
      {
        id: 4,
        name: "Reseller 4",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "reseller-4",
      },
      {
        id: 5,
        name: "Reseller 5",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "reseller-5",
      },
    ],
    partners: [
      {
        id: 1,
        name: "Partner 1",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "partner-1",
      },
      {
        id: 2,
        name: "Partner 2",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "partner-2",
      },
      {
        id: 3,
        name: "Partner 3",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "partner-3",
      },
      {
        id: 4,
        name: "Partner 4",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "partner-4",
      },
      {
        id: 5,
        name: "Partner 5",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "partner-5",
      },
    ],
    marketplace: [
      {
        id: 1,
        name: "Marketplace 1",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "marketplace-1",
      },
      {
        id: 2,
        name: "Marketplace 2",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "marketplace-2",
      },
      {
        id: 3,
        name: "Marketplace 3",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "marketplace-3",
      },
      {
        id: 4,
        name: "Marketplace 4",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "marketplace-4",
      },
      {
        id: 5,
        name: "Marketplace 5",
        image: "/nvidia_logo.png",
        text: " This is dummy text",
        slug: "marketplace-5",
      },
    ],
    throughTsecond: [
      {
        id: 1,
        name: "Direct Purchase",
        image: "/nvidia_logo.png",
        text: "This is dummy text",
        slug: "direct-purchase",
      },
      {
        id: 2,
        name: "Enterprise Sales",
        image: "/nvidia_logo.png",
        text: "This is dummy text",
        slug: "enterprise-sales",
      },
      {
        id: 3,
        name: "Custom Engagement",
        image: "/nvidia_logo.png",
        text: "This is dummy text",
        slug: "custom-engagement",
      },
      {
        id: 4,
        name: "Enterprise Sales",
        image: "/nvidia_logo.png",
        text: "This is dummy text",
        slug: "enterprise-sales",
      },
      {
        id: 5,
        name: "Custom Engagement",
        image: "/nvidia_logo.png",
        text: "This is dummy text",
        slug: "custom-engagement",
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
      <div className="md:mb-16 md:pt-10">
        <Breadcrumb breadObj={breadObj} />
      </div>
      <section
        className="relative w-full overflow-hidden md:block hidden"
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

        {/* Content */}
        <div className="relative container-padding section-block-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* TEXT BLOCK */}
            <div className="text-center md:text-left">
              <h1 className="fl1 mb-8 !text-white">How to Procure</h1>

              <p className="fl3 !text-white/80 w-[90%] mx-auto md:mx-0">
                Tsecond products are accessible through multiple channels,
                ensuring flexibility in procurement.
              </p>
            </div>

            {/* IMAGE BLOCK */}
            <div className="flex justify-center md:justify-end">
              <div
                className="p-4 border-[0.5px] border-white/60 
                      bg-black/10 backdrop-blur-[1px] glass-box w-full rounded-[8px]"
              >
                <div className="relative w-full">
                  <img
                    src="/procure.png"
                    alt="Procurement Platforms"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="block md:hidden text-center container-padding my-8">
        <h1 className="fl1 mb-4">How to Procure</h1>

              <p className="fl3">
                Tsecond products are accessible through multiple channels,
                ensuring flexibility in procurement.
              </p>
      </section>

      <section className="bg-white">
        <CategorySection
          category="Our Distributors"
          products={procureData.distributors}
          linkPrefix="/distributors"
        />
        <CategorySection
          category="Our Resellers"
          products={procureData.resellers}
          linkPrefix="/resellers"
          bg="white"
        />
        <CategorySection
          category="Our Partners"
          products={procureData.partners}
          linkPrefix="/partners"
        />
        <CategorySection
          category="Market Place"
          products={procureData.marketplace}
          linkPrefix="/marketplace"
          bg="white"
        />
        <CategorySection
          category="Through Tsecond"
          products={procureData.throughTsecond}
          linkPrefix="/through-tsecond"
        />
      </section>
    </div>
  );
};

const CategorySection = ({
  category,
  products,
  linkPrefix = "/",
  bg = "gray",
}) => {
  const prevRefDesktop = useRef(null);
  const nextRefDesktop = useRef(null);
  const prevRefMobile = useRef(null);
  const nextRefMobile = useRef(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const needsDesktopNavigation = products.length > 3;
  const needsMobileNavigation = products.length > 1;

  return (
    <div
  className={`p-10 my-6 bg-white ${
    bg === "white"
      ? "md:bg-white"
      : "md:bg-[#F6F6F6]"
  }`}
>
      <div className="flex items-center justify-between text-center md:text-start">
        <h2 className="font-poppins-semibold md:text-[26px] w-full text-center md:text-left text-[20px] pb-4 gradient-text">
          {category}
        </h2>

        {/* Desktop Navigation Buttons */}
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
          className="hero-swiper category-swiper-mobile"
        >
          {products.map((product, index) => (
            <SwiperSlide
              key={index}
              className="p-2 pr-0"
              style={{
                width: "min(400px, 90vw)",
              }}
            >
              <ProcureCard
                product={product}
                linkPrefix={linkPrefix}
                cardBg={bg === "white" ? "gray" : "default"}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

const ProcureCard = ({ product, linkPrefix = "/", cardBg = "default" }) => {
  return (
    <>
      <div
        className={`p-10 md:p-12 rounded-[6px]
  overflow-hidden flex flex-col
  transition-all duration-300 hover:shadow-lg
  mb-6 cursor-pointer hover:scale-[1.01]
  bg-[#F6F6F6]
  ${
    cardBg === "gray"
      ? "md:bg-[#F6F6F6]"
      : "md:bg-white"
  }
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
      <p className="fl3 text-center mb-4 md:block hidden">{product?.text}</p>
      <Link href={`${linkPrefix}/${product.slug || product.id}`}>
        <button className="w-full mx-auto transition-colors fl4-1 !font-bold whitespace-nowrap">
          Visit Now →
        </button>
      </Link>
    </>
  );
};

export default Procure;
