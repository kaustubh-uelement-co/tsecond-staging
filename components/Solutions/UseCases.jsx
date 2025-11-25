"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const UseCases = ({ heading = "Real-World Use Cases", cases = [] }) => {
  return (
    <section className="bg-[#ffffff] dark:bg-[#0e0e0e] section-block-padding container-padding transition-colors duration-300">
      <h2 className="title mb-8 md:mb-12 text-gray-900 dark:text-gray-100">
        {heading}
      </h2>

      {/* Desktop - Show grid if 3 or less, Swiper if more */}
      <div className="hidden md:block">
        {cases.length <= 3 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cases.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl p-6 shadow-md border border-[#e6e6e6] dark:border-[#2a2a2a] 
                       bg-gradient-to-br from-[#f9f9f9] to-[#e4e4e4]
                       dark:from-[#1a1a1a] dark:to-[#2b2b2b]
                       hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="font-bold font-poppins-semibold md:text-[22px] text-[14px] mb-3 text-gray-900 dark:text-gray-100">
                  {item.title}
                </h3>
                <p className="md:text-[16px] text-[13px] mb-3 leading-relaxed text-gray-700 dark:text-gray-300">
                  {item.description}
                </p>
                <ul className="list-disc pl-5 text-[15px] space-y-1 text-gray-700 dark:text-gray-300">
                  {item.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={3}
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
            {cases.map((item, index) => (
              <SwiperSlide key={index}>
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
        )}
      </div>

      {/* Mobile - Show single card if 1, Swiper if more */}
      <div className="block md:hidden">
        {cases.length <= 1 ? (
          <div className="flex justify-center">
            {cases.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl p-6 shadow-md border border-[#e6e6e6] dark:border-[#2a2a2a] 
                       bg-gradient-to-br from-[#f9f9f9] to-[#e4e4e4]
                       dark:from-[#1a1a1a] dark:to-[#2b2b2b]
                       hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full"
              >
                <h3 className="font-bold font-poppins-semibold text-[14px] mb-3 text-gray-900 dark:text-gray-100">
                  {item.title}
                </h3>
                <p className="text-[13px] mb-3 leading-relaxed text-gray-700 dark:text-gray-300">
                  {item.description}
                </p>
                <ul className="list-disc pl-5 text-[15px] space-y-1 text-gray-700 dark:text-gray-300">
                  {item.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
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
            {cases.map((item, index) => (
              <SwiperSlide key={index}>
                <div
                  className="rounded-2xl p-6 shadow-md border border-[#e6e6e6] dark:border-[#2a2a2a] 
                       bg-gradient-to-br from-[#f9f9f9] to-[#e4e4e4]
                       dark:from-[#1a1a1a] dark:to-[#2b2b2b]
                       hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full"
                >
                  <h3 className="font-bold font-poppins-semibold text-[14px] mb-3 text-gray-900 dark:text-gray-100">
                    {item.title}
                  </h3>
                  <p className="text-[13px] mb-3 leading-relaxed text-gray-700 dark:text-gray-300">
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
        )}
      </div>
    </section>
  );
};

export default UseCases;
