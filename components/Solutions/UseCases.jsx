"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const UseCases = ({ heading = "Real-World Use Cases", cases = [] }) => {
  return (
    <section className="bg-[#ffffff] dark:bg-[#0e0e0e] section-block-padding container-padding transition-colors duration-300">
      <h2 className="fl1 mb-8 md:mb-12 ">{heading}</h2>

      <div className="flex justify-center w-full">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={15}
          slidesPerView="auto"
          autoplay={{
            delay: 3000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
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
          className="overflow-hidden hero-swiper "
        >
          {cases.map((item, index) => (
            <SwiperSlide
              key={index}
              className="!h-auto p-4 pb-6 "
              style={{ width: "min(420px, 90vw)" }}
            >
              <div
                className="rounded-2xl p-6 shadow-md border border-[#e6e6e6] dark:border-[#2a2a2a] 
                       bg-gradient-to-br from-[#f9f9f9] to-[#e4e4e4]
                       dark:from-[#1a1a1a] dark:to-[#2b2b2b]
                       hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full"
              >
                <h3 className="font-bold font-poppins-semibold text-[22px] mb-3 text-gray-900 dark:text-gray-100">
                  {item.title}
                </h3>
                <p className="text-[16px] mb-3 leading-relaxed text-gray-700 dark:text-gray-300">
                  {item.description}
                </p>
                <ul className="list-disc pl-5 text-[15px] space-y-1 text-gray-700 dark:text-gray-300">
                  {item.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default UseCases;
