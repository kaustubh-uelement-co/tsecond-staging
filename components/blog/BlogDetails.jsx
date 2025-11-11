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
              src="/blogOPT/Avatar-image.svg"
              alt={blog.author.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-semibold text-[var(--foreground)] text-sm sm:text-base">
              {blog.author.name}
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
          {/* Introduction */}
          <p className="text-[var(--muted)] leading-relaxed mb-4 sm:mb-6 desc text-sm sm:text-base">
            At Tsecond, we spend a lot of time thinking about data. Not just how
            to store it, but how to get it where it's most needed as quickly as
            possible. While data capture at the edge has become increasingly
            sophisticated, managing and mobilizing enterprise data remains a
            challenge. The secure and efficient transfer of large datasets from
            remote, mobile, or rugged environments — oil rigs, movie sets, or
            even autonomous vehicle testbeds — to centralized cloud
            infrastructure remains a significant bottleneck. Traditional network
            connections are often insufficient, hampered by inconsistent
            bandwidth, high latency, and security vulnerabilities that expose
            critical projects to delays, high costs and risks.
          </p>

          <p className="text-[var(--muted)] leading-relaxed mb-4 sm:mb-6 desc text-sm sm:text-base">
            This is precisely the challenge we set out to solve through our
            integration with AWS and their Data Transfer Terminals (DT2). Our
            BRYCK devices, including the versatile BRYCK Mini and the scalable
            BRYCK Platform, are engineered to capture and process vast
            quantities of data directly at the source, wherever that may be.
            This capability delivers even greater advantages when paired with a
            robust, convenient and accelerated path to the cloud, where the
            value of the data can be fully harnessed through further processing,
            analysis and distribution.
          </p>

          <p className="text-[var(--muted)] leading-relaxed mb-6 sm:mb-8 desc text-sm sm:text-base">
            The AWS Data Transfer Terminal (DT2) provides this critical piece of
            the solution. Unlike traditional network transfers, the DT2 service
            offers access to secure, physical facilities with dedicated,
            high-speed fiber optic connections to AWS, bypassing the public
            internet to directly ingest massive datasets into AWS endpoints,
            such as Amazon S3, at speeds in excess of 100 Gbps.
          </p>
        </article>
      </div>

      {/* Key Advantages - Full Width Background */}
      <div className="bg-[var(--eee-gray)] py-8 sm:py-10 md:py-12 mb-6 sm:mb-8 transition-colors">
        <div className="container-padding mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-4 sm:mb-6 leading-tight">
            The synergy between our BRYCK devices and the AWS DT2 service offers
            three key advantages:
          </h2>

          <div className="space-y-4 sm:space-y-6">
            <div>
              <p className="text-[var(--foreground)] font-semibold mb-2 desc text-sm sm:text-base md:text-lg">
                • Slash Data Transfer Times:
              </p>
              <p className="text-[var(--muted)] pl-4 sm:pl-6 desc text-sm sm:text-base leading-relaxed">
                By dramatically reducing the time required for data transfer
                from days or weeks to mere hours, we enable organizations to
                accelerate their data-driven processes and gain a competitive
                edge.
              </p>
            </div>

            <div>
              <p className="text-[var(--foreground)] font-semibold mb-2 desc text-sm sm:text-base md:text-lg">
                • Enhanced Security and Compliance:
              </p>
              <p className="text-[var(--muted)] pl-4 sm:pl-6 desc text-sm sm:text-base leading-relaxed">
                The DT2 facilities provide a secure chain of custody, with data
                remaining on the encrypted BRYCK device during the physical
                transfer and upload process.
              </p>
            </div>

            <div>
              <p className="text-[var(--foreground)] font-semibold mb-2 desc text-sm sm:text-base md:text-lg">
                • Operational and Cost Efficiency:
              </p>
              <p className="text-[var(--muted)] pl-4 sm:pl-6 desc text-sm sm:text-base leading-relaxed">
                The on-demand, pay-per-use model of the DT2 eliminates the need
                for maintaining permanent, high-bandwidth network connections,
                allowing businesses to optimize their operational costs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Article Content */}
      <div className="container-padding mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 lg:pb-16">
        <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
          {/* Performance Details */}
          <p className="text-[var(--muted)] leading-relaxed mb-4 sm:mb-6 desc text-sm sm:text-base">
            The BRYCK devices' unique combination of rugged and compact form
            factor, high capacity and exceptional performance make this synergy
            possible. Their portability allows for efficient physical transit
            from the edge to the DT2 facility. Mil-grade design, encryption and
            self-healing software protects the data from intrusion and
            corruption. And, maybe most importantly, the BRYCK devices'
            NVMe-powered high read and write performance capabilities make
            effective use of the DT2 connection' available bandwidth. Recent
            tests validate this synergistic approach: in real-world scenarios,
            our BRYCK Mini achieved a sustained upload speed of 50 Gbps, while
            the BRYCK Platform reached speeds of up to 125 Gbps. These results
            demonstrate the viability and transformative potential of a solution
            that combines high-performance portable storage with a dedicated
            data transfer service.
          </p>

          {/* Conclusion */}
          <p className="text-[var(--muted)] leading-relaxed mb-6 sm:mb-8 desc text-sm sm:text-base">
            This is just the beginning. We're continuing to optimize BRYCK
            solutions and software to deliver even greater upload speeds. Our
            goal is to ensure that the BRYCK and AWS DT2 remains the fastest,
            most secure and reliable way to get your data from the edge to the
            cloud. The future of data is here, moving at a pace that will
            transform how we all do business. Count on us to remove the speed
            bumps.
          </p>

          {/* Call to Action */}
          <div className="text-center py-6 sm:py-8 border-t border-[var(--ebeb-gray)] mb-6 sm:mb-8">
            <p className="text-base sm:text-lg desc dark:text-white leading-relaxed px-2">
              for more information about BRYCK Platform visit our{" "}
              <a
                href="#"
                className="text-purple-600 hover:text-purple-700 font-semibold underline"
              >
                Website
              </a>{" "}
              or{" "}
              <a
                href="#"
                className="text-purple-600 hover:text-purple-700 font-semibold underline"
              >
                Download Whitepaper
              </a>
            </p>
          </div>

          {/* Author Bio */}
          <div className="bg-[var(--card)] border border-[var(--ebeb-gray)] rounded-lg p-4 sm:p-6 mb-6 sm:mb-8 transition-colors">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src="/blogOPT/Avatar-image.svg"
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
