"use client";

import { useState, useRef } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import ArrowLeft from "../icons/ArrowLeft";
import ArrowRight from "../icons/ArrowRight";

export default function BlogContent({ data }) {

  const breadObj = {
    home: "/",
    Blogs: "/blog",
  };
  const [hoveredArticle, setHoveredArticle] = useState(null);
  const swiperRef = useRef(null);

  // Articles Section refs
  const prevArticlesRef = useRef(null);
  const nextArticlesRef = useRef(null);

  // Recommended Section refs
  const prevRecommendedRef = useRef(null);
  const nextRecommendedRef = useRef(null);

  const prevCategoriesRef = useRef(null);
  const nextCategoriesRef = useRef(null);

  const mainhero = data.blogmain[0];

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">

      <div className=" pt-10 mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div>

      {/* Hero Section */}
      {mainhero && (
        <div
          className="w-full relative transition-colors container-padding section-block-padding"
          style={{
            backgroundColor: "#050816",
            backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <Link
            href={`/blog/${mainhero.slug}`}
            className='block w-full'
          >
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 p-10 rounded-[8px] border-[0.5px] border-white/60 bg-[#16183450] backdrop-blur-lg ">
              {/* Right - Image (First on mobile) */}
              <div className="flex-1 flex justify-center order-1 md:order-2 w-full ">
                <div className="relative w-full sm:w-[560px] lg:w-[616px] rounded-[8px] border-[0.5px] border-white/60 bg-[rgba(212,212,212,0.08)] backdrop-blur-[40px] shadow-[0_14px_35px_rgba(0,0,0,0.8)] p-2 flex items-center justify-center overflow-hidden">
                  <div className="relative w-full aspect-[16/9] rounded-[12px] overflow-hidden">
                    <Image
                      src={mainhero.image}
                      alt={mainhero.title}
                      fill
                      loading="lazy"
                      className="object-cover"
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 616px"
                    />
                  </div>
                </div>
              </div>

              {/* Left - Content (Second on mobile) */}
              <div className="flex-1 text-center md:text-left pl-2 order-2 md:order-1">
                <div className="w-full space-y-6">
                  <h1 className="font-mont text-[14px] leading-[23px] text-center text-white md:text-[32px] md:leading-[42px] md:font-medium md:text-left">
                    {mainhero.title}
                  </h1>

                  <p className="font-poppins !font-light text-[10px] leading-[16px] text-center text-white md:text-[22px] md:leading-[34px] lg:text-left line-clamp-3">
                    {mainhero.description}
                  </p>

                  <div className="flex items-center justify-center lg:justify-start gap-3">
                    <img
                      src={mainhero.author.avatar}
                      alt={mainhero.author.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-poppins text-[12px] sm:text-[14px] md:text-[15px] text-gray-900 text-white">{mainhero.author.name}</p>
                      <p className="font-poppins text-[12px] sm:text-[14px] md:text-[10px] mt-1 text-gray-500 text-white">{mainhero.date}</p>

                    </div>
                  </div>

                  <div className="flex w-full justify-center lg:justify-start">
                    <button className="gradient-bg-btn mt-4 !min-w-[200px] !font-poppins text-[14px] sm:text-[16px] md:text-[18px]">Know More</button>
                  </div>
                </div>
              </div>

            </div>

          </Link>
        </div >
      )
      }

      {/* TOP CATEGORIES SECTION  */}
      {/* <section className="container-padding section-gap bg-[var(--background)]">
        <div className="flex items-center justify-between mb-[24px] md:mb-[32px] px-[8px] md:px-0">
          <h2 className="font-['Montserrat'] font-semibold text-[20px] leading-[100%] md:text-[32px]">Top Categories</h2>
        </div>

        <div className="w-full overflow-x-auto scrollbar-hide">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1}
            speed={600}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet hero-bullet blog-cat-dot",
              bulletActiveClass:
                "swiper-pagination-bullet-active hero-bullet-active",
            }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 16 },
              1024: { slidesPerView: 3, spaceBetween: 20 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
            className="hero-swiper"
          >
            {data.categories.map((category) => (
              <SwiperSlide key={category.id}>
                <Link
                  href={`/blog/category/${category.slug}`}
                  onMouseEnter={() => setHoveredArticle(`cat-${category.id}`)}
                  onMouseLeave={() => setHoveredArticle(null)}
                >
                  <div
                    className={`rounded-[8px] overflow-hidden bg-[#EEEEEE] dark:bg-[#555] transition-all duration-300 px-[8px] md:px-0 ${hoveredArticle === `cat-${category.id}` ? "scale-[1.01]" : ""
                      }`}
                  >
                    <div className="flex items-center gap-4 p-2">
                      <div className="relative w-[80px] h-[80px] md:w-[90px] md:h-[90px] rounded-[8px] overflow-hidden flex-shrink-0 m-1">
                        <Image
                          src={category.image}
                          alt={category.name}
                          fill
                          className="object-cover"
                          quality={75}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-poppins font-normal text-[14px] leading-[100%] md:text-[24px] text-[var(--foreground)] mb-1 truncate">
                          {category.name}
                        </h3>
                        <div className="flex items-center gap-2 text-[var(--muted)]">
                          <span className="text-[12px] md:text-[14px] font-medium">
                            {category.articleCount} Articles
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section> */}



      {/* ===== DIVE INTO TOP BLOGS SECTION ===== */}
      <section className="container-padding section-block-padding bg-[var(--background)]">
        {/* Header */}
        <div className="mb-[22px] text-center">
          <h2 className="font-mont-semibold !text-[16px] !leading-[100%] !text-center md:!text-[32px] mb-5 md:mb-7">
            Dive into Our Top Blogs
          </h2>
          <p className="md:w-[70%] mx-auto text-[var(--forground)] md:text-[22px] text-[12px] font-poppins md:font-medium font-light md:leading-[100%] leading-[100%] text-center md:pb-[25px] px-[8px] md:px-0">
            Your go-to resource for architecture, implementation and strategy in
            cloud-native network functions and mission-critical systems.
          </p>
        </div>

        {/* DESKTOP VIEW - Grid Layout (UNCHANGED) */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-[16px] md:gap-[24px]">
          <div className="lg:col-span-2 flex flex-col h-full">
            {data.topBlogs.map(
              (blog, idx) =>
                idx === 0 && (
                  <Link
                    key={blog.id}
                    href={`/blog/${blog.slug}`}
                    className="block h-full"
                    onMouseEnter={() => setHoveredArticle(blog.id)}
                    onMouseLeave={() => setHoveredArticle(null)}
                  >
                    <div
                      className={`rounded-xl overflow-hidden flex flex-col bg-[#f3f3f3] dark:bg-[#555] transition-all duration-300 h-full px-[8px] md:px-0 ${hoveredArticle === blog.id ? "scale-[1.01]" : ""
                        }`}
                    >
                      <div className="px-[16px] pt-[24px] pb-[8px] sm:px-[24px] sm:pt-[32px] sm:pb-[12px] flex flex-col">
                        <h3 className="text-[var(--foreground)] text-[18px] font-['Montserrat'] font-semibold leading-[25px] mb-[8px] line-clamp-2">
                          {blog.title}
                        </h3>
                        <p className="text-sm md:text-base font-normal font-roboto leading-[21px] dark:text-white line-clamp-2 mb-4 flex-1">
                          {blog.description}
                        </p>
                      </div>

                      {/* IMAGE */}
                      <div className="px-[16px] sm:px-[24px] pb-[16px] flex-grow flex flex-col">
                        <div className="relative h-full aspect-video overflow-hidden rounded-xl ">
                          <Image
                            src={blog.image}
                            alt={blog.title}
                            fill
                            className={`object-cover transition-transform duration-500 rounded-xl ${hoveredArticle === blog.id ? "scale-[1.01]" : "scale-100"
                              }`}
                            quality={75}
                          />
                        </div>
                      </div>

                      {/* Author */}
                      <div className="flex justify-between px-[16px] sm:px-[24px] pb-[16px] pt-[12px] md:pt-[16px] mt-auto">
                        <div className="flex items-center gap-[12px]">
                          <div className="relative size-7 md:size-9 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0 overflow-hidden">
                            {blog.author?.avatar ? (
                              <Image
                                src={blog.author.avatar}
                                alt={blog.author.name}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-white text-[14px] font-bold">
                                {blog.author?.name?.charAt(0) || "T"}
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[var(--foreground)] font-poppins text-[12px] sm:text-[14px] truncate">
                              {blog.author?.name || "Dr. Bhakti Reddy"}
                            </p>
                            <p className="text-[var(--muted)] text-[12px] sm:text-[14px]">
                              {blog.date || "Jan 24, 2025"}
                            </p>
                          </div>
                        </div>
                        {/* Time Badge */}
                        <div className="relative bottom-[12px] md:top-0 sm:bottom-[16px] sm:right-[16px] flex items-center gap-[6px] px-[10px] sm:px-[12px] py-[4px] rounded-md">
                          <Image
                            loading="lazy"
                            src="/blogOPT/time.svg"
                            alt="time icon"
                            width={16}
                            height={16}
                            className="w-[16px] h-[16px] dark:hidden"
                          />
                          <Image
                            loading="lazy"
                            src="/blogOPT/timedark.svg"
                            alt="time icon"
                            width={16}
                            height={16}
                            className="w-[16px] h-[16px] hidden dark:block"
                          />
                          <span className="text-[#909090] text-[14px] sm:text-[12px] font-poppins">
                            {blog.readTime || "20 min"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                )
            )}
          </div>

          <div className="flex flex-col gap-[16px] md:gap-[24px]">
            {data.topBlogs.map((blog, idx) => {
              if (idx === 1 || idx === 2) {
                return (
                  <Link
                    key={blog.id}
                    href={`/blog/${blog.slug}`}
                    className="block flex-1"
                    onMouseEnter={() => setHoveredArticle(`side-${blog.id}`)}
                    onMouseLeave={() => setHoveredArticle(null)}
                  >
                    <div
                      className={`rounded-lg overflow-hidden h-full flex transition-all duration-300 bg-[#f3f3f3] dark:bg-[#555] px-[8px] md:px-0 ${hoveredArticle === `side-${blog.id}` ? "scale-[1.01]" : ""
                        }`}
                    >
                      {/* IMAGE - LEFT Side */}
                      <div className="p-[12px] sm:p-[14px] md:p-[16px] w-[128px] sm:w-[144px] md:w-[160px] flex-shrink-0">
                        <div className="relative w-full h-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden rounded-lg">
                          {blog.image ? (
                            <Image
                              src={blog.image}
                              alt={blog.title}
                              fill
                              className={`object-cover transition-transform duration-500 rounded-lg ${hoveredArticle === `side-${blog.id}`
                                ? "scale-[1.01]"
                                : "scale-100"
                                }`}
                              quality={75}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xl opacity-50">
                              📝
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="p-[12px] sm:p-[14px] md:p-[16px] flex-1 flex flex-col">
                        {/* Title */}
                        <h3 className="text-[12px] md:text-[20px] leading-[18px] md:leading-[28px] font-poppins font-bold text-[var(--foreground)] mb-2 line-clamp-2">
                          {blog.title}
                        </h3>
                        <p className="text-[10px] md:text-[14px] leading-[15px] md:leading-[21px] font-poppins font-normal text-[var(--foreground)] line-clamp-2 mb-4">
                          {blog.description}
                        </p>

                        <div className="flex items-center justify-between text-[10px] sm:text-[12px] font-poppins text-[var(--muted)] mt-auto pt-[8px]">
                          <span className="truncate flex-1">
                            {blog.author?.name || "Dr. Bhakti Reddy"}
                          </span>
                          <div className="flex items-center gap-[4px] ml-[4px] flex-shrink-0">
                            <Image
                              loading="lazy"
                              src="/blogOPT/time.svg"
                              alt="time icon"
                              width={16}
                              height={16}
                              className="w-[16px] h-[16px] dark:hidden"
                            />
                            <Image
                              loading="lazy"
                              src="/blogOPT/timedark.svg"
                              alt="time icon"
                              width={16}
                              height={16}
                              className="w-[16px] h-[16px] hidden dark:block"
                            />
                            <span className="text-[#909090] text-[10px] md:text-[12px] font-poppins">
                              {blog.readTime || "20 min"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              }

              // Card 3: Vertical
              if (idx === 3) {
                return (
                  <Link
                    key={blog.id}
                    href={`/blog/${blog.slug}`}
                    className="block flex-1"
                    onMouseEnter={() => setHoveredArticle(`side-${blog.id}`)}
                    onMouseLeave={() => setHoveredArticle(null)}
                  >
                    <div
                      className={`rounded-lg overflow-hidden h-full flex flex-col transition-all duration-300 bg-[#f3f3f3] dark:bg-[#555] px-[8px] md:px-0 ${hoveredArticle === `side-${blog.id}` ? "scale-[1.01]" : ""
                        }`}
                    >
                      {/* IMAGE - TOP */}
                      <div className="p-[12px] sm:p-[14px] md:p-[16px] flex-1 flex flex-col">
                        <div className="relative w-full aspect-video bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden rounded-lg flex-1">
                          {blog.image ? (
                            <Image
                              src={blog.image}
                              alt={blog.title}
                              fill
                              className={`object-cover transition-transform duration-500 rounded-lg ${hoveredArticle === `side-${blog.id}`
                                ? "scale-[1.01]"
                                : "scale-100"
                                }`}
                              quality={75}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xl opacity-50">
                              📝
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="px-[12px] sm:px-[14px] md:px-[16px] pb-[12px] sm:pb-[14px] md:pb-[16px] flex flex-col">
                        <h3 className="text-[14px] md:text-[20px] leading-[24px] md:leading-[28px] font-poppins font-bold text-[var(--foreground)] mb-2 line-clamp-2">
                          {blog.title}
                        </h3>

                        <p className="text-[12px] md:text-[14px] leading-[20px] md:leading-[22px] font-roboto font-normal text-[var(--foreground)] line-clamp-2 mb-4">
                          {blog.description}
                        </p>

                        <div className="flex items-center justify-between text-[10px] sm:text-[12px] font-poppins text-[var(--muted)] mt-auto pt-[8px]">
                          <span className="truncate flex-1">
                            {blog.author?.name || "Dr. Bhakti Reddy"}
                          </span>
                          <div className="flex items-center gap-[4px] ml-[4px] flex-shrink-0">
                            <Image
                              loading="lazy"
                              src="/blogOPT/time.svg"
                              alt="time icon"
                              width={16}
                              height={16}
                              className="w-[16px] h-[16px] dark:hidden"
                            />
                            <Image
                              loading="lazy"
                              src="/blogOPT/timedark.svg"
                              alt="time icon"
                              width={16}
                              height={16}
                              className="w-[16px] h-[16px] hidden dark:block"
                            />
                            <span className="text-[#909090] text-[10px] md:text-[12px] font-poppins">
                              {blog.readTime || "20 min"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              }
            })}
          </div>
        </div>

        {/* MOBILE VIEW - Swiper Carousel */}
        <div className="md:hidden">
          <Swiper
            ref={swiperRef}
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet hero-bullet blog-cat-dot",
              bulletActiveClass: "swiper-pagination-bullet-active hero-bullet-active",
            }}
            className="hero-swiper"
          >
            {data.topBlogs.map((blog) => (
              <SwiperSlide key={blog.id}>
                <Link href={`/blog/${blog.slug}`} className="block">
                  <div className="rounded-xl overflow-hidden flex flex-col bg-[#f3f3f3] dark:bg-[#555] transition-all duration-300">
                    {/* IMAGE */}


                    {/* CONTENT */}
                    <div className="p-[20px] pb-[5px] flex flex-col">
                      <h3 className="text-[var(--foreground)] text-[12px] font-['Montserrat'] font-semibold leading-[21px] text-center mb-[8px] line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-[10px] font-poppins font-normal leading-[16px] text-center text-[var(--foreground)] dark:text-white line-clamp-2 mb-[16px] flex-1">
                        {blog.description}
                      </p>

                    </div>
                    <div className="px-[20px] sm:px-[24px] pb-[20px] flex-grow flex flex-col">
                      <div className="relative aspect-video overflow-hidden rounded-[6px] ">
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          fill
                          className="object-cover transition-transform duration-500"
                          quality={75}
                        />
                      </div>
                    </div>

                    {/* Author & Time */}
                    <div className="flex justify-between items-center px-[12px] sm:px-[18px] pb-[12px] pt-[8px] md:pt-[2px] mt-auto">
                      <div className="flex items-center gap-[12px]">
                        <div className="relative size-7 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0 overflow-hidden">
                          {blog.author?.avatar ? (
                            <Image
                              src={blog.author.avatar}
                              alt={blog.author.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white text-[12px] font-bold">
                              {blog.author?.name?.charAt(0) || "T"}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--foreground)] font-poppins text-[12px] truncate">
                            {blog.author?.name || "Dr. Bhakti Reddy"}
                          </p>
                          <p className="text-[var(--muted)] text-[12px]">
                            {blog.date || "Jan 24, 2025"}
                          </p>
                        </div>
                      </div>

                      {/* Time Badge */}
                      <div className="flex items-center gap-[6px] px-[10px] py-[4px] rounded-md">
                        <Image
                          loading="lazy"
                          src="/blogOPT/time.svg"
                          alt="time icon"
                          width={16}
                          height={16}
                          className="w-[16px] h-[16px] dark:hidden"
                        />
                        <Image
                          loading="lazy"
                          src="/blogOPT/timedark.svg"
                          alt="time icon"
                          width={16}
                          height={16}
                          className="w-[16px] h-[16px] hidden dark:block"
                        />
                        <span className="text-[#909090] text-[12px] font-poppins">
                          {blog.readTime || "20 min"}
                        </span>
                      </div>
                    </div>

                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>


      {/* ===== ARTICLES SECTION ===== */}
      <section className="container-padding section-block-padding bg-[#EEEEEE] dark:bg-[var(--background)]">
        <div className="flex items-center justify-between mb-[24px] md:mb-[32px] px-[8px] md:px-0">
          <h2 className="title ">Articles</h2>

          {/* Desktop Arrows */}
          <div className="hidden md:flex items-center gap-[16px]">
            <button
              ref={prevArticlesRef}
              className="p-[8px] md:p-[12px] rounded-full w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01]"
              aria-label="Previous"
            >
              <ArrowLeft className="w-[20px] h-[20px] text-gray-800 dark:text-white" />
            </button>
            <button
              ref={nextArticlesRef}
              className="p-[8px] md:p-[12px] rounded-full w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01]"
              aria-label="Next"
            >
              <ArrowRight className="w-[20px] h-[20px] text-gray-800 dark:text-white" />
            </button>
          </div>
        </div>

        {/* Fixed width container with overflow */}
        <div className="w-full overflow-x-auto scrollbar-hide p-2 relative">
          <Swiper
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            speed={600}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 12 , centeredSlides: false},
              1024: { slidesPerView: 3, spaceBetween: 16, centeredSlides: false },
              1280: { slidesPerView: 4, spaceBetween: 16 , centeredSlides: false},
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevArticlesRef.current;
              swiper.params.navigation.nextEl = nextArticlesRef.current;
            }}
            onInit={(swiper) => {
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            navigation={{
              prevEl: prevArticlesRef.current,
              nextEl: nextArticlesRef.current,
              disabledClass: "opacity-30 cursor-not-allowed",
            }}
            className="!overflow-visible"
          >

            
            <div className="md:hidden absolute top-1/2 left-0 right-0 transform -translate-y-1/2 flex items-center justify-between px-2 z-10 pointer-events-none">
              <button
                ref={prevArticlesRef}
                className="p-2 rounded-full w-8 h-8 flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all pointer-events-auto"
                aria-label="Previous"
              >
                <ArrowLeft className="w-4 h-4 text-gray-800" />
              </button>
              <button
                ref={nextArticlesRef}
                className="p-2 rounded-full w-8 h-8 flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all pointer-events-auto"
                aria-label="Next"
              >
                <ArrowRight className="w-4 h-4 text-gray-800" />
              </button>
            </div>
            {data.articles.map((article) => (
              <SwiperSlide key={article.id} className="!flex !justify-center" >
                <Link
                  href={`/blog/${article.slug}`}
                  onMouseEnter={() => setHoveredArticle(article.id)}
                  onMouseLeave={() => setHoveredArticle(null)}
                >
                  <div
                    className={`rounded-lg overflow-hidden w-[325px] md:w-[335px] h-[420px] sm:h-[440px] shadow-global md:h-[500px] flex flex-col transition-all duration-300 bg-[#F4F4F4] dark:bg-[#555] px-[8px] md:px-0 ${hoveredArticle === article.id ? "scale-[1.01]" : ""
                      }`}
                  >
                    {/* Image Section - Fixed Height */}
                    <div className="p-[12px] sm:p-[14px] md:p-[16px] flex-shrink-0">
                      <div className="relative w-full h-[180px] sm:h-[200px] md:h-[220px] bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden rounded-lg">
                        {article.image ? (
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className={`object-cover transition-transform duration-500 rounded-lg ${hoveredArticle === article.id
                              ? "scale-[1.01]"
                              : "scale-100"
                              }`}
                            quality={75}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-[40px] md:text-[50px] opacity-50">
                              📄
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-[12px] sm:px-[14px] md:px-[16px] pb-[12px] sm:pb-[14px] md:pb-[16px] flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-[6px] backdrop-blur-md py-[4px] rounded-md w-fit mb-[8px] flex-shrink-0  ">
                          <Image
                            loading="lazy"
                            src="/blogOPT/time.svg"
                            alt="time icon"
                            width={16}
                            height={16}
                            className="w-[16px] h-[16px] dark:hidden"
                          />
                          <Image
                            loading="lazy"
                            src="/blogOPT/timedark.svg"
                            alt="time icon"
                            width={16}
                            height={16}
                            className="w-[16px] h-[16px] hidden dark:block"
                          />
                          <span className="text-[#909090] text-[10px] md:text-[12px] font-poppins">
                            {article.readTime || "5 min"}
                          </span>
                        </div>

                        <h3 className="text-[14px] leading-[21px] font-montserrat font-semibold text-[var(--foreground)]  md:text-[20px] md:leading-[28px] md:font-poppins md:font-medium line-clamp-2 mb-2">
                          {article.title}
                        </h3>

                        <p className="text-[10px] leading-[18px] font-poppins font-normal text-[var(--foreground)]  md:text-[12px] md:leading-[19px] md:font-light line-clamp-3 mb-4">
                          {article.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-[8px] md:gap-[12px]  ">
                        <div className="relative size-7 md:size-9 rounded-full overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0">
                          {article.author?.avatar ? (
                            <Image
                              src={article.author.avatar}
                              alt={article.author.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white text-[14px] font-bold">
                              {article.author?.name?.charAt(0) || "T"}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--foreground)] font-poppins text-[12px] md:text-[14px]">
                            {article.author?.name || "Dr. Bhakti Reddy"}
                          </p>
                          <p className="text-[var(--muted)] font-poppins text-[12px] md:text-[14px]">
                            {article.date || "Jan 24, 2025"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ===== RECOMMENDED SECTION ===== */}
      {/* <section className="container-padding section-block-padding bg-[#EEEEEE] dark:bg-[var(--background)]">
        <div className="flex items-center justify-between mb-[24px] md:mb-[32px]">
          <h2 className="!text-[23px] md:!text-[32px] title  px-[8px] md:px-0">
            Recommended for you
          </h2>

          <div className="flex items-center gap-[16px]">
            <button
              ref={prevRecommendedRef}
              className="p-[8px] md:p-[12px] rounded-full w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center bg-white dark:bg-primary-700 text-gray-800 dark:text-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01]"
              aria-label="Previous"
            >
              <ArrowLeft className="w-[20px] h-[20px]" />
            </button>
            <button
              ref={nextRecommendedRef}
              className="p-[8px] md:p-[12px] rounded-full w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center bg-white dark:bg-primary-700 text-gray-800 dark:text-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01]"
              aria-label="Next"
            >
              <ArrowRight className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>

        <div className="w-full overflow-x-auto scrollbar-hide md:py-[16px] md:px-[8px]">
          <Swiper
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            speed={600}
            breakpoints={{
              640: { slidesPerView: 1.5, spaceBetween: 16 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRecommendedRef.current;
              swiper.params.navigation.nextEl = nextRecommendedRef.current;
            }}
            onInit={(swiper) => {
              swiper.navigation.destroy();
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            navigation={{
              prevEl: prevRecommendedRef.current,
              nextEl: nextRecommendedRef.current,
              disabledClass: "opacity-30 cursor-not-allowed",
            }}
            className="!overflow-visible"
          >
            {data.recommendations.map((article) => (
              <SwiperSlide key={article.id}>
                <Link
                  href={`/blog/${article.slug}`}
                  onMouseEnter={() => setHoveredArticle(`rec-${article.id}`)}
                  onMouseLeave={() => setHoveredArticle(null)}
                >
                  <div
                    className={`rounded-lg overflow-hidden h-[440px] sm:h-[460px] md:h-[520px] flex flex-col transition-all duration-300 bg-white dark:bg-[#1e1e1e] px-[8px] md:px-0 ${
                      hoveredArticle === `rec-${article.id}`
                        ? "scale-[1.01]"
                        : ""
                    }`}
                  >
                    <div className="p-[12px] sm:p-[14px] md:p-[16px] flex-shrink-0">
                      <div className="relative w-full h-[180px] sm:h-[200px] md:h-[220px] overflow-hidden rounded-lg">
                        {article.image ? (
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className={`object-cover transition-transform duration-500 rounded-lg ${
                              hoveredArticle === `rec-${article.id}`
                                ? "scale-[1.01]"
                                : "scale-100"
                            }`}
                            quality={75}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-[40px] md:text-[50px] opacity-50">
                              📄
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-[16px] md:p-[20px] md:pt-[16px] flex-1 flex flex-col justify-between">
                      <div className="">
                        <div className="w-[64px] flex items-center gap-[4px] backdrop-blur-md py-[4px] rounded-full flex-shrink-0 mb-[8px]">
                          <Image
                            loading="lazy"
                            src="/blogOPT/time.svg"
                            alt="time icon"
                            width={16}
                            height={16}
                            className="w-[16px] h-[16px] dark:hidden"
                          />
                          <Image
                            loading="lazy"
                            src="/blogOPT/timedark.svg"
                            alt="time icon"
                            width={16}
                            height={16}
                            className="w-[16px] h-[16px] hidden dark:block"
                          />
                          <span className="text-[#909090] text-[10px] md:text-[12px] font-medium">
                            {article.readTime || "5 min"}
                          </span>
                        </div>

                        <h3 className="font-mont-bold text-[var(--foreground)] text-[14px] md:text-[16px] mb-[8px] line-clamp-2">
                          {article.title}
                        </h3>

                        <p className="desc text-[var(--foreground)] line-clamp-3 mb-[16px]">
                          {article.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-[8px] md:gap-[12px]  ">
                        <div className="relative size-7 md:size-9 rounded-full overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0">
                          {article.author?.avatar ? (
                            <Image
                              src={article?.author?.avatar}
                              alt={article.author.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white text-[14px] font-bold">
                              {article.author?.name?.charAt(0) || "T"}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--foreground)] font-medium text-[12px] md:text-[14px] truncate">
                            {article?.author?.name || "Dr. Bhakti Reddy"}
                          </p>
                          <p className="text-[var(--muted)] text-[12px] md:text-[14px]">
                            {article.date || "Jan 24, 2025"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section> */}
    </main >
  );
}
