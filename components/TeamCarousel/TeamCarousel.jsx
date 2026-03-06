"use client";
import { useState, useEffect, useCallback } from "react";
import "./TeamCarousel.css";
import Image from "next/image";
import { IoChevronForward, IoChevronBackOutline } from "react-icons/io5";
import Link from "next/link";

const teamMembers = [
  {
    name: "Ai Drive U.2",
    tagline: "Rugged Inferencing Storage",
    link: "/products/edge-ai",
    img: "/productsOPT/legacy-drive.webp",
    logo: "/productsNewOPT/ai-drive-u.2.webp",
    features: [
      "Ultra-Compact U.2 Design",
      "Integrated AI and Storage",
      "High-Performance Inferencing",
      "Massive Onboard Capacity",
      "Designed for Flying Edge",
    ],
  },
  {
    name: "BRYCK AI CUBE",
    tagline: "Integrated AI Storage",
    link: "/products/edge-storage",
    img: "/productsOPT/drive-u2.webp",
    logo: "/productsNewOPT/Bryck-Ai-Cube.webp",
    features: [
      "Integrated Compute and Storage",
      "Scalable AI Performance",
      "Massive NVMe Capacity",
      "Rugged, Portable Form Factor",
      "Secure Hardware Encryption",
    ],
  },
  {
    name: "BRYCK AI Mini",
    tagline: "Portable AI Platform",
    link: "/products/drive",
    img: "/productsOPT/mini-gpu.webp",
    logo: "/productsNewOPT/BRYCKAIMini_Logo.webp",
    features: [
      "Compact, Rugged Enclosure",
      "Integrated Compute and Storage",
      "High-Performance AI Inferencing",
      "Large Onboard Capacity",
      "Mobile Battery Operation",
    ],
  },
  {
    name: "BRYCK AI Mini GPU",
    tagline: "GPU-Accelerated Edge AI",
    link: "/products/data-center",
    img: "/productsOPT/mini-ai.webp",
    logo: "/productsNewOPT/BRYCK-AI-Gpu-logo.webp",
    features: [
      "Integrated NVIDIA GPU",
      "Powerful ARM Hercules Cores",
      "High-Speed Data Storage",
      "Rugged and Portable Design",
      "Advanced Software Stack",
    ],
  },
  {
    name: "BRYCK AI",
    tagline: "Scalable AI Platform",
    link: "/products/data-movement",
    img: "/productsOPT/platform-ai.webp",
    logo: "/productsNewOPT/BRYCKAI_Logo.webp",
    features: [
      "Configurable AI Performance",
      "Integrated High-Speed Storage",
      "Exceptional Energy Efficiency",
      "High-Throughput Data Processing",
      "Rugged, Compact Design",
    ],
  },
  {
    name: "BRYCK Block U.2",
    tagline: "Tiny Storage Platform",
    link: "/products/edge-ai",
    img: "/productsOPT/legacy-drive.webp",
    logo: "/productsNewOPT/Bryck-Block-U.2.webp",
    features: [
      "Rugged U.2 Form Factor",
      "High-Density NVMe Storage",
      "Designed for Drones, Robots",
      "MIL-STD Certified Durability",
      "Hardware-Based Encryption",
    ],
  },
  {
    name: "BRYCK CUBE",
    tagline: "Integrated AI Storage",
    link: "/products/edge-storage",
    img: "/productsOPT/drive-u2.webp",
    logo: "/productsNewOPT/Bryck-Cube.webp",
    features: [
      "Integrated AI Storage",
      "Compact Rugged Form",
      "Scalable Compute Modules",
      "High-Speed NVMe Drives",
      "Edge-Ready Architecture",
    ],
  },
  {
    name: "BRYCK Mini",
    tagline: "Rugged Portable Storage",
    link: "/products/drive",
    img: "/productsOPT/mini-gpu.webp",
    logo: "/productsNewOPT/BRYCKMini_Logo.webp",
    features: [
      "Compact, Harsh Environment Design",
      "Integrated Processing Cores",
      "High-Capacity Data Storage",
      "Mobile Battery Compatibility",
      "Multiple Data Protocols",
    ],
  },
  {
    name: "BRYCK",
    tagline: "Petabyte-Scale Storage System",
    link: "/products/data-center",
    img: "/productsOPT/mini-ai.webp",
    logo: "/productsNewOPT/BRYCK-Logo.webp",
    features: [
      "Massive Petabyte Capacity",
      "Extreme Data Throughput",
      "FIPS Validated Security",
      "Rugged Solid-State Design",
      "Native Cloud Integration",
    ],
  },
  {
    name: "AI Rack",
    tagline: "Rack-Mount AI Adapter",
    link: "/products/data-movement",
    img: "/productsOPT/platform-ai.webp",
    logo: "/productsNewOPT/Ai-rack.webp",
    features: [
      "Rugged 4U Rack System",
      "Houses BRYCK AI Modules",
      "High-Speed PCIe Connectivity",
      "Scalable AI Compute",
      "Airborne-Deployable Design",
    ],
  },
  {
    name: "BRONTO STOR",
    tagline: "Compact, Rugged AI",
    link: "/products/edge-ai",
    img: "/productsOPT/legacy-drive.webp",
    logo: "/productsNewOPT/BRONTO_STORlogo.webp",
    features: [
      "Ultra-Compact AI Platform",
      "Integrated Compute and Storage",
      "Designed for Tiny Edge",
      "MIL-STD Certified Build",
      "Low-Power, Efficient Design",
    ],
  },
  {
    name: "T2-HX",
    tagline: "High-Performance Edge Storage",
    link: "/products/edge-storage",
    img: "/productsOPT/drive-u2.webp",
    logo: "/productsNewOPT/T2-HX.webp",
    features: [
      "HX Tier High Performance",
      "Low Latency Data Access",
      "Optimized for Edge Storage",
      "Durable and Rugged Build",
      "Enterprise-Grade Reliability",
    ],
  },
  {
    name: "BRYCK-FX",
    tagline: "Fast AI-Optimized Storage",
    link: "/products/data-center",
    img: "/productsOPT/mini-gpu.webp",
    logo: "/productsNewOPT/BRYCK-FX.png",
    features: [
      "FX Tier Fast Processing",
      "Optimized for AI Training",
      "High Data Throughput",
      "Compact, Edge-Ready Design",
      "Energy-Efficient Operation",
    ],
  },
  {
    name: "DATA DART",
    tagline: "Ultra-Fast Data Movement",
    link: "/products/data-center",
    img: "/productsOPT/mini-ai.webp",
    logo: "/productsNewOPT/DataDart.webp",
    features: [
      "Ultra-Fast Data Movement",
      "Low Latency Transfers",
      "Optimized for AI Pipelines",
      "Edge + Cloud Compatibility",
      "Secure Data Handling",
    ],
  },
];


