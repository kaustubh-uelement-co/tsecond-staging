"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const logos = [
  {
    src: "/logosOPT/nvidia.webp",
    alt: "NVIDIA",
    url: "/solutions/partners",
    country: "all",
  },
  {
    src: "/logosOPT/dell.webp",
    alt: "Dell",
    url: "",
    country: "all",
  },
  {
    src: "/logosOPT/aws (1).webp",
    alt: "AWS",
    url: "/blog/edge-to-cloud-data-centric-organizations",
    country: "all",
  },
  {
    src: "/logosOPT/us_army_badge.png",
    alt: "US Army",
    url: "/partners/devcom",
    country: "US", // hidden in India
  },
  {
    src: "/logosOPT/bigbear.webp",
    alt: "BigBear.ai",
    url: "/partners/bigbear-ai",
    country: "all",
  },
  {
    src: "/logosOPT/boeing.webp",
    alt: "Boeing",
    url: "",
    country: "all",
  },
  {
    src: "/logosOPT/curtiss.webp",
    alt: "Curtiss-Wright",
    url: "",
    country: "all",
  },
];

const TrustedBy = () => {
  const [countryCode, setCountryCode] = useState("US");

  useEffect(() => {
    const stored = localStorage.getItem("selectedCountry");
    setCountryCode(stored === "IN" ? "IN" : "US");
  }, []);

  const filteredLogos = logos.filter((logo) => {
    if (logo.country === "all") return true;
    if (logo.country === "US" && countryCode !== "IN") return true;
    if (logo.country === "IN" && countryCode === "IN") return true;
    return false;
  });

  return (
    <section
      className="w-full container-padding section-block-padding bg-[var(--background)] transition-colors duration-300"
      id="partners"
    >
      <div className="w-full">
        <h1 className="text-left title text-[var(--black-white)] mb-6 md:mb-8 3xl:mb-10">
          Partnerships & Associations
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-12 3xl:gap-16 lg:grid lg:grid-cols-7">
          {filteredLogos.map((logo, index) => {
            const hasUrl = !!logo.url?.trim();

            const img = (
              <Image
                loading="lazy"
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={70}
                className="object-contain max-w-[130px] max-h-[50px] lg:max-w-[120px] lg:max-h-[110px]"
                style={{ height: "auto", width: "auto" }}
                sizes="(min-width: 768px) 120px, 80px"
              />
            );

            return hasUrl ? (
              <Link
                href={logo.url}
                key={index}
                className="flex items-center justify-center"
              >
                {img}
              </Link>
            ) : (
              <div key={index} className="flex items-center justify-center">
                {img}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
