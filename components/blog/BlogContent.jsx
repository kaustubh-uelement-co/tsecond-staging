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

  // Articles Section
  const prevArticlesRef = useRef(null);
  const nextArticlesRef = useRef(null);
  const swiperArticlesRef = useRef(null);

  // Recommended Section
  const prevRecommendedRef = useRef(null);
  const nextRecommendedRef = useRef(null);
  const swiperRecommendedRef = useRef(null);

  // Update navigation when refs are ready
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
        style={{
          backgroundImage: "url('/careers/head-career.svg')",
        }}
      >
        <div className="absolute inset-0 bg-black/80"></div>
        <div className="relative text-center px-6">
          <h1 className="text-[26px] md:text-[38px] font-poppins-bold font-bold">
            Your Next Career
          </h1>
          <h2 className="text-[26px] md:text-[38px] font-poppins-bold mb-2 font-bold">
            Where AI Meets Real-World Impact
          </h2>
          <p className="md:w-[70%] w-full mx-auto text-gray-200 text-sm md:text-[20px] font-poppins-bold">
            At Tsecond, you'll work at the intersection of cutting-edge
            technology & global mission-critical challenges.
          </p>
        </div>
      </div>

      {/* ===== ARTICLES SECTION ===== */}
      <section className="container-padding section-block-padding bg-[#EEEEEE] dark:bg-[#1a1a1a]">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <h2 className="title">Articles</h2>

          {/* Desktop Arrows */}
          <div className="hidden md:flex items-center gap-4">
            <button
              ref={prevArticlesRef}
              className="p-2 md:p-3 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all hover:scale-101"
              aria-label="Previous"
            >
              <ArrowLeft className="w-5 h-5 text-gray-800 dark:text-white" />
            </button>
            <button
              ref={nextArticlesRef}
              className="p-2 md:p-3 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all hover:scale-101"
              aria-label="Next"
            >
              <ArrowRight className="w-5 h-5 text-gray-800 dark:text-white" />
            </button>
          </div>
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
                        ? 'shadow-2xl scale-101 border-purple-500/50 bg-[var(--card)]'
                        : 'shadow-md border-[var(--ebeb-gray)] bg-white dark:bg-[#1e1e1e]'
                      }`}
                  >
                    {/* Image Section */}
                    <div className="p-3 sm:p-3.5 md:p-4">
                      <div className="relative w-full aspect-video bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden rounded-lg">
                        {article.image ? (
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className={`object-cover transition-transform duration-500 rounded-lg ${hoveredArticle === article.id ? 'scale-101' : 'scale-100'
                              }`}
                            quality={75}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-4xl md:text-5xl opacity-50">📄</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="px-3 sm:px-3.5 md:px-4 pb-3 sm:pb-3.5 md:pb-4 flex-1 flex flex-col">

                      <div className="flex items-center gap-1.5 backdrop-blur-md px-2 md:px-3 py-1 rounded-md w-fit mb-2">
                        <svg className="w-4 h-4 text-[#23222380]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-[#23222380] text-[10px] md:text-xs font-medium">
                          {article.readTime || '5 min'}
                        </span>
                      </div>

                      <h3 className="font-mont-bold text-[var(--foreground)] text-sm md:text-base mb-2 line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="desc text-black dark:text-white line-clamp-3 mb-4 flex-1">
                        {article.description}
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center gap-2 md:gap-3 mt-auto pt-3 md:pt-4 border-t border-[var(--ebeb-gray)]">
                        <div className="relative w-7 h-7 md:w-8 md:h-8 rounded-full overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0">
                          {article.author?.avatar ? (
                            <Image
                              src={article.author.avatar}
                              alt={article.author.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">
                              {article.author?.name?.charAt(0) || 'T'}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--foreground)] font-medium text-xs md:text-sm truncate">
                            {article.author?.name || 'Dr. Bhakti Reddy'}
                          </p>
                          <p className="desc text-[var(--muted)] text-xs md:text-sm">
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

        {/* Mobile Arrows */}
        <div className="md:hidden flex items-center justify-between mt-4 gap-4">
          <button
            ref={prevArticlesRef}
            className="p-2 rounded-full w-10 h-10 flex items-center justify-center bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all hover:scale-101"
            aria-label="Previous"
          >
            <ArrowLeft className="w-5 h-5 text-gray-800 dark:text-white" />
          </button>
          <button
            ref={nextArticlesRef}
            className="p-2 rounded-full w-10 h-10 flex items-center justify-center bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all hover:scale-101"
            aria-label="Next"
          >
            <ArrowRight className="w-5 h-5 text-gray-800 dark:text-white" />
          </button>
        </div>
      </section>

      {/* ===== DIVE INTO TOP BLOGS SECTION ===== */}
      <section className="container-padding section-block-padding">
        {/* Header */}
        <div className="mb-8 md:mb-12 text-center">
          <h2 className="title mb-3 md:mb-4">Dive into Our Top Blogs</h2>
          <p className="desc text-[var(--muted)]">
            Your go-to resource for architecture, implementation and strategy in cloud-native
            network functions and mission-critical systems.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Featured Large Blog - Left (2 columns) */}
          {data.topBlogs && data.topBlogs && (
            <div className="lg:col-span-2">
              <Link
                href={`/blog/${data.topBlogs.slug}`}
                className="block"
                onMouseEnter={() => setHoveredArticle('featured')}
                onMouseLeave={() => setHoveredArticle(null)}
              >
                <div
                  className={`rounded-lg overflow-hidden h-full flex flex-col border transition-all duration-300 ${hoveredArticle === 'featured'
                    ? 'shadow-2xl border-purple-500/50 bg-[var(--card)]'
                    : 'shadow-md border-[var(--ebeb-gray)] bg-white dark:bg-[#1e1e1e]'
                    }`}
                >
                  {/* Image - Optimized */}
                  <div className="relative w-full aspect-video bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden">
                    {data.topBlogs.image ? (
                      <Image
                        src={data.topBlogs.image}
                        alt={data.topBlogs.title}
                        fill
                        className={`object-cover transition-transform duration-500 ${hoveredArticle === 'featured' ? 'scale-101' : 'scale-100'
                          }`}
                        quality={75}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-5xl md:text-6xl opacity-50">🚀</div>
                      </div>
                    )}

                    {/* Tags - Responsive positioning */}
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex gap-2 flex-wrap">
                      {data.topBlogs.tags?.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 sm:px-3 sm:py-1.5 bg-black/70 backdrop-blur-md text-white text-[9px] sm:text-xs font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content - Optimized padding */}
                  <div className="p-4 sm:p-5 md:p-6 flex-1 flex flex-col">
                    {/* Title */}
                    <h3 className="font-poppins-bold text-[var(--foreground)] text-base sm:text-lg md:text-xl mb-2 md:mb-3 line-clamp-2">
                      {data.topBlogs.title}
                    </h3>

                    {/* Description */}
                    <p className="desc text-[var(--muted)] line-clamp-3 mb-3 md:mb-4 flex-1 text-xs sm:text-sm">
                      {data.topBlogs.description}
                    </p>

                    {/* Author & Meta - Optimized spacing */}
                    <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-[var(--ebeb-gray)]">
                      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                        <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0 overflow-hidden">
                          {data.topBlogs.author?.avatar ? (
                            <Image
                              src={data.topBlogs.author.avatar}
                              alt={data.topBlogs.author.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">
                              {data.topBlogs.author?.name?.charAt(0) || 'T'}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--foreground)] font-medium text-xs sm:text-sm truncate">
                            {data.topBlogs.author?.name || 'Dr. Bhakti Reddy'}
                          </p>
                          <p className="desc text-[var(--muted)] text-[9px] sm:text-xs">
                            {data.topBlogs.date || 'Jan 24, 2025'}
                          </p>
                        </div>
                      </div>

                      {/* Read Time */}
                      <span className="text-xs sm:text-sm text-[var(--muted)] ml-2 flex-shrink-0">
                        {data.topBlogs.readTime || '20 min'}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Side Blogs - Right (1 column) */}
          <div className="flex flex-col gap-4 md:gap-5 lg:gap-4">
            {data.topBlogs?.slice(1, 4).map((blog) => (
              <Link
                key={blog.id}
                href={`/blog/${blog.slug}`}
                className="block flex-1"
                onMouseEnter={() => setHoveredArticle(`side-${blog.id}`)}
                onMouseLeave={() => setHoveredArticle(null)}
              >
                <div
                  className={`rounded-lg overflow-hidden h-full flex border transition-all duration-300 ${hoveredArticle === `side-${blog.id}`
                    ? 'shadow-xl border-purple-500/50 bg-[var(--card)]'
                    : 'shadow-md border-[var(--ebeb-gray)] bg-white dark:bg-[#1e1e1e]'
                    }`}
                >
                  {/* Image - Optimized size */}
                  <div className="relative w-24 sm:w-28 md:w-32 flex-shrink-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden rounded-l-lg">
                    {blog.image ? (
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className={`object-cover transition-transform duration-500 ${hoveredArticle === `side-${blog.id}` ? 'scale-101' : 'scale-100'
                          }`}
                        quality={75}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl opacity-50">
                        📝
                      </div>
                    )}

                    {/* Tags - Positioned on image */}
                    <div className="absolute top-1.5 left-1.5 flex gap-1">
                      {blog.tags?.slice(0, 1).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.5 bg-black/70 backdrop-blur-md text-white text-[7px] sm:text-[8px] font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content - Optimized padding */}
                  <div className="p-2.5 sm:p-3 md:p-4 flex-1 flex flex-col min-w-0">
                    {/* Title */}
                    <h4 className="font-poppins-bold text-[var(--foreground)] text-xs sm:text-sm mb-1 sm:mb-1.5 line-clamp-2">
                      {blog.title}
                    </h4>

                    {/* Description */}
                    <p className="desc text-[var(--muted)] line-clamp-1 sm:line-clamp-2 mb-2 flex-1 text-[9px] sm:text-xs">
                      {blog.description}
                    </p>

                    {/* Meta Info - Optimized */}
                    <div className="flex items-center justify-between text-[8px] sm:text-[9px] text-[var(--muted)] mt-auto pt-1.5 border-t border-[var(--ebeb-gray)] gap-1">
                      <span className="truncate flex-1">{blog.author?.name || 'Dr. Bhakti Reddy'}</span>
                      <span className="flex-shrink-0">{blog.readTime || '20 min'}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RECOMMENDED SECTION ===== */}
      <section className="container-padding section-block-padding bg-[#EEEEEE] dark:bg-[#1a1a1a]">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <h2 className="title">Recommended for you</h2>

          {/* Desktop Arrows */}
          <div className="hidden md:flex items-center gap-4">
            <button
              ref={prevRecommendedRef}
              className="p-2 md:p-3 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all hover:scale-101"
              aria-label="Previous"
            >
              <ArrowLeft className="w-5 h-5 text-gray-800 dark:text-white" />
            </button>
            <button
              ref={nextRecommendedRef}
              className="p-2 md:p-3 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all hover:scale-101"
              aria-label="Next"
            >
              <ArrowRight className="w-5 h-5 text-gray-800 dark:text-white" />
            </button>
          </div>
        </div>

        {/* Fixed width container with overflow */}
        <div className="w-full overflow-x-auto scrollbar-hide py-2 md:py-4 md:px-2">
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
                      ? 'shadow-2xl scale-101 border-purple-500/50 bg-[var(--card)]'
                      : 'shadow-md border-[var(--ebeb-gray)] bg-white dark:bg-[#1e1e1e]'
                      }`}
                  >
                    {/* Image Section */}
                    <div className="p-3 sm:p-3.5 md:p-4">
                      <div className="relative w-full aspect-video bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden">
                        {article.image ? (
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className={`object-cover transition-transform duration-500 rounded-lg ${hoveredArticle === `rec-${article.id}` ? 'scale-101' : 'scale-100'
                              }`}
                            quality={75}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-4xl md:text-5xl opacity-50">📄</div>
                          </div>
                        )}

                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-4 md:p-5 md:pt-0 flex-1 flex flex-col">

                      <div className="w-16 flex items-center gap-1 backdrop-blur-md px-2 md:px-3 py-1 rounded-full">
                        <span className="text-[#23222380] text-[10px] md:text-xs font-medium">
                          {article.readTime || '5 min'}
                        </span>
                      </div>

                      <h3 className="font-mont-bold text-[var(--foreground)] text-sm md:text-base mb-2 line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="desc text-black line-clamp-3 mb-4 flex-1">
                        {article.description}
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center gap-2 md:gap-3 mt-auto pt-3 md:pt-4 border-t border-[var(--ebeb-gray)]">
                        <div className="relative w-7 h-7 md:w-8 md:h-8 rounded-full overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0">
                          {article.author?.avatar ? (
                            <Image
                              src={article.author.avatar}
                              alt={article.author.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">
                              {article.author?.name?.charAt(0) || 'T'}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--foreground)] font-medium text-xs md:text-sm truncate">
                            {article.author?.name || 'Dr. Bhakti Reddy'}
                          </p>
                          <p className="desc text-[var(--muted)]">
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

        {/* Mobile Arrows */}
        <div className="md:hidden flex items-center justify-between mt-4 gap-4">
          <button
            ref={prevRecommendedRef}
            className="p-2 rounded-full w-10 h-10 flex items-center justify-center bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all hover:scale-101"
            aria-label="Previous"
          >
            <ArrowLeft className="w-5 h-5 text-gray-800 dark:text-white" />
          </button>
          <button
            ref={nextRecommendedRef}
            className="p-2 rounded-full w-10 h-10 flex items-center justify-center bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all hover:scale-101"
            aria-label="Next"
          >
            <ArrowRight className="w-5 h-5 text-gray-800 dark:text-white" />
          </button>
        </div>
      </section>
    </main>
  );
}