export default function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touhStartX, setTouchStartX] = useState(0);

  const updateCarousel = useCallback(
    (newIndex) => {
      if (isAnimating) return;
      setIsAnimating(true);

      setCurrentIndex((prev) => {
        const total = teamMembers.length;
        return (newIndex + total) % total;
      });

      setTimeout(() => setIsAnimating(false), 800);
    },
    [isAnimating]
  );

  // keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") updateCarousel(currentIndex - 1);
      if (e.key === "ArrowRight") updateCarousel(currentIndex + 1);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [currentIndex, updateCarousel]);

  // touch swipe
  const handleTouchStart = (e) => setTouchStartX(e.changedTouches[0].screenX);

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    const swipeThreshold = 50;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) updateCarousel(currentIndex + 1);
      else updateCarousel(currentIndex - 1);
    }
  };

  return (
    <div className="team-carousel">
      <div className="flex justify-center items-center ">
        <div
          className="carousel-container"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            className="nav-arrow left"
            onClick={() => updateCarousel(currentIndex - 1)}
          >
            <IoChevronBackOutline />
          </button>

          <div className="carousel-track">
            {teamMembers.map((member, i) => {
              const offset =
                (i - currentIndex + teamMembers.length) % teamMembers.length;

              let className = "card";
              if (offset === 0) className += " center";
              else if (offset === 1) className += " right-1";
              else if (offset === 2) className += " right-2";
              else if (offset === teamMembers.length - 1)
                className += " left-1";
              else if (offset === teamMembers.length - 2)
                className += " left-2";
              else className += " hidden";

              return (
                <div
                  key={i}
                  className={className}
                  onClick={() => updateCarousel(i)}
                >
                  <div className="">
                    <div className="sm:w-[300px] bg-white dark:bg-[#2c2c2c] shadow-lg rounded-[10px] overflow-hidden flex flex-col items-center text-center">
                      <div class="h-20 flex items-center flex-col justify-center w-full bg-gray-100 dark:bg-[#5b5b5b] pt-3">
                        <div className="relative h-[40px]">
                          <Image
                            src={member?.logo}
                            alt="logo"
                            fill
                            className="object-contain"
                            loading="lazy"
                            quality={75}
                          />
                        </div>
                        <p className="md:text-[16px] text-[12px] text-gray-600 dark:text-gray-300 mt-1">
                          {member.tagline}
                        </p>
                      </div>

                      <div className="h-[170px] bg-gray-100 dark:bg-[#5b5b5b] w-full grid place-content-center py-3">
                        <div className="relative w-[150px] mx-auto">
                          <Image
                            src={member?.img}
                            alt="BRYCK Platform AI"
                            fill
                            className="object-contain"
                            loading="lazy"
                            quality={75}
                          />
                        </div>
                      </div>

                      <ul className="text-gray-700 dark:text-white text-[12px] list-disc list-inside space-y-1 md:my-4 my-2 px-4 text-left w-full">
                        {member.features?.map((point, idx) => (
                          <li key={idx} className="list-disc">
                            {point}
                          </li>
                        ))}
                      </ul>

                      <div className="mb-8">
                        <Link
                          href={member.link}
                          className="gradient-bg-btn !py-[6px]"
                        >
                          Read More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            className="nav-arrow right"
            onClick={() => updateCarousel(currentIndex + 1)}
          >
            <IoChevronForward />
          </button>
        </div>
      </div>

      <div className="dots">
        {teamMembers.map((_, i) => (
          <div
            key={i}
            className={`dot ${i === currentIndex ? "active" : ""}`}
            onClick={() => updateCarousel(i)}
          />
        ))}
      </div>
    </div>
  );
}
