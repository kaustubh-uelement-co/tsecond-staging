"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

function SolutionContent({
  sectionHeading = "Move Petabytes. Accelerate Insights",
  title,
  description,
  imageSrc,
  ctaHref = "#",
  ctaLabel = "Book a Demo",
  iswhitepaper
}) {
  const router = useRouter();
  return (
    <section className="bg-[#F0F0F0] dark:bg-[#555555] section-block-padding container-padding">
      <div className="">
        {/* Top-left big heading */}
        <h2 className="title mb-6 md:mb-8 dark:text-white">
          {sectionHeading}
        </h2>

        {/* Two-column content */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,520px)_1fr] gap-8 md:gap-10 items-stretch">
          {/* Left: image card */}
          <div className="relative h-52 md:h-[280px] lg:h-[300px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              loading="lazy"
              src={imageSrc}
              alt={title}
              className="object-cover w-full h-full"
              fill={true}
              priority={false}
            />
          </div>

          <div className="flex flex-col h-full">
            <h3 className="sub-title mb-3 dark:text-[var(--muted)] !font-bold ">
              {title}
            </h3>

            <p className="desc leading-relaxed flex-1 dark:text-[var(--muted)] md:w-[80%] w-full !text-[18px]">
              {description}
            </p>
            
            <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start w-full">
              <div className="mt-6 md:mt-0 flex">
                <button className="gradient-bg-btn min-w-[170px] mb-4 md:mb-12 md:min-w-0" onClick={() => router.push('/contact')}>{ctaLabel}</button>
              </div>

              {iswhitepaper && (
                <div className="gradient-btn-wrapper flex flex-wrap justify-center gap-4 min-w-[170px] mb-12 md:min-w-0">
                  <a
                    href="/Tsecond_AWS_DT2_WP.pdf"
                    download
                    className="gradient-btn flex items-center justify-center gap-2 min-w-[170px] md:min-w-0"
                  >
                    Download Whitepaper
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SolutionContent;
