"use client";
import Image from "next/image";

const logos = [
  { src: "/logosOPT/nvidia.webp", alt: "NVIDIA" },
  { src: "/logosOPT/dell.webp", alt: "Dell" },
  { src: "/logosOPT/aws (1).webp", alt: "AWS" },
  { src: "/logosOPT/bigbear.webp", alt: "BigBear.ai" },
  { src: "/logosOPT/boeing.webp", alt: "Boeing" },
  { src: "/logosOPT/us_army.png", alt: "US Army" },
  { src: "/logosOPT/curtiss.webp", alt: "Curtiss-Wright" },
];

const TrustedBy = () => {
  return (
    <section className="w-full container-padding section-block-padding bg-[var(--background)] transition-colors duration-300">
      <div className="w-full ">
        {/* Heading */}
        <h1 className="text-left title text-[var(--black-white)] title-content-gap ">
          Partnerships & Associations
        </h1>

        {/* Logos Row */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center min-w-[80px] md:min-w-[100px]"
            >
              <Image
                loading="lazy"
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={70}
                className="object-contain max-w-[80px] max-h-[50px] md:max-w-[120px] md:max-h-[70px]"
                style={{ height: "auto", width: "auto" }}
                sizes="(min-width: 768px) 120px, 80px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
