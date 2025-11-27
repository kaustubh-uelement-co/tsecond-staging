"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogData } from "../../data/blogData";
import { ArrowLeft, MessageCircle, Share2, ThumbsUp } from "lucide-react";
import Breadcrumb from "@components/global/Breadcrumb";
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
          className="text-purple-600 hover:text-purple-700 mt-4 inline-block font-poppins"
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

      <div className="pt-6 mb-6">
        <Breadcrumb breadObj={breadObj} />
      </div>

      {/* Header */}
      <div className="container-padding mx-auto py-6 sm:py-8 lg:py-12">
        {/* Back Button */}
        <Link
          href="/blog"
          className="flex items-center gap-2 text-[var(--muted)] hover:text-[var(--foreground)] mb-6 sm:mb-8 transition-colors text-sm sm:text-base font-poppins"
        >
          <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
          <span>Back to Blogs</span>
        </Link>

        {/* Author Header */}
        <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8 justify-center flex-col">
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-poppins font-medium text-[14px] text-gray-900 dark:text-white md:text-base 3xl:text-lg">
              {blog?.author.name}
            </p>
            <p className="font-poppins font-medium text-[12px] text-gray-500 dark:text-white text-center md:text-base 3xl:text-lg">
              {blog?.date}
            </p>
          </div>
        </div>

        {/* Title */}
        <div className="flex justify-center items-center flex-col px-2 sm:px-4">
          <h1 className="md:!text-[30px] !text-[18px] !font-poppins-semibold title-content-gap w-full sm:w-[90%] md:w-[75%] lg:w-[80%] text-center dark:text-white mb-4 sm:mb-6">
            {blog.title}
          </h1>

          {/* Subtitle */}
          <p className="text-[12px] leading-4 font-poppins font-light text-center dark:text-white
       md:text-[24px] md:leading-[30px]
       w-full sm:w-[85%] md:w-[70%] lg:w-[60%]
       mb-4 sm:mb-6">
            {blog.description}
          </p>
        </div>

        {/* Featured Image */}
        <div className="relative w-full aspect-video sm:aspect-[16/8] md:aspect-[16/7] rounded-[24px] overflow-hidden mb-3 sm:mb-4">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Engagement Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-end pb-3 sm:py-4 border-b border-[var(--ebeb-gray)] mb-6 sm:mb-8 gap-4 sm:gap-0">
          {/* <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <button className="flex items-center gap-1.5 sm:gap-2 text-[var(--muted)] hover:text-purple-600 transition-colors text-sm sm:text-base">
              <ThumbsUp size={18} className="sm:w-5 sm:h-5" />
              <span>{blog.likes} Likes</span>
            </button>
            <button className="flex items-center gap-1.5 sm:gap-2 text-[var(--muted)] hover:text-purple-600 transition-colors text-sm sm:text-base">
              <MessageCircle size={18} className="sm:w-5 sm:h-5" />
              <span>{blog.comments} Comments</span>
            </button>
          </div> */}
          <button
            className="flex items-center gap-1.5 sm:gap-2 text-[var(--muted)] hover:text-purple-600 transition-colors text-sm sm:text-base"
            onClick={handleShare}
          >
            <Share2 size={18} className="sm:w-5 sm:h-5" />
            <span>Share</span>
          </button>
        </div>

        {/* Article Content */}
        <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
          {blog.content?.introduction?.map((paragraph, index) => (
            <p
              key={index}
              className="font-poppins font-normal text-[var(--muted)] text-[11px] leading-[22px] md:text-[20px] md:leading-[34px] mb-4 sm:mb-6 "
            >
              {paragraph}
            </p>
          ))}
        </article>
      </div>

      {/* Key Advantages - Full Width Background */}
      <div className="bg-[var(--eee-gray)] dark:bg-[#252525] section-block-padding transition-colors container-padding mx-auto">
        <h2 className="sub-title font-montserrat font-semibold text-[var(--foreground)]  text-[16px] leading-[25px] text-center md:text-[32px] md:leading-[48px] md:text-center mb-4 sm:mb-6">
          {blog?.content?.keyAdvantages?.title}
        </h2>

        <div className="space-y-4 sm:space-y-6">
          {blog?.content?.keyAdvantages?.points.map((point, index) => (
            <div key={index}>
              <p className="text-[var(--foreground)] font-poppins mb-2 text-[10px] leading-[14px] font-normal md:text-[20px] md:leading-[34px] md:font-medium md:text-left">
                • {point.title}
              </p>
              <p className="font-poppins font-light text-[var(--muted)] text-[8px] leading-[13px] md:text-[16px] md:leading-[26px] md:text-left pl-4 sm:pl-6">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Continue Article Content */}
      <div className=" mx-auto">
        <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none container-padding section-block-padding">
          {/* Continuation Paragraphs */}
          {blog.content?.continuation?.map((paragraph, index) => (
            <p
              key={index}
              className="font-poppins font-normal text-[var(--muted)] text-[11px] leading-[22px] md:text-[20px] md:leading-[34px] md:text-left mb-4 sm:mb-6"
            >
              {paragraph}
            </p>
          ))}
        </article>
        <section className="w-full bg-[#EDEDED] dark:bg-[#323232] rounded-lg container-padding section-block-padding">
          {/* Heading */}
          <h2 className="font-montserrat font-semibold text-[14px] leading-[28px] text-center
               md:text-[32px] md:leading-[46px] md:text-left mb-8">
            For more information about BRYCK Platform visit our{" "}
            <a href="#" className="underline hover:text-blue-600 transition">
              Website
            </a>{" "}
            or{" "}
            <a href="#" className="underline hover:text-blue-600 transition">
              Download Whitepaper
            </a>
          </h2>

          <div className="flex gap-6 border-l-2 border-black dark:border-white pl-4 flex-col">
            <div className="font-poppins font-normal text-[18px] leading-[46px] md:text-[24px] md:leading-[46px]">Article Written By</div>
            <div className="flex gap-2 items-center">
              <div className="w-11 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full overflow-hidden">
                <img
                  src={blog.author.avatar}
                  alt={blog.author.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-poppins font-medium text-[var(--foreground)] text-[12px] leading-[30px] md:text-[14px] md:leading-[30px]">
                  {blog.author.name}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

