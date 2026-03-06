"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogData } from "../../data/blogData";
import { ArrowLeft } from "lucide-react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { useEffect, useRef, useState } from "react";
import { IoPause, IoPlay } from "react-icons/io5";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

export default function BlogDetail() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [cardHeight, setCardHeight] = useState(null);
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);
  const cardRefs = useRef([]);

  const checkIfPaginationNeeded = (swiper) => {
    if (swiper && swiper.slides) {
      const containerWidth = swiper.wrapperEl?.clientWidth || 0;
      let totalSlidesWidth = 0;

      swiper.slides.forEach((slide) => {
        totalSlidesWidth += slide.offsetWidth;
      });

      const needsPagination = totalSlidesWidth > containerWidth;
      setShowControls(needsPagination);
    }
  };

  const calculateMaxHeight = () => {
    if (cardRefs.current.length === 0) return;

    // Reset all heights to auto
    cardRefs.current.forEach((card) => {
      if (card) {
        card.style.height = "auto";
        card.style.minHeight = "auto";
      }
    });

    // Force reflow
    void cardRefs.current[0]?.offsetHeight;

    // Use multiple animation frames for accurate measurement
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const heights = cardRefs.current
          .filter((card) => card !== null)
          .map((card) => {
            // Get the actual rendered height including padding
            const rect = card.getBoundingClientRect();
            return rect.height;
          });

        if (heights.length > 0) {
          const maxHeight = Math.max(...heights);
          console.log("Calculated heights:", heights, "Max:", maxHeight);
          setCardHeight(maxHeight);

          // Apply the height immediately to prevent flash
          cardRefs.current.forEach((card) => {
            if (card) {
              card.style.height = `${maxHeight}px`;
              card.style.minHeight = `${maxHeight}px`;
            }
          });
        }
      });
    });
  };

  const toggleAutoplay = () => {
    if (swiperRef.current && swiperRef.current.autoplay) {
      if (isPlaying) {
        swiperRef.current.autoplay.stop();
      } else {
        swiperRef.current.autoplay.start();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: blog.title,
      text: blog.excerpt || "Check out this post!",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        alert("Sharing is not supported on this browser.");
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  const params = useParams();
  const slug = params.slug;

  const allBlogs = [
    ...blogData.blogmain,
    ...blogData.articles,
    ...blogData.topBlogs,
  ];
  const blog = allBlogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="container-padding section-block-padding text-center">
        <h1 className="title">Blog not found</h1>
        <Link
          href="/blog"
          className="text-purple-600 hover:text-purple-700 mt-4 inline-block fl4"
        >
          Back to Blogs
        </Link>
      </div>
    );
  }

  const breadObj = {
    home: "/",
    News: "/blog",
    [blog.BreadcrumbTitle]: `/blog/${blog.slug}`,
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && blog?.content?.keyAdvantages) {
      // Initial calculation with multiple delays to catch all rendering
      setTimeout(calculateMaxHeight, 100);
      setTimeout(calculateMaxHeight, 300);
      setTimeout(calculateMaxHeight, 600);

      // Recalculate on window resize
      const handleResize = () => {
        calculateMaxHeight();
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, [isMounted, blog?.content?.keyAdvantages]);

  return (
    <div className="min-h-screen bg-[var(--background)] transition-colors">
      <div className="pt-6">
        <Breadcrumb breadObj={breadObj} />
      </div>

      {/* Header */}
      <div className="container-padding mx-auto py-6 sm:py-8 lg:py-12">
        {/* Back Button */}
        <Link
          href="/blog"
          className="flex items-center gap-2 mb-6 sm:mb-8 transition-colors fl4"
        >
          <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
          <span>Back to Blogs</span>
        </Link>

        {/* Author Header */}
        <div className="flex items-center title-content-gap gap-2 justify-center flex-col">
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="fl4 text-center">{blog?.author.name}</p>
            <p className="fl4 text-center">{blog?.date}</p>
          </div>
        </div>

        <div className="flex justify-center items-center flex-col title-content-gap">
          <h1 className="fl1 mb-4 w-full sm:w-[90%] md:w-[75%] lg:w-[80%] text-center">
            {blog.title}
          </h1>

          <p className="text-center fl3 w-full md:w-[70%]">
            {blog.description}
          </p>
        </div>

        <div className="relative w-full rounded-[12px] overflow-hidden mb-3 sm:mb-4">
          <div
            className="relative w-full"
            style={{ paddingBottom: "56.25%", maxHeight: "700px" }}
          >
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-contain rounded-[10px]"
              priority
            />
          </div>
        </div>

        {/* Engagement Bar */}
        <div className="flex flex-col items-end justify-end pb-3 sm:py-4 border-b border-[var(--ebeb-gray)] mb-6 sm:mb-8 gap-4 sm:gap-0 md:pr-20 pr-4">
          <button
            className="flex flex-col items-center gap-1.5 sm:gap-2 text-[var(--muted)] hover:text-purple-600 transition-colors fl4"
            onClick={handleShare}
          >
            <img src="/forward.svg" alt="" className="size-7 md:size-10" />
            <span>Share</span>
          </button>
        </div>

        {/* Article Content */}
        <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
          {blog.content?.introduction?.map((paragraph, index) => (
            <p key={index} className="fl4 mb-4 sm:mb-6">
              {paragraph}
            </p>
          ))}
        </article>
      </div>

      {/* Key Advantages - Full Width Background */}
      {blog?.content?.keyAdvantages && (
        <div className="bg-[#FAFAFA] dark:bg-[#252525] section-block-padding transition-colors">
          <div className="container-padding mx-auto">
            <h2 className="fl1 text-center title-content-gap">
              {blog?.content?.keyAdvantages?.title}
            </h2>

            <div className="w-full relative">
              <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={10}
                slidesPerView="auto"
                centeredSlides={false}
                centerInsufficientSlides={true}
                speed={600}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                pagination={{
                  el: paginationRef.current,
                  clickable: true,
                  bulletClass:
                    "swiper-pagination-bullet hero-bullet blog-cat-dot",
                  bulletActiveClass:
                    "swiper-pagination-bullet-active hero-bullet-active",
                }}
                touchEventsTarget="container"
                simulateTouch={true}
                allowTouchMove={true}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                  checkIfPaginationNeeded(swiper);
                  if (paginationRef.current) {
                    swiper.params.pagination.el = paginationRef.current;
                    swiper.pagination.destroy();
                    swiper.pagination.init();
                    swiper.pagination.render();
                    swiper.pagination.update();
                  }

                  // Multiple delayed calculations
                  setTimeout(calculateMaxHeight, 200);
                  setTimeout(calculateMaxHeight, 500);
                }}
                onInit={(swiper) => {
                  checkIfPaginationNeeded(swiper);
                  if (paginationRef.current && isMounted) {
                    swiper.params.pagination.el = paginationRef.current;
                    swiper.pagination.destroy();
                    swiper.pagination.init();
                    swiper.pagination.render();
                    swiper.pagination.update();
                  }
                }}
                onResize={(swiper) => {
                  checkIfPaginationNeeded(swiper);
                  calculateMaxHeight();
                }}
                onSlideChange={() => {
                  // Recalculate on slide change to ensure consistency
                  calculateMaxHeight();
                }}
                className="overflow-hidden hero-swiper has-custom-pagination"
              >
                {blog?.content?.keyAdvantages?.points.map((point, index) => (
                  <SwiperSlide
                    key={index}
                    className="p-4 pr-0 "
                    style={{ 
                      width: "min(400px, 90vw)",
                      height: "auto"
                    }}
                  >
                    <div
                      ref={(el) => (cardRefs.current[index] = el)}
                      className="rounded-[10px] overflow-hidden shadow-global bg-[var(--card-bg)] border border-[#e0e0e0] dark:border-[#404040] transition-all duration-300 p-4 w-full flex flex-col"
                      style={{
                        height: cardHeight ? `${cardHeight}px` : "auto",
                        minHeight: cardHeight ? `${cardHeight}px` : "auto",
                        boxSizing: "border-box"
                      }}
                    >
                      <div className="flex-shrink-0 pb-6">
                        <p className="fl3 mb-2 md:mb-4">{point.title}</p>
                        <p className="fl5">{point.description}</p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Play/Pause + Pagination Controls */}
              {showControls && (
                <div className="w-full flex justify-center items-center">
                  <div className="flex justify-center items-center gap-0">
                    <button
                      onClick={toggleAutoplay}
                      className="play-pause-btn"
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? (
                        <IoPause className="w-4 h-4" />
                      ) : (
                        <IoPlay className="w-4 h-4" />
                      )}
                    </button>
                    <div className="h-6 items-center flex justify-center">
                      <div
                        ref={paginationRef}
                        className="custom-pagination"
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Continue Article Content */}
      <div className="mx-auto">
        {blog.content?.continuation && (
          <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none container-padding section-block-padding">
            {blog.content?.continuation?.map((paragraph, index) => (
              <p key={index} className="fl4 md:text-left mb-4 sm:mb-6">
                {paragraph}
              </p>
            ))}
          </article>
        )}
        <section className="w-full">
          <div className="flex flex-col md:flex-row items-center md:justify-between gap-8">
            <div className="bg-[#EDEDED] dark:bg-[#1a1a1a] rounded-[10px] p-8 md:p-13 flex-1">
              <h2 className="fl2">
                For more information about BRYCK Platform visit our{" "}
                <a href="/products" className="underline transition">
                  Product Page
                </a>
                {blog?.whitepaperurl && (
                  <>
                    {" "}
                    or{" "}
                    <a
                      href={blog?.whitepaperurl}
                      download
                      className="underline transition"
                    >
                      Download Whitepaper
                    </a>
                  </>
                )}
              </h2>
            </div>

            <div className="flex flex-col gap-4 border-l-2 border-[#232323] dark:border-white md:pr-14 px-6 mb-4 md:mb-0">
              <div className="fl3">
                {blog?.issource ? "Source:" : "Article Written by:"}
              </div>

              <div className="flex gap-3 items-center">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src={blog.author.avatar}
                    alt={blog.author.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="fl4">{blog.author.name}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}