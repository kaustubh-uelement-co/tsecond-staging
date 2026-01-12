"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import IndustryCard from "@components/Solutions/IndustryCard";
import Breadcrumb from "@components/global/Breadcrumb";

export default function Solution() {
  const industries = [
    {
      title: "FEDERAL & DEFENCE",
      imageSrc: "/landingOPT/defence.webp",
      href: "/industries/federal-defence",
    },
    {
      title: "AEROSPACE",
      imageSrc: "/landingOPT/aerospace.webp",
      href: "/solutions/aerospace",
    },
    {
      title: "MANUFACTURING",
      imageSrc: "/landingOPT/manufacturing.webp",
      href: "/solutions/manufacturing",
    },
    {
      title: "ENTERPRISE",
      imageSrc: "/landingOPT/enterprise.webp",
      href: "/solutions/enterprise",
    },
    {
      title: "Energy",
      imageSrc: "/landingOPT/energy.webp",
      href: "/solutions/energy",
    },
    {
      title: "MEDIA & ENTERTAINMENT",
      imageSrc: "/landingOPT/vegas-sphere.webp",
      href: "/solutions/media-entertainment",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const router = useRouter();
  const minSwipeDistance = 50;

  const breadObj = {
    home: "/",
    Industries: "/industries",
  };

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  const onTouchEnd = () => {
    if (touchStart === null || touchEnd === null) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance && currentSlide < industries.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
    if (distance < -minSwipeDistance && currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      <div className="pt-10 mb-12">
        <Breadcrumb breadObj={breadObj} />
      </div>

      {/* Industries Section */}

      <section className="w-full bg-white container-padding text-gray-800 px-6 md:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 md:gap-12 mx-auto md:pb-20 pb-10 mb-6">
        <div className="flex-1">
          <h1 className="title pb-2 text-purple-600">
            Industries <span className="text-black">We Serve</span>
          </h1>
          <h5 className="desc !text-[20px] leading-tight md:mt-2">
            Tsecond partners with diverse industries to drive innovation,
            resilience and growth. From finance and healthcare to manufacturing
            and retail, we deliver secure, scalable and future-ready technology
            solutions tailored to each sector. By combining deep domain
            expertise with advanced AI and robust infrastructure, we empower
            businesses across industries to achieve more with confidence and
            agility
          </h5>
        </div>
        {/* <div className="flex-1 space-y-4 md:space-y-6">
          <p className="text-gray-600">
            Tsecond delivers impactful solutions across diverse sectors,
            including Media &amp; Entertainment, Enterprise, Federal &amp;
            Defence, Manufacturing and Aerospace.
          </p>
          <p className="text-gray-600">
            Focus on innovation, security and scalability, our technology
            empowers organizations to manage critical data efficiently, enhance
            performance and drive digital transformation tailored to their
            industry needs.
          </p>
          <button className="gradient-bg-btn">
            Know More about our Solutions
          </button>
        </div> */}
      </section>

      <section className="md:bg-gray-custom md:rounded-[10px] container-padding md:mb-10 mb-4">
        <div className="container mx-auto">
          <div className="flex md:flex-row flex-col justify-between items-center mb-8">
            <h1 className="title">Industries and Workloads We Empower</h1>
            <Link
              href="/solutions"
              className="group relative inline-flex items-center rounded-full pl-5 pr-12 py-2 text-sm font-semibold
                          border border-transparent overflow-hidden
                         transition-colors duration-500"
            >
              {/* <span className="gradient-bg-btn">View all projects</span> */}

              <span className="absolute right-2 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 
                       1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 
                       0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </Link>
          </div>

          {/* Mobile Carousel */}
          <div
            className="md:hidden flex h-[360px] gap-2 overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {industries.map((industry, index) => {
              const isCenter = index === currentSlide;
              const isSide = Math.abs(index - currentSlide) === 1;
              return (
                <div
                  key={index}
                  className={`relative h-full transition-all duration-300 ease-in-out
                              ${
                                isCenter
                                  ? "basis-[70%] opacity-100 scale-100 z-10"
                                  : ""
                              }
                              ${isSide ? "basis-[25%] opacity-60 scale-90" : ""}
                              ${
                                !isCenter && !isSide
                                  ? "basis-[0%] opacity-0"
                                  : ""
                              }`}
                >
                  <IndustryCard
                    title={industry.title}
                    imageSrc={industry.imageSrc}
                    href={industry.href}
                  />
                </div>
              );
            })}
          </div>

          {/* Pagination Dots Mobile */}
          <div className="md:hidden flex justify-center mt-4 space-x-2">
            {industries.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                  i === currentSlide ? "bg-black" : "bg-gray-400"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Desktop Hover Carousel */}
          <div className="hidden md:flex h-[480px] gap-2 overflow-hidden">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="relative h-full basis-[16.66%]
                 transition-[flex-basis] duration-300 ease-in-out
                 hover:basis-[40%]"
              >
                <IndustryCard
                  title={industry.title}
                  imageSrc={industry.imageSrc}
                  href={industry.href}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="relative w-full flex items-center justify-center text-white px-6 md:px-20 bg-cover bg-center bg-[url(/publicOPT/cloud-bg.webp)] py-10 border-b border-[#2d2d2d]">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 max-w-6xl w-full flex flex-col items-start gap-8">
          <div className="title">
            Our <span className="text-purple-400">Solutions</span>
          </div>
          <div className="sub-title">
            Capture. Store. Move. <br /> Without limits.
          </div>
          <div className="p-6 border border-purple-500 rounded-[10px] bg-black/50 backdrop-blur-md max-w-md">
            <p className="text-gray-200">
              Bridge the gap between legacy data and modern infrastructure by
              enabling seamless integration, secure migration and real-time
              accessibility.
            </p>
            <p className="text-gray-200 mt-4">
              Empowering organizations to unlock the full value of their
              information assets and accelerate transformation with confidence.
            </p>
          </div>
          <button
            className="gradient-bg-btn"
            onClick={() => router.push("/solutions")}
          >
            Know More
          </button>
        </div>
      </section> */}

      {/* <NewsletterSection /> */}
    </main>
  );
}
