'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import ArrowLeft from '../icons/ArrowLeft';
import ArrowRight from '../icons/ArrowRight';

export default function BlogContent({ data }) {
  const [hoveredArticle, setHoveredArticle] = useState(null);

  // Articles Section refs
  const prevArticlesRef = useRef(null);
  const nextArticlesRef = useRef(null);
  const swiperArticlesRef = useRef(null);

  // Recommended Section refs
  const prevRecommendedRef = useRef(null);
  const nextRecommendedRef = useRef(null);
  const swiperRecommendedRef = useRef(null);

  // Setup swiper navigation refs on mount
  useEffect(() => {
    if (swiperArticlesRef.current) {
      const swiper = swiperArticlesRef.current.swiper;
      if (swiper) {
        swiper.params.navigation.prevEl = prevArticlesRef.current;
        swiper.params.navigation.nextEl = nextArticlesRef.current;
        swiper.navigation.init();
        swiper.navigation.update();
      }
    }
  }, []);

  useEffect(() => {
    if (swiperRecommendedRef.current) {
      const swiper = swiperRecommendedRef.current.swiper;
      if (swiper) {
        swiper.params.navigation.prevEl = prevRecommendedRef.current;
        swiper.params.navigation.nextEl = nextRecommendedRef.current;
        swiper.navigation.init();
        swiper.navigation.update();
      }
    }
  }, []);

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">

      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center h-[350px] flex items-center justify-center text-white"
        style={{ backgroundImage: "url('/blogOPT/main.webp')" }}
      >
        <div className="absolute inset-0 bg-black/80"></div>
        <div className="relative text-center px-[24px]">
          <h2 className="text-[26px] md:text-[38px] font-poppins-bold mb-[16px] font-bold">
            Unlock Insights, Drive Intelligence
          </h2>
          <p className="md:w-[70%] w-full mx-auto text-gray-200 text-[14px] md:text-[20px] font-mont-bold">
            Explore deep-dive articles, case studies and perspectives on cloud-native networking, security, and cutting-edge AI.
          </p>
        </div>
      </div>

      {/* ===== ARTICLES SECTION ===== */}
      <section className="container-padding section-block-padding bg-[#EEEEEE] dark:bg-[var(--background)]">
        <div className="flex items-center justify-between mb-[24px] md:mb-[32px]">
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

        {/* Mobile Arrows */}
        <div className="flex md:hidden items-center gap-[16px] mb-[16px] relative z-10">
          <button
            ref={prevArticlesRef}
            className="p-[8px] rounded-full w-[40px] h-[40px] flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01]"
            aria-label="Previous"
          >
            <ArrowLeft className="w-[20px] h-[20px] text-gray-800 dark:text-white" />
          </button>
          <button
            ref={nextArticlesRef}
            className="p-[8px] rounded-full w-[40px] h-[40px] flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01]"
            aria-label="Next"
          >
            <ArrowRight className="w-[20px] h-[20px] text-gray-800 dark:text-white" />
          </button>
        </div>

        {/* Fixed width container with overflow */}
        <div className="w-full overflow-x-auto scrollbar-hide">
          <Swiper
            ref={swiperArticlesRef}
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            speed={600}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 12 },
              1024: { slidesPerView: 3, spaceBetween: 16 },
              1280: { slidesPerView: 4, spaceBetween: 16 },
            }}
            navigation={{
              prevEl: prevArticlesRef.current,
              nextEl: nextArticlesRef.current,
              disabledClass: "opacity-30 cursor-not-allowed",
            }}
            className="!overflow-visible"
          >
            {data.articles.map((article) => (
              <SwiperSlide key={article.id}>
                <Link
                  href={`/blog/${article.slug}`}
                  onMouseEnter={() => setHoveredArticle(article.id)}
                  onMouseLeave={() => setHoveredArticle(null)}
                >
                  <div
                    className={`rounded-lg overflow-hidden h-full flex flex-col border transition-all duration-300 ${hoveredArticle === article.id
                      ? 'shadow-2xl scale-[1.01] border-purple-500/50 bg-[var(--card)]'
                      : 'shadow-md border-[var(--ebeb-gray)] bg-white dark:bg-[#1e1e1e]'
                      }`}
                  >
                    {/* Image Section */}
                    <div className="p-[12px] sm:p-[14px] md:p-[16px]">
                      <div className="relative w-full aspect-video bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden rounded-lg">
                        {article.image ? (
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className={`object-cover transition-transform duration-500 rounded-lg ${hoveredArticle === article.id ? 'scale-[1.01]' : 'scale-100'
                              }`}
                            quality={75}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-[40px] md:text-[50px] opacity-50">📄</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="px-[12px] sm:px-[14px] md:px-[16px] pb-[12px] sm:pb-[14px] md:pb-[16px] flex-1 flex flex-col">
                      <div className="flex items-center gap-[6px] backdrop-blur-md py-[4px] rounded-md w-fit mb-[8px]">
                        <svg className="w-[16px] h-[16px] text-[#23222380]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-[#23222380] text-[10px] md:text-[12px] font-medium">
                          {article.readTime || '5 min'}
                        </span>
                      </div>

                      <h3 className="font-mont-bold text-[var(--foreground)] text-[14px] md:text-[16px] mb-[8px] line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="desc text-black dark:text-white line-clamp-3 mb-[16px] flex-1 text-[14px]">
                        {article.description}
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center gap-[8px] md:gap-[12px] mt-auto pt-[12px] md:pt-[16px] border-t border-[var(--ebeb-gray)]">
                        <div className="relative w-[28px] h-[28px] md:w-[32px] md:h-[32px] rounded-full overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0">
                          {article.author?.avatar ? (
                            <Image
                              src={article.author.avatar}
                              alt={article.author.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white text-[14px] font-bold">
                              {article.author?.name?.charAt(0) || 'T'}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--foreground)] font-medium text-[12px] md:text-[14px] truncate">
                            {article.author?.name || 'Dr. Bhakti Reddy'}
                          </p>
                          <p className="desc text-[var(--muted)] text-[12px] md:text-[14px]">
                            {article.date || 'Jan 24, 2025'}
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

      {/* ===== DIVE INTO TOP BLOGS SECTION ===== */}
      <section className="container-padding section-block-padding bg-[var(--background)]">
        {/* Header */}
        <div className="mb-[32px] text-center">
          <h2 className="title mb-[16px] ">Dive into Our Top Blogs</h2>
          <p className="md:w-[70%] w-full mx-auto text-[var(--forground)] text-[14px] md:text-[20px] font-mont-bold">
            Your go-to resource for architecture, implementation and strategy in cloud-native
            network functions and mission-critical systems.
          </p>
        </div>

        {/* Main Grid - X-Axis Aligned */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] md:gap-[32px]">
          {data.topBlogs && data.topBlogs[0] && (
            <div className="lg:col-span-2 flex flex-col h-full">
              <Link
                href={`/blog/${data.topBlogs[0].slug}`}
                className="block h-full"
                onMouseEnter={() => setHoveredArticle('featured')}
                onMouseLeave={() => setHoveredArticle(null)}
              >
                <div
                  className={`rounded-xl overflow-hidden flex flex-col border transition-all duration-300 h-full ${hoveredArticle === 'featured'
                    ? 'shadow-lg scale-[1.01] border-purple-500/50 bg-[#f3f3f3] dark:bg-[#252525]'
                    : 'shadow-md border-[#e5e5e5] dark:border-[#333333] bg-[#f3f3f3] dark:bg-[#252525]'
                    }`}
                >
                  {/* TITLE + DESCRIPTION ABOVE IMAGE */}
                  <div className="px-[16px] pt-[24px] pb-[8px] sm:px-[24px] sm:pt-[32px] sm:pb-[12px] flex flex-col">
                    <h3 className="font-mont-bold text-[var(--foreground)] text-[14px] md:text-[16px] mb-[8px] line-clamp-2">
                      {data.topBlogs[0].title}
                    </h3>
                    <p className="desc text-black dark:text-white line-clamp-3 mb-[16px] flex-1">
                      {data.topBlogs[0].description}
                    </p>
                  </div>

                  {/* IMAGE */}
                  <div className="px-[16px] sm:px-[24px] pb-[16px] flex-grow flex flex-col">
                    <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-purple-900/20 to-blue-900/20">
                      <Image
                        src={data.topBlogs[0].image}
                        alt={data.topBlogs[0].title}
                        fill
                        className={`object-cover transition-transform duration-500 rounded-xl ${hoveredArticle === 'featured' ? 'scale-[1.01]' : 'scale-100'
                          }`}
                        quality={75}
                      />
                      {/* Time Badge - Bottom Right */}
                      <div className="absolute bottom-[12px] right-[12px] sm:bottom-[16px] sm:right-[16px] flex items-center gap-[6px] bg-black/70 backdrop-blur-md px-[10px] sm:px-[12px] py-[4px] rounded-md">
                        <svg className="w-[20px] h-[20px] text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-white text-[14px] sm:text-[12px] font-medium">
                          {data.topBlogs[0].readTime || '20 min'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Author */}
                  <div className="px-[16px] sm:px-[24px] pb-[16px] pt-[12px] md:pt-[16px] border-t border-[#e5e5e5] dark:border-[#333333] mt-auto">
                    <div className="flex items-center gap-[12px]">
                      <div className="relative w-[28px] h-[28px] sm:w-[32px] sm:h-[32px] rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0 overflow-hidden">
                        {data.topBlogs[0].author?.avatar ? (
                          <Image
                            src={data.topBlogs[0].author.avatar}
                            alt={data.topBlogs[0].author.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white text-[14px] font-bold">
                            {data.topBlogs[0].author?.name?.charAt(0) || 'T'}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[var(--foreground)] font-medium text-[12px] sm:text-[14px] truncate">
                          {data.topBlogs[0].author?.name || 'Dr. Bhakti Reddy'}
                        </p>
                        <p className="desc text-[var(--muted)] text-[12px] sm:text-[14px]">
                          {data.topBlogs[0].date || 'Jan 24, 2025'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* RIGHT SIDE CARDS - Varying Layouts */}
          <div className="flex flex-col gap-[16px] md:gap-[24px]">
            {data.topBlogs?.slice(1, 4).map((blog, index) => {
              const isLastCard = index === 2;

              // Cards 1 & 2: Horizontal (Image Left + Text Right)
              if (!isLastCard) {
                return (
                  <Link
                    key={blog.id}
                    href={`/blog/${blog.slug}`}
                    className="block flex-1"
                    onMouseEnter={() => setHoveredArticle(`side-${blog.id}`)}
                    onMouseLeave={() => setHoveredArticle(null)}
                  >
                    <div
                      className={`rounded-lg overflow-hidden h-full flex border transition-all duration-300 ${hoveredArticle === `side-${blog.id}`
                        ? 'shadow-lg scale-[1.01] border-purple-500/50 bg-[#f3f3f3] dark:bg-[#252525]'
                        : 'shadow-md border-[#e5e5e5] dark:border-[#333333] bg-[#f3f3f3] dark:bg-[#252525]'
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
                              className={`object-cover transition-transform duration-500 rounded-lg ${hoveredArticle === `side-${blog.id}` ? 'scale-[1.01]' : 'scale-100'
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

                      {/* TEXT - RIGHT Side */}
                      <div className="p-[12px] sm:p-[14px] md:p-[16px] flex-1 flex flex-col">
                        {/* Title */}
                        <h4 className="font-poppins-bold text-[var(--foreground)] text-[12px] sm:text-[14px] mb-[8px] line-clamp-2">
                          {blog.title}
                        </h4>

                        {/* Description */}
                        <p className="desc text-[var(--muted)] line-clamp-2 mb-[8px] flex-1 text-[12px] sm:text-[14px]">
                          {blog.description}
                        </p>

                        {/* Meta Info */}
                        <div className="flex items-center justify-between text-[10px] sm:text-[12px] text-[var(--muted)] mt-auto pt-[8px] border-t border-[#e5e5e5] dark:border-[#333333]">
                          <span className="truncate flex-1">{blog.author?.name || 'Dr. Bhakti Reddy'}</span>
                          <div className="flex items-center gap-[4px] ml-[4px] flex-shrink-0">
                            <svg className="w-[16px] h-[16px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{blog.readTime || '20 min'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              }

              // Card 3: Vertical (Image Top + Text Below)
              return (
                <Link
                  key={blog.id}
                  href={`/blog/${blog.slug}`}
                  className="block flex-1"
                  onMouseEnter={() => setHoveredArticle(`side-${blog.id}`)}
                  onMouseLeave={() => setHoveredArticle(null)}
                >
                  <div
                    className={`rounded-lg overflow-hidden h-full flex flex-col border transition-all duration-300 ${hoveredArticle === `side-${blog.id}`
                      ? 'shadow-lg scale-[1.01] border-purple-500/50 bg-[#f3f3f3] dark:bg-[#252525]'
                      : 'shadow-md border-[#e5e5e5] dark:border-[#333333] bg-[#f3f3f3] dark:bg-[#252525]'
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
                            className={`object-cover transition-transform duration-500 rounded-lg ${hoveredArticle === `side-${blog.id}` ? 'scale-[1.01]' : 'scale-100'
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

                    {/* TEXT - BOTTOM */}
                    <div className="px-[12px] sm:px-[14px] md:px-[16px] pb-[12px] sm:pb-[14px] md:pb-[16px] flex flex-col">
                      {/* Title */}
                      <h4 className="font-poppins-bold text-[var(--foreground)] text-[12px] sm:text-[14px] mb-[8px] line-clamp-2">
                        {blog.title}
                      </h4>

                      {/* Description */}
                      <p className="desc text-[var(--muted)] line-clamp-2 mb-[8px] flex-1 text-[12px] sm:text-[14px]">
                        {blog.description}
                      </p>

                      {/* Meta Info */}
                      <div className="flex items-center justify-between text-[10px] sm:text-[12px] text-[var(--muted)] mt-auto pt-[8px] border-t border-[#e5e5e5] dark:border-[#333333]">
                        <span className="truncate flex-1">{blog.author?.name || 'Dr. Bhakti Reddy'}</span>
                        <div className="flex items-center gap-[4px] ml-[4px] flex-shrink-0">
                          <svg className="w-[16px] h-[16px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{blog.readTime || '20 min'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== RECOMMENDED SECTION ===== */}
      <section className="container-padding section-block-padding bg-[#EEEEEE] dark:bg-[var(--background)]">
        <div className="flex items-center justify-between mb-[24px] md:mb-[32px]">
          <h2 className="title">Recommended for you</h2>

          {/* Desktop Arrows */}
          <div className="hidden md:flex items-center gap-[16px]">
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

        {/* Mobile Arrows (absolute, above cards) */}
        <div className="flex md:hidden items-center justify-between gap-[16px] mb-[16px] relative z-10">
          <button
            ref={prevRecommendedRef}
            className="p-[8px] rounded-full w-[40px] h-[40px] flex items-center justify-center bg-white dark:bg-primary-700 text-gray-800 dark:text-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01]"
            aria-label="Previous"
          >
            <ArrowLeft className="w-[20px] h-[20px]" />
          </button>
          <button
            ref={nextRecommendedRef}
            className="p-[8px] rounded-full w-[40px] h-[40px] flex items-center justify-center bg-white dark:bg-primary-700 text-gray-800 dark:text-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01]"
            aria-label="Next"
          >
            <ArrowRight className="w-[20px] h-[20px]" />
          </button>
        </div>

        {/* Fixed width container with overflow */}
        <div className="w-full overflow-x-auto scrollbar-hide py-[8px] md:py-[16px] md:px-[8px]">
          <Swiper
            ref={swiperRecommendedRef}
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            speed={600}
            breakpoints={{
              640: { slidesPerView: 1.5, spaceBetween: 16 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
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
                    className={`rounded-lg overflow-hidden h-full flex flex-col border transition-all duration-300 ${hoveredArticle === `rec-${article.id}`
                      ? 'shadow-2xl scale-[1.01] border-purple-500/50 bg-[var(--card)]'
                      : 'shadow-md border-[var(--ebeb-gray)] bg-white dark:bg-[#1e1e1e]'
                      }`}
                  >
                    {/* Image Section */}
                    <div className="p-[12px] sm:p-[14px] md:p-[16px]">
                      <div className="relative w-full aspect-video bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden">
                        {article.image ? (
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className={`object-cover transition-transform duration-500 rounded-lg ${hoveredArticle === `rec-${article.id}` ? 'scale-[1.01]' : 'scale-100'
                              }`}
                            quality={75}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-[40px] md:text-[50px] opacity-50">📄</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-[16px] md:p-[20px] md:pt-0 flex-1 flex flex-col">
                      <div className="w-[64px] flex items-center gap-[4px] backdrop-blur-md py-[4px] rounded-full">
                        <span className="text-[#23222380] text-[10px] md:text-[12px] font-medium">
                          {article.readTime || '5 min'}
                        </span>
                      </div>

                      <h3 className="font-mont-bold text-[var(--foreground)] text-[14px] md:text-[16px] mb-[8px] line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="desc text-[var(--foreground)] line-clamp-3 mb-[16px] flex-1">
                        {article.description}
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center gap-[8px] md:gap-[12px] mt-auto pt-[12px] md:pt-[16px] border-t border-[var(--ebeb-gray)]">
                        <div className="relative w-[28px] h-[28px] md:w-[32px] md:h-[32px] rounded-full overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0">
                          {article.author?.avatar ? (
                            <Image
                              src={article.author.avatar}
                              alt={article.author.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white text-[14px] font-bold">
                              {article.author?.name?.charAt(0) || 'T'}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--foreground)] font-medium text-[12px] md:text-[14px] truncate">
                            {article.author?.name || 'Dr. Bhakti Reddy'}
                          </p>
                          <p className="desc text-[var(--muted)] text-[12px] md:text-[14px]">
                            {article.date || 'Jan 24, 2025'}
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
    </main>
  );
}
