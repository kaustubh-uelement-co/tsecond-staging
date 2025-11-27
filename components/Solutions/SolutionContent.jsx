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
  iswhitepaper,
}) {
  const router = useRouter();
  return (
    <section className="bg-[#F0F0F0] dark:bg-[#555555] section-block-padding container-padding">
      <div className="w-full items-stretch flex md:flex-row flex-col-reverse gap-8 md:gap-16">
        {/* Left: image card */}
        <div className="flex flex-col h-full md:w-1/2 w-full">
          <h2 className="title mb-6 md:mb-8 dark:text-white md:text-left text-center !font-poppins-semibold">
            {sectionHeading}
          </h2>
          <h3 className="sub-title mb-3 dark:text-[var(--muted)] !font-poppins md:text-left text-center">
            {title}
          </h3>

          <p className="desc leading-relaxed flex-1 dark:text-[var(--muted)] md:w-[80%] w-full !text-[18px] md:text-left text-center !font-poppins-light">
            {description}
          </p>

          <div className="mt-8 flex flex-col md:flex-row items-center justify-center md:justify-start md:gap-4">
            <button
              className="gradient-bg-btn min-w-[200px] mb-8 md:mb-12 md:min-w-0"
              onClick={() => router.push("/contact")}
            >
              {ctaLabel}
            </button>

            {iswhitepaper && (
              <div className="gradient-btn-wrapper flex flex-wrap justify-center gap-4 min-w-[170px] mb-8 md:mb-12 md:min-w-0">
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
        <div className="relative w-full md:w-1/2 h-[260px] md:h-auto shadow-lg ">
          <Image
            fill
            src={imageSrc}
            alt={title}
            className="object-cover rounded-[12px]"
          />
        </div>
      </div>
    </section>
  );
}

export default SolutionContent;
