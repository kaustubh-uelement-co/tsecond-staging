'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ArrowLeft from '../icons/ArrowLeft';
import ArrowRight from '../icons/ArrowRight';

export default function BlogContent({ data }) {
  const [showLeftArrowCategories, setShowLeftArrowCategories] = useState(false);
  const [showRightArrowCategories, setShowRightArrowCategories] = useState(true);
  const [showLeftArrowRecommended, setShowLeftArrowRecommended] = useState(false);
  const [showRightArrowRecommended, setShowRightArrowRecommended] = useState(true);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [hoveredArticle, setHoveredArticle] = useState(null);

  const scrollCategoriesRef = useRef(null);
  const scrollRecommendedRef = useRef(null);

  const checkCategoriesArrows = () => {
    if (scrollCategoriesRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollCategoriesRef.current;
      setShowLeftArrowCategories(scrollLeft > 0);
      setShowRightArrowCategories(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const checkRecommendedArrows = () => {
    if (scrollRecommendedRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRecommendedRef.current;
      setShowLeftArrowRecommended(scrollLeft > 0);
      setShowRightArrowRecommended(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkCategoriesArrows();
    checkRecommendedArrows();
    const handleResize = () => {
      checkCategoriesArrows();
      checkRecommendedArrows();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollContainer = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = 300;
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(() => {
        if (ref === scrollCategoriesRef) checkCategoriesArrows();
        if (ref === scrollRecommendedRef) checkRecommendedArrows();
      }, 300);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
      
      <section className="container-padding section-gap mt-0">
        <div className="mb-6 md:mb-8">
          <h3 className="title text-[var(--foreground)] text-2xl md:text-3xl font-mont-bold">
            Top Categories
          </h3>
        </div>

        <div className="relative group">
          {/* Left Arrow */}
          {showLeftArrowCategories && (
            <button
              onClick={() => scrollContainer(scrollCategoriesRef, 'left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white dark:bg-gray-800 rounded-full p-2 md:p-3 shadow-lg hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          )}

          {/* Categories Container */}
          <div
            ref={scrollCategoriesRef}
            onScroll={checkCategoriesArrows}
            className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-2 "
          >
            {data.categories.map((category) => (
              <Link
                key={category.id}
                href={`/blog/category/${category.slug}`}
                className="flex-shrink-0"
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <div
                  className={` flex rounded-lg p-2 md:p-3 min-w-[250px] md:min-w-[350px] border transition-all duration-300 ${
                    hoveredCategory === category.id
                      ? 'border-purple-500/50 shadow-lg bg-[var(--card)] scale-105 '
                      : 'border-[var(--ebeb-gray)] bg-[#EEEEEE] dark:bg-[#1e1e1e] shadow-md'
                  }`}
                >
                  <div className="relative w-13 h-13 md:w-16 md:h-16 mr-4 ">
                    <Image
                      src={category.icon}
                      alt={category.name}
                      fill
                      className="object-contain rounded-lg"
                    />
                  </div>
                  <div>
                    <h4 className="font-mont-bold text-[var(--foreground)] text-sm md:text-base mb-1 md:mb-2">
                    {category.name}
                  </h4>
                  <p className="text-[var(--muted)] text-xs md:text-sm">
                    {category.count} Articles
                  </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Right Arrow */}
          {showRightArrowCategories && (
            <button
              onClick={() => scrollContainer(scrollCategoriesRef, 'right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white dark:bg-gray-800 rounded-full p-2 md:p-3 shadow-lg hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          )}
        </div>
      </section>

      
      <section className="container-padding section-gap bg-[#EEEEEE]">
        <div className="mb-8 md:mb-12">
          <h2 className="title text-[var(--foreground)] text-2xl md:text-3xl font-mont-bold">Articles</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-6">
          {data.articles.map((article) => (
            <Link
              key={article.id}
              href={`/blog/${article.slug}`}
              className="flex-shrink-0"
              onMouseEnter={() => setHoveredArticle(article.id)}
              onMouseLeave={() => setHoveredArticle(null)}
            >
              <div
                className={`rounded-lg overflow-hidden h-full flex flex-col border transition-all duration-300 ${
                  hoveredArticle === article.id
                    ? 'shadow-2xl scale-105 border-purple-500/50 bg-[var(--card)]'
                    : 'shadow-md border-[var(--ebeb-gray)] bg-white dark:bg-[#1e1e1e]'
                }`}
              >
                {/* Image Section */}
                <div className="relative w-full aspect-video bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden">
                  {article.image ? (
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className={`object-cover transition-transform duration-500 ${
                        hoveredArticle === article.id ? 'scale-110' : 'scale-100'
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl md:text-5xl mb-2 opacity-50">📄</div>
                        <p className="text-xs text-[var(--muted)]">TSecond</p>
                      </div>
                    </div>
                  )}

                  {/* Tags Overlay */}
                  <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                    {article.tags?.slice(0, 2).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 md:px-3 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] md:text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Read Time Badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 md:px-3 py-1 rounded-full">
                    <svg
                      className="w-3 h-3 md:w-4 md:h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="text-white text-[10px] md:text-xs font-medium">
                      {article.readTime || '5 min'}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-4 md:p-5 flex-1 flex flex-col">
                  <h3 className="font-poppins-bold text-[var(--foreground)] text-sm md:text-base lg:text-lg mb-2 md:mb-3 line-clamp-2 transition-colors duration-300">
                    {article.title}
                  </h3>

                  <p className="desc text-[var(--muted)] line-clamp-3 mb-4 flex-1 text-xs md:text-sm">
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
                        <div className="w-full h-full flex items-center justify-center text-white text-xs md:text-sm font-bold">
                          {article.author?.name?.charAt(0) || 'T'}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[var(--foreground)] font-medium text-xs md:text-sm truncate">
                        {article.author?.name || 'Dr. Bhakti Reddy'}
                      </p>
                      <p className="text-[var(--muted)] text-[10px] md:text-xs">
                        {article.date || 'Jan 24, 2025'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== DIVE INTO TOP BLOGS SECTION ===== */}
      <section className="container-padding section-gap">
        <div className="mb-8 md:mb-12 text-center">
          <h2 className="title text-[var(--foreground)] mb-3 md:mb-4">
            Dive into Our Top Blogs
          </h2>
          <p className="desc text-[var(--muted)] max-w-3xl mx-auto">
            Your go-to resource for architecture, implementation and strategy in cloud-native
            network functions and mission-critical systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Featured Large Blog */}
          {data.topBlogs && data.topBlogs[0] && (
            <div className="lg:col-span-2">
              <Link
                href={`/blog/${data.topBlogs[0].slug}`}
                className="block"
                onMouseEnter={() => setHoveredArticle('featured')}
                onMouseLeave={() => setHoveredArticle(null)}
              >
                <div
                  className={`rounded-lg overflow-hidden h-full flex flex-col border transition-all duration-300 ${
                    hoveredArticle === 'featured'
                      ? 'shadow-2xl border-purple-500/50 bg-[var(--card)]'
                      : 'shadow-md border-[var(--ebeb-gray)] bg-white dark:bg-[#1e1e1e]'
                  }`}
                >
                  {/* Image */}
                  <div className="relative w-full aspect-video md:aspect-[16/10] bg-gradient-to-br from-purple-900/20 to-blue-900/20">
                    {data.topBlogs[0].image ? (
                      <Image
                        src={data.topBlogs[0].image}
                        alt={data.topBlogs[0].title}
                        fill
                        className={`object-cover transition-transform duration-500 ${
                          hoveredArticle === 'featured' ? 'scale-110' : 'scale-100'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-6xl md:text-7xl opacity-50">🚀</div>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      {data.topBlogs[0].tags?.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-black/70 backdrop-blur-md text-white text-xs md:text-sm font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 md:p-6 lg:p-8 flex-1 flex flex-col">
                    <h3 className="font-poppins-bold text-[var(--foreground)] text-lg md:text-xl lg:text-2xl mb-3 md:mb-4 line-clamp-2">
                      {data.topBlogs[0].title}
                    </h3>

                    <p className="desc text-[var(--muted)] line-clamp-3 mb-4 md:mb-6 flex-1">
                      {data.topBlogs[0].description}
                    </p>

                    {/* Author & Date */}
                    <div className="flex items-center justify-between pt-4 border-t border-[var(--ebeb-gray)]">
                      <div className="flex items-center gap-3">
                        <div className="relative w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold">
                          {data.topBlogs[0].author?.avatar ? (
                            <Image
                              src={data.topBlogs[0].author.avatar}
                              alt={data.topBlogs[0].author.name}
                              fill
                              className="object-cover rounded-full"
                            />
                          ) : (
                            data.topBlogs[0].author?.name?.charAt(0) || 'T'
                          )}
                        </div>
                        <div>
                          <p className="text-[var(--foreground)] font-medium text-sm md:text-base">
                            {data.topBlogs[0].author?.name || 'Dr. Bhakti Reddy'}
                          </p>
                          <p className="text-[var(--muted)] text-xs md:text-sm">
                            {data.topBlogs[0].date || 'Jan 24, 2025'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-[var(--muted)]">
                        <svg
                          className="w-4 h-4 md:w-5 md:h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span className="text-xs md:text-sm">
                          {data.topBlogs[0].readTime || '20 min'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Side Blogs */}
          <div className="flex flex-col gap-4 md:gap-6">
            {data.topBlogs?.slice(1, 4).map((blog) => (
              <Link
                key={blog.id}
                href={`/blog/${blog.slug}`}
                className="block"
                onMouseEnter={() => setHoveredArticle(`side-${blog.id}`)}
                onMouseLeave={() => setHoveredArticle(null)}
              >
                <div
                  className={`rounded-lg overflow-hidden flex h-full border transition-all duration-300 ${
                    hoveredArticle === `side-${blog.id}`
                      ? 'shadow-xl scale-105 border-purple-500/50 bg-[var(--card)]'
                      : 'shadow-md border-[var(--ebeb-gray)] bg-white dark:bg-[#1e1e1e]'
                  }`}
                >
                  {/* Image */}
                  <div className="relative w-32 sm:w-40 md:w-48 flex-shrink-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20">
                    {blog.image ? (
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className={`object-cover transition-transform duration-500 ${
                          hoveredArticle === `side-${blog.id}` ? 'scale-110' : 'scale-100'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl opacity-50">
                        📝
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4 md:p-5 flex-1 flex flex-col">
                    <h4 className="font-poppins-bold text-[var(--foreground)] text-sm md:text-base mb-2 line-clamp-2">
                      {blog.title}
                    </h4>

                    <p className="desc text-[var(--muted)] text-xs md:text-sm line-clamp-2 mb-3 flex-1">
                      {blog.description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between text-xs text-[var(--muted)] mt-auto">
                      <span className="truncate">{blog.author?.name || 'Dr. Bhakti Reddy'}</span>
                      <span className="flex items-center gap-1 ml-2">
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {blog.readTime || '20 min'}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RECOMMENDED SECTION ===== */}
      <section className="container-padding section-gap pb-20">
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <h2 className="sub-title text-[var(--foreground)]">Recommended for you</h2>

          {/* Desktop Arrow Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scrollContainer(scrollRecommendedRef, 'left')}
              disabled={!showLeftArrowRecommended}
              className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110"
              aria-label="Previous"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollContainer(scrollRecommendedRef, 'right')}
              disabled={!showRightArrowRecommended}
              className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110"
              aria-label="Next"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Container */}
        <div className="relative group">
          {/* Mobile Left Arrow */}
          {showLeftArrowRecommended && (
            <button
              onClick={() => scrollContainer(scrollRecommendedRef, 'left')}
              className="md:hidden absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}

          <div
            ref={scrollRecommendedRef}
            onScroll={checkRecommendedArrows}
            className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-2"
          >
            {data.recommendations.map((article) => (
              <Link
                key={article.id}
                href={`/blog/${article.slug}`}
                className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[340px] lg:w-[360px]"
                onMouseEnter={() => setHoveredArticle(`rec-${article.id}`)}
                onMouseLeave={() => setHoveredArticle(null)}
              >
                <div
                  className={`rounded-lg overflow-hidden h-full flex flex-col border transition-all duration-300 ${
                    hoveredArticle === `rec-${article.id}`
                      ? 'shadow-2xl scale-105 border-purple-500/50 bg-[var(--card)]'
                      : 'shadow-md border-[var(--ebeb-gray)] bg-white dark:bg-[#1e1e1e]'
                  }`}
                >
                  {/* Image Section */}
                  <div className="relative w-full aspect-video bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden">
                    {article.image ? (
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className={`object-cover transition-transform duration-500 ${
                          hoveredArticle === `rec-${article.id}` ? 'scale-110' : 'scale-100'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-4xl md:text-5xl mb-2 opacity-50">📄</div>
                          <p className="text-xs text-[var(--muted)]">TSecond</p>
                        </div>
                      </div>
                    )}

                    {/* Tags Overlay */}
                    <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                      {article.tags?.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 md:px-3 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] md:text-xs font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Read Time Badge */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 md:px-3 py-1 rounded-full">
                      <svg
                        className="w-3 h-3 md:w-4 md:h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-white text-[10px] md:text-xs font-medium">
                        {article.readTime || '5 min'}
                      </span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-4 md:p-5 flex-1 flex flex-col">
                    <h3 className="font-poppins-bold text-[var(--foreground)] text-sm md:text-base lg:text-lg mb-2 md:mb-3 line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="desc text-[var(--muted)] line-clamp-3 mb-4 flex-1 text-xs md:text-sm">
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
                          <div className="w-full h-full flex items-center justify-center text-white text-xs md:text-sm font-bold">
                            {article.author?.name?.charAt(0) || 'T'}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[var(--foreground)] font-medium text-xs md:text-sm truncate">
                          {article.author?.name || 'Dr. Bhakti Reddy'}
                        </p>
                        <p className="text-[var(--muted)] text-[10px] md:text-xs">
                          {article.date || 'Jan 24, 2025'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile Right Arrow */}
          {showRightArrowRecommended && (
            <button
              onClick={() => scrollContainer(scrollRecommendedRef, 'right')}
              className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
