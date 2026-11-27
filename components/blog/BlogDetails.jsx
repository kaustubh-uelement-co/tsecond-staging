"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogData } from "../../data/blogData";
import { ArrowLeft } from "lucide-react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { useEffect, useMemo, useRef, useState } from "react";
import { IoPause, IoPlay } from "react-icons/io5";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

function StatCard({ value, label }) {
  return (
    <div className="rounded-[12px] border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-md p-5 md:p-6 shadow-sm">
      <div className="fl1 mb-2 text-left">{value}</div>
      <p className="fl4 text-left leading-snug">{label}</p>
    </div>
  );
}

function SectionCard({ title, children }) {
  return (
    <section className="container-padding section-block-padding">
      <div className="rounded-[14px] border border-black/10 dark:border-white/10 bg-[var(--card-bg)] shadow-global p-5 md:p-8">
        {title ? <h2 className="fl2 mb-5 md:mb-6">{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}

function MetricGrid({ title, items }) {
  return (
    <SectionCard title={title}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="rounded-[12px] border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 md:p-5"
          >
            <div className="grid gap-3 md:grid-cols-[180px_1fr]">
              <div>
                <p className="fl3 mb-2">{item.left}</p>
                <p className="fl4 whitespace-pre-line">{item.foot}</p>
              </div>
              <div>
                <p className="fl4 whitespace-pre-line font-mono">
                  {item.right}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function CalculatorSection({ title, description, defaultThroughput = 12 }) {
  const [throughput, setThroughput] = useState(defaultThroughput);
  const stdHours = useMemo(() => 128 / throughput, [throughput]);
  const bryckHours = useMemo(() => 16 / throughput, [throughput]);
  const savedHours = stdHours - bryckHours;
  const reduction = useMemo(
    () => ((1 - bryckHours / stdHours) * 100).toFixed(0),
    [stdHours, bryckHours],
  );

  return (
    <SectionCard title={title}>
      <p className="fl4 mb-6">{description}</p>
      <div className="rounded-[12px] border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 md:p-5">
        <label className="block fl4 mb-3">
          Rebuild throughput (GB/s){" "}
          <span className="font-semibold">{throughput.toFixed(1)} GB/s</span>
        </label>
        <input
          type="range"
          min="1"
          max="24"
          step="0.1"
          value={throughput}
          onChange={(e) => setThroughput(parseFloat(e.target.value))}
          className="w-full accent-[var(--foreground)]"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="rounded-[12px] border border-black/10 dark:border-white/10 p-4">
            <p className="fl3 mb-1">Standard 128 TB rebuild</p>
            <p className="fl2">
              {stdHours >= 1
                ? `${Math.round(stdHours)}h ${Math.round((stdHours % 1) * 60)}m`
                : `${Math.round(stdHours * 60)}m`}
            </p>
          </div>
          <div className="rounded-[12px] border border-black/10 dark:border-white/10 p-4">
            <p className="fl3 mb-1">BRYCK BLOCK 16 TB rebuild</p>
            <p className="fl2">
              {bryckHours >= 1
                ? `${Math.round(bryckHours)}h ${Math.round((bryckHours % 1) * 60)}m`
                : `${Math.round(bryckHours * 60)}m`}
            </p>
          </div>
          <div className="rounded-[12px] border border-black/10 dark:border-white/10 p-4">
            <p className="fl3 mb-1">Hours of vulnerability avoided</p>
            <p className="fl2">
              {savedHours >= 1
                ? `${Math.round(savedHours)}h ${Math.round((savedHours % 1) * 60)}m`
                : `${Math.round(savedHours * 60)}m`}
            </p>
            <p className="fl4 mt-2">
              {reduction}% reduction in double-fault exposure
            </p>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function RiskSection({ title, intro, blocks }) {
  return (
    <SectionCard title={title}>
      <p className="fl4 mb-6">{intro}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {blocks.map((block, idx) => (
          <div
            key={idx}
            className="rounded-[12px] border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 p-5"
          >
            <p className="fl4 mb-1">{block.label}</p>
            <p className="fl2 mb-2">{block.value}</p>
            <p className="fl5">{block.note}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function TimelineSection({ title, events }) {
  return (
    <SectionCard title={title}>
      <div className="space-y-4">
        {events.map((event, idx) => (
          <div
            key={idx}
            className="grid gap-3 md:grid-cols-[220px_1fr] rounded-[12px] border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 md:p-5"
          >
            <div className="fl3">{event.time}</div>
            <div className="fl4">{event.text}</div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function ComparisonSection({ title, description, items }) {
  return (
    <SectionCard title={title}>
      <p className="fl4 mb-6">{description}</p>
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="rounded-[12px] border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 md:p-5"
          >
            <p className="fl3 mb-4">{item.label}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-[10px] bg-black/5 dark:bg-white/5 p-4">
                <p className="fl4 mb-1">Standard</p>
                <p className="fl3">{item.standard}</p>
              </div>
              <div className="rounded-[10px] bg-black/5 dark:bg-white/5 p-4">
                <p className="fl4 mb-1">BRYCK BLOCK</p>
                <p className="fl3">{item.bryck}</p>
              </div>
            </div>
            <p className="fl5 mt-3">{item.note}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function TextSection({ title, paragraphs }) {
  return (
    <SectionCard title={title}>
      <div className="space-y-4">
        {paragraphs.map((p, idx) => (
          <p key={idx} className="fl4">
            {p}
          </p>
        ))}
      </div>
    </SectionCard>
  );
}

function TcoSection({ title, cards }) {
  return (
    <SectionCard title={title}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="rounded-[12px] border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 p-5"
          >
            <p className="fl1 mb-2">{card.value}</p>
            <p className="fl4">{card.label}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function SummarySection({ title, text, footer }) {
  return (
    <SectionCard title={title}>
      <p className="fl4 mb-6">{text}</p>
      <div className="rounded-[12px] border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-4 md:p-5">
        <p className="fl4">{footer}</p>
      </div>
    </SectionCard>
  );
}

export default function BlogDetail() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [cardHeight, setCardHeight] = useState(null);
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);
  const cardRefs = useRef([]);
  const params = useParams();
  const slug = params.slug;
  const allBlogs = [
    ...blogData.blogmain,
    ...blogData.articles,
    ...blogData.topBlogs,
  ];
  const blog = allBlogs.find((b) => b.slug === slug);

  const checkIfPaginationNeeded = (swiper) => {
    if (swiper && swiper.slides) {
      const containerWidth = swiper.wrapperEl?.clientWidth || 0;
      let totalSlidesWidth = 0;
      swiper.slides.forEach((slide) => {
        totalSlidesWidth += slide.offsetWidth;
      });
      setShowControls(totalSlidesWidth > containerWidth);
    }
  };

  const calculateMaxHeight = () => {
    if (cardRefs.current.length === 0) return;
    cardRefs.current.forEach((card) => {
      if (card) {
        card.style.height = "auto";
        card.style.minHeight = "auto";
      }
    });
    void cardRefs.current[0]?.offsetHeight;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const heights = cardRefs.current
          .filter(Boolean)
          .map((card) => card.getBoundingClientRect().height);
        if (heights.length > 0) {
          const maxHeight = Math.max(...heights);
          setCardHeight(maxHeight);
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
      if (isPlaying) swiperRef.current.autoplay.stop();
      else swiperRef.current.autoplay.start();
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
      if (navigator.share) await navigator.share(shareData);
      else alert("Sharing is not supported on this browser.");
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  const breadObj = {
    home: "/",
    News: "/blog",
    [blog?.BreadcrumbTitle]: `/blog/${blog?.slug}`,
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);
  useEffect(() => {
    if (isMounted && blog?.content?.keyAdvantages) {
      setTimeout(calculateMaxHeight, 100);
      setTimeout(calculateMaxHeight, 300);
      setTimeout(calculateMaxHeight, 600);
      const handleResize = () => calculateMaxHeight();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, [isMounted, blog?.content?.keyAdvantages]);

  if (!blog)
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

  const sections = blog.content?.sections || [];
  const articleBlocks = blog.content?.articleBlocks || [];

  return (
    <div className="min-h-screen bg-[var(--background)] transition-colors">
      <div className="pt-6">
        <Breadcrumb breadObj={breadObj} />
      </div>
      <div className="container-padding mx-auto py-6 sm:py-8 lg:py-12">
        <Link
          href="/blog"
          className="flex items-center gap-2 mb-6 sm:mb-8 transition-colors fl4"
        >
          <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
          <span>Back to Blogs</span>
        </Link>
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
        <div className="flex flex-col items-end justify-end pb-3 sm:py-4 border-b border-[var(--ebeb-gray)] mb-6 sm:mb-8 gap-4 sm:gap-0 md:pr-20 pr-4">
          <button
            className="flex flex-col items-center gap-1.5 sm:gap-2 text-[var(--muted)] hover:text-purple-600 transition-colors fl4"
            onClick={handleShare}
          >
            <img src="/forward.svg" alt="" className="size-7 md:size-10" />
            <span>Share</span>
          </button>
        </div>
        <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
          {blog.content?.introduction?.map((paragraph, index) => (
            <p
              key={index}
              className="fl4 mb-4 sm:mb-6"
              dangerouslySetInnerHTML={{ __html: paragraph }}
            />
          ))}
        </article>
      </div>

      {blog?.images?.length > 0 && (
        <div className="container-padding mx-auto">
          <div className="my-10 md:my-14 space-y-10 md:space-y-14">
            {blog.images.map((img, index) => (
              <div key={index} className="space-y-6 md:space-y-8">
                {index === 0 && (
                  <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
                    <p className="fl4 mb-4 sm:mb-6">
                      The architecture below shows how the controller sees the
                      device as multiple independent namespaces rather than a
                      single monolithic block.
                    </p>
                  </article>
                )}
                <div className="relative w-full rounded-[12px] overflow-hidden bg-[#f3f3f3] dark:bg-[#222]">
                  <div className="relative w-full aspect-[16/9]">
                    <Image
                      src={img.src}
                      alt={img.alt || blog.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                {index === 0 && (
                  <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
                    <p className="fl4 mb-4 sm:mb-6">
                      Each namespace reduces rebuild blast radius, so even a
                      single failure event does not force the full capacity of
                      the enclosure back through recovery.
                    </p>
                  </article>
                )}
                {index === 1 && (
                  <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
                    <p className="fl4 mb-4 sm:mb-6">
                      That smaller recovery window is the core of the resilience
                      gain, because it shortens exposure time and reduces the
                      chance of a second failure during rebuild.
                    </p>
                  </article>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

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
                  calculateMaxHeight();
                }}
                className="overflow-hidden hero-swiper has-custom-pagination"
              >
                {blog?.content?.keyAdvantages?.points.map((point, index) => (
                  <SwiperSlide
                    key={index}
                    className="p-4 pr-0"
                    style={{ width: "min(400px, 90vw)", height: "auto" }}
                  >
                    <div
                      ref={(el) => (cardRefs.current[index] = el)}
                      className="rounded-[10px] overflow-hidden shadow-global bg-[var(--card-bg)] border border-[#e0e0e0] dark:border-[#404040] transition-all duration-300 p-4 w-full flex flex-col"
                      style={{
                        height: cardHeight ? `${cardHeight}px` : "auto",
                        minHeight: cardHeight ? `${cardHeight}px` : "auto",
                        boxSizing: "border-box",
                      }}
                    >
                      <div className="flex-shrink-0 pb-6">
                        <p className="fl3 mb-2 md:mb-4">{point.title}</p>
                        <p
                          className="fl5"
                          dangerouslySetInnerHTML={{ __html: point.description }}
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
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

      <div className="mx-auto">
        {(blog.content?.continuation || []).length > 0 && (
          <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none container-padding section-block-padding">
            {blog.content.continuation.map((paragraph, index) => (
              <p
                key={index}
                className="fl4 md:text-left mb-4 sm:mb-6"
                dangerouslySetInnerHTML={{ __html: paragraph }}
              />
            ))}
          </article>
        )}

        {sections.length > 0 &&
          sections.map((section, idx) => {
            if (section.type === "metric-grid")
              return (
                <MetricGrid
                  key={idx}
                  title={section.title}
                  items={section.items}
                />
              );
            if (section.type === "calculator")
              return (
                <CalculatorSection
                  key={idx}
                  title={section.title}
                  description={section.description}
                  defaultThroughput={section.defaultThroughput}
                />
              );
            if (section.type === "risk")
              return (
                <RiskSection
                  key={idx}
                  title={section.title}
                  intro={section.intro}
                  blocks={section.blocks}
                />
              );
            if (section.type === "timeline")
              return (
                <TimelineSection
                  key={idx}
                  title={section.title}
                  events={section.events}
                />
              );
            if (section.type === "comparison")
              return (
                <ComparisonSection
                  key={idx}
                  title={section.title}
                  description={section.description}
                  items={section.items}
                />
              );
            if (section.type === "text")
              return (
                <TextSection
                  key={idx}
                  title={section.title}
                  paragraphs={section.paragraphs}
                />
              );
            if (section.type === "tco")
              return (
                <TcoSection
                  key={idx}
                  title={section.title}
                  cards={section.cards}
                />
              );
            if (section.type === "summary")
              return (
                <SummarySection
                  key={idx}
                  title={section.title}
                  text={section.text}
                  footer={section.footer}
                />
              );
            return null;
          })}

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
