"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogData } from "../../data/blogData";
import { ArrowLeft, MessageCircle, Share2, ThumbsUp } from "lucide-react";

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
    ...blogData.articles,
    ...blogData.topBlogs,
    ...blogData.recommendations,
  ];
  const blog = allBlogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="container-padding section-block-padding text-center">
        <h1 className="title">Blog not found</h1>
        <Link
          href="/blog"
          className="text-purple-600 hover:text-purple-700 mt-4 inline-block"
        >
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] transition-colors">
      {/* Header */}
      <div className="container-padding mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Back Button */}
        <Link
          href="/blog"
          className="flex items-center gap-2 text-[var(--muted)] hover:text-[var(--foreground)] mb-6 sm:mb-8 transition-colors text-sm sm:text-base"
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
            <p className="font-semibold text-[var(--foreground)] text-sm sm:text-base">
              {blog.author.name}
            </p>
            <p className="desc text-[var(--muted)] text-[12px] md:text-[14px] text-center">
              {blog.author.date || 'Jan 24, 2025'}
            </p>
          </div>
        </div>

        {/* Title */}
        <div className="flex justify-center items-center flex-col px-2 sm:px-4">
          <h1 className="title title-content-gap w-full sm:w-[90%] md:w-[75%] lg:w-[70%] text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl dark:text-white mb-4 sm:mb-6">
            {blog.title}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg lg:text-[20px] text-center mb-4 sm:mb-6 w-full sm:w-[85%] md:w-[70%] lg:w-[60%] font-poppins-bold dark:text-white leading-relaxed">
            {blog.description}
          </p>
        </div>

        {/* Featured Image */}
        <div className="relative w-full aspect-video sm:aspect-[16/8] md:aspect-[16/7] rounded-lg overflow-hidden mb-3 sm:mb-4">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Engagement Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-3 sm:py-4 border-b border-[var(--ebeb-gray)] mb-6 sm:mb-8 gap-4 sm:gap-0">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <button className="flex items-center gap-1.5 sm:gap-2 text-[var(--muted)] hover:text-purple-600 transition-colors text-sm sm:text-base">
              <ThumbsUp size={18} className="sm:w-5 sm:h-5" />
              <span>{blog.likes} Likes</span>
            </button>
            <button className="flex items-center gap-1.5 sm:gap-2 text-[var(--muted)] hover:text-purple-600 transition-colors text-sm sm:text-base">
              <MessageCircle size={18} className="sm:w-5 sm:h-5" />
              <span>{blog.comments} Comments</span>
            </button>
          </div>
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
              className="text-[var(--muted)] leading-relaxed mb-4 sm:mb-6 desc text-sm sm:text-base"
            >
              {paragraph}
            </p>
          ))}
        </article>
      </div>

      {/* Key Advantages - Full Width Background */}
      <div className="bg-[var(--eee-gray)] dark:bg-[#252525] py-8 sm:py-10 md:py-12 mb-6 sm:mb-8 transition-colors">
        <div className="container-padding mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-4 sm:mb-6 leading-tight">
            {blog.content.keyAdvantages.title}
          </h2>

          <div className="space-y-4 sm:space-y-6">
            {blog.content.keyAdvantages.points.map((point, index) => (
              <div key={index}>
                <p className="text-[var(--foreground)] font-semibold mb-2 desc text-sm sm:text-base md:text-lg">
                  • {point.title}
                </p>
                <p className="text-[var(--muted)] pl-4 sm:pl-6 desc text-sm sm:text-base leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Continue Article Content */}
      <div className="container-padding mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 lg:pb-16">
        <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
          {/* Continuation Paragraphs */}
          {blog.content?.continuation?.map((paragraph, index) => (
            <p
              key={index}
              className="text-[var(--muted)] leading-relaxed mb-4 sm:mb-6 desc text-sm sm:text-base"
            >
              {paragraph}
            </p>
          ))}

          {/* Call to Action */}
          {blog.content?.callToAction && (
            <div className="text-center py-6 sm:py-8 border-t border-[var(--ebeb-gray)] mb-6 sm:mb-8">
              <p className="text-base sm:text-lg desc dark:text-white leading-relaxed px-2">
                {blog.content.callToAction.text}{" "}
                {blog.content.callToAction.links.map((link, index) => (
                  <span key={index}>
                    <a
                      href={link.url}
                      className="text-purple-600 hover:text-purple-700 font-semibold underline"
                    >
                      {link.text}
                    </a>
                    {index < blog.content.callToAction.links.length - 1 && " or "}
                  </span>
                ))}
              </p>
            </div>
          )}

          {/* Author Bio */}
          <div className="bg-[var(--card)] border border-[var(--ebeb-gray)] rounded-lg p-4 sm:p-6 mb-6 sm:mb-8 transition-colors">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src={blog.author.avatar}
                    alt={blog.author.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-base sm:text-lg font-semibold text-[var(--foreground)]">
                    {blog.author.name}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--muted)]">
                    {blog.author.role}
                  </p>
                </div>
              </div>
              <button className="w-full sm:w-auto px-6 py-2 border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white rounded-full font-semibold transition-colors text-sm sm:text-base">
                Follow
              </button>
            </div>
          </div>

          {/* Add Comment Section */}
          <div className="border-t border-[var(--ebeb-gray)] pt-6 sm:pt-8 pb-8 sm:pb-12">
            <h3 className="text-lg sm:text-xl md:text-2xl font-poppins-bold text-[var(--foreground)] mb-3 sm:mb-4">
              Add Comment
            </h3>
            <div className="relative">
              <textarea
                className="w-full min-h-[100px] sm:min-h-[120px] p-3 sm:p-4 border border-[var(--ebeb-gray)] bg-[var(--background)] text-[var(--foreground)] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none transition-colors text-sm sm:text-base placeholder:text-[var(--muted)]"
                placeholder="Write message"
              />
              <button className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 bg-purple-600 hover:bg-purple-700 text-white rounded-full flex items-center justify-center transition-colors">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="sm:w-5 sm:h-5"
                >
                  <path
                    d="M18 2L9 11M18 2L12 18L9 11M18 2L2 8L9 11"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
