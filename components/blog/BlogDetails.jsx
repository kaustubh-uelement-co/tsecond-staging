"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogData } from "../../data/blogData";
import { ArrowLeft, MessageCircle, Share2, ThumbsUp } from "lucide-react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

export default function BlogDetail() {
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
    // ...blogData.recommendations,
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
    Home: "/",
    Blog: "/blog",
    [blog.BreadcrumbTitle]: `/blog/${blog.slug}`,
  };

  return (
    <div className="min-h-screen bg-[var(--background)] transition-colors">
      <div className="pt-6 ">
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

          <p
            className="text-center fl3 w-full md:w-[70%]"
          >
            {blog.description}
          </p>
        </div>

        <div className="relative w-full aspect-video sm:aspect-[16/8] md:aspect-[16/7] rounded-[12px] overflow-hidden mb-3 sm:mb-4">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Engagement Bar */}
        <div className="flex flex-col items-end justify-end pb-3 sm:py-4 border-b border-[var(--ebeb-gray)] mb-6 sm:mb-8 gap-4 sm:gap-0">
          <button
            className="flex flex-col items-center gap-1.5 sm:gap-2 text-[var(--muted)] hover:text-purple-600 transition-colors fl4"
            onClick={handleShare}
          >
            <img src="/forward.svg" alt="" className="size-7 md:size-10"/>
            <span>Share</span>
          </button>
        </div>

        {/* Article Content */}
        <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
          {blog.content?.introduction?.map((paragraph, index) => (
            <p
              key={index}
              className="fl4 mb-4 sm:mb-6 "
            >
              {paragraph}
            </p>
          ))}
        </article>
      </div>
      {/* Key Advantages - Full Width Background */}
      <div className="bg-[#FAFAFA] dark:bg-[#252525] section-block-padding transition-colors">
        <div className="container-padding mx-auto">
          <h2 className="fl1 text-center title-content-gap">
            {blog?.content?.keyAdvantages?.title}
          </h2>

          <div className="w-full overflow-x-auto scrollbar-hide">
            <Swiper
              modules={[Pagination, Autoplay]}
              spaceBetween={16}
              slidesPerView={1}
              speed={600}
              autoplay={{
                delay: 5000,
                disableOnInteraction: true,
              }}
              pagination={{
                clickable: true,
                bulletClass:
                  "swiper-pagination-bullet hero-bullet blog-cat-dot",
                bulletActiveClass:
                  "swiper-pagination-bullet-active hero-bullet-active",
              }}
              breakpoints={{
                1024: { slidesPerView: 3, spaceBetween: 20 },
              }}
              className="hero-swiper"
            >
              {blog?.content?.keyAdvantages?.points.map((point, index) => (
                <SwiperSlide key={index}>
                  <div className="rounded-[10px] overflow-hidden shadow-global min-h-[150px] md:min-h-[375px] 3xl:min-h-[275px] bg-[#EEEEEE] dark:bg-[#1a1a1a] border border-[#e0e0e0] dark:border-[#404040] transition-all duration-300 p-4">
                    <div className="">
                      <p className="fl3 mb-2 md:mb-4">
                        {point.title}
                      </p>
                      <p className="fl5">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      {/* Continue Article Content */}

        <div className="mx-auto">
      {blog.content?.continuation && (
        <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none container-padding section-block-padding">
          {/* Continuation Paragraphs */}
          {blog.content?.continuation?.map((paragraph, index) => (
            <p
            key={index}
            className="fl4 md:text-left mb-4 sm:mb-6"
            >
              {paragraph}
            </p>
          ))}
        </article>

        )}
        <section className="w-full ">
          <div className="flex flex-col md:flex-row items-center md:justify-between gap-8">
            <div className="bg-[#EDEDED] dark:bg-[#323232] rounded-lg p-8 md:p-13 flex-1">
              <h2 className="fl2">
                For more information about BRYCK Platform visit our{" "}
                <a href="#" className="underline transition">
                  Website
                </a>{" "}
                or{" "}
                <a href="#" className="underline transition">
                  Download Whitepaper
                </a>
              </h2>
            </div>

            <div className="flex flex-col gap-4 border-l-2 border-[#232323] dark:border-white md:pr-14 px-6 mb-4 md:mb-0">
              <div className="fl3">
                Article Written by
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
                  <p className="fl4">
                    {blog.author.name}
                  </p>
                  {/* <p className="font-poppins font-normal text-[var(--muted)] text-[11px] leading-[18px] md:text-[12px] md:leading-[20px]">
                    {blog.author.followers} followers • {blog.author.following}{" "}
                    following
                  </p> */}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
