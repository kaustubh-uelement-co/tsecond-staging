"use client";
import Image from "next/image";
import Link from "next/link";

const logos = [
  {
    src: "/logosOPT/nvidia.webp",
    alt: "NVIDIA",
    url: "/solutions/partners",
  },
  { src: "/logosOPT/dell.webp", alt: "Dell", url: "" },
  {
    src: "/logosOPT/aws (1).webp",
    alt: "AWS",
    url: "/blog/edge-to-cloud-data-centric-organizations",
  },
  {
    src: "/logosOPT/us_army_badge.png",
    alt: "US Army",
    url: "/partners/devcom",
  },
  {
    src: "/logosOPT/bigbear.webp",
    alt: "BigBear.ai",
    url: "/partners/bigbear-ai",
  },
  {
    src: "/logosOPT/boeing.webp",
    alt: "Boeing",
    url: "",
  },
  {
    src: "/logosOPT/curtiss.webp",
    alt: "Curtiss-Wright",
    url: "",
  },
];

const TrustedBy = () => {
  return (
    <section
      className="w-full container-padding section-block-padding bg-[var(--background)] transition-colors duration-300"
      id="partners"
    >
      <div className="w-full ">
        <h1 className="text-left title text-[var(--black-white)] mb-6 md:mb-8 3xl:mb-10">
          Partnerships & Associations
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-12 3xl:gap-16 lg:grid lg:grid-cols-7">
          {logos.map((logo, index) => {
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
