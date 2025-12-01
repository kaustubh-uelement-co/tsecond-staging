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
        <div className="flex flex-col justify-center h-full md:w-1/2 w-full">
          <div className="title-content-gap">
            <h2 className="fl1 mb-4 md:text-left text-center ">
              {sectionHeading}
            </h2>
            <h3 className="fl3 md:text-left text-center">{title}</h3>
          </div>

          <p className="fl4 leading-relaxed flex-1 md:w-[80%] w-full  md:text-left text-center ">
            {description}
          </p>

          <div className="mt-14 flex flex-col md:flex-row items-center justify-center md:justify-start md:gap-4">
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
        <div className="relative w-full md:w-1/2 h-[260px] md:h-auto shadow-lg rounded-[12px]">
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
