"use client";
import Image from "next/image";
import { useState } from "react";
import { FaPlay, FaStar, FaAward, FaTrophy } from "react-icons/fa";
import OurLeaders from "@components/AboutUs/OurLeader";
import Breadcrumb from "@components/global/Breadcrumb";
import Testimonials from "@components/landing/Testimonials";
import CertificatesAndAwards from "@components/AboutUs/CertificatesandAwards";

export default function AboutUs() {
  const breadObj = {
    home: "/",
    about: "/about-us",
  };

  // const stats = [
  //   { number: "10K+", label: "Completed Projects", icon: FaTrophy },
  //   { number: "12K+", label: "Satisfied Customers", icon: FaStar },
  //   { number: "10+", label: "Years of Mastery", icon: FaAward },
  //   { number: "6K+", label: "Worldwide Honor", icon: FaStar },
  // ];

  // const timelineData = [
  //   { year: "2007", label: "Foundation", desc: "Company established" },
  //   { year: "2010", label: "Certificate", desc: "First major certification" },
  //   { year: "2013", label: "Completed Projects", desc: "1000+ projects milestone" },
  //   { year: "2016", label: "Expansion", desc: "Global market entry" },
  //   { year: "2019", label: "Innovation", desc: "AI technology integration" },
  //   { year: "2022", label: "Global Reach", desc: "Worldwide presence" },
  // ];

  return (
    <div className="w-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      <div className=" pt-10 mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div>

      {/* Hero Section */}

      <div className=" w-full flex flex-col items-center justify-center g-[var(--white-black)] pb-10 md:pb-16 3xl:pb-20  container-padding">
        <div className="title-content-gap">
          <h2 className="text-center title !font-mont-bold font-bold mb-2 md:!text-[38px] !text-[28px]">
            About Tsecond
          </h2>
          <h2
            className="text-center title !font-mont-bold font-bold  md:!text-[34px] !text-[26px]"
            style={{
              background: "linear-gradient(90deg, #7214FF, #14B7FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Empowering organizations to act faster, think smarter, and operate
            anywhere
          </h2>
        </div>
        <div className="text-center desc text-[var(--muted)] md:w-[80%] w-full">
          We believe the most powerful decisions happen at the edge—where speed,
          resilience, and intelligence converge. Whether you’re defending
          nations, securing infrastructure, or driving innovation, Tsecond is
          your force multiplier at the tactical edge.
        </div>
      </div>

      <section className="relative w-full bg-[var(--background)] py-8 sm:py-12">
        <div className="container-padding">
          {" "}
          {/* or use px-4 sm:px-6 lg:px-8 for custom margins */}
          <div className="relative w-full h-auto rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/aboutimages/optimise/tsec-team-main-web.webp"
              alt="Tsecond team working on edge AI infrastructure"
              width={1200}
              height={600}
              className="w-full h-auto rounded-xl"
              style={{ maxHeight: "600px", objectFit: "contain" }}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) calc(100vw - 4rem), 1200px"
              quality={75}
            />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-block-padding container-padding">
        <div className="w-full flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* First image */}
            <div className="relative w-full h-44 md:h-88 overflow-hidden rounded-xl shadow-lg">
              <Image
                src="/aboutimages/optimise/tsec-team1-web.webp"
                alt="Team collaboration on edge AI solutions"
                fill
                style={{ objectPosition: "center center" }}
                className="object-cover transition-transform duration-300 hover:scale-105"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                quality={75}
              />
            </div>

            {/* Second image */}
            <div className="relative w-full h-44 md:h-88 overflow-hidden rounded-xl shadow-lg">
              <Image
                src="/aboutimages/optimise/tsec-team-2-web.webp"
                alt="Innovation meeting discussing defense technology"
                fill
                style={{ objectPosition: "center center" }}
                className="object-cover transition-transform duration-300 hover:scale-105"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                quality={75}
              />
            </div>

            {/* Third image */}
            <div className="relative w-full h-44 md:h-88 overflow-hidden rounded-xl shadow-lg">
              <Image
                src="/aboutimages/optimise/tsecond-award-web.webp"
                alt="Strategic discussion and team achievements"
                fill
                style={{ objectPosition: "center center" }}
                className="object-cover transition-transform duration-300 hover:scale-105"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                quality={75}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      {/* <section className="section-block-padding container-padding bg-[var(--card)] py-20">
        <div className="">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="title">Our Journey</h2>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rotate-45"></span>
                  <span className="w-16 h-[2px] bg-gradient-to-r from-purple-500 to-blue-500"></span>
                </div>
              </div>
              <h3 className="sub-title mb-6">Empowering industries with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">smarter, faster,</span> and scalable technology.</h3>
              <p className="desc text-[var(--muted)] leading-relaxed">
                Tsecond delivers AI-powered edge solutions for real-time insights,
                transforming how businesses operate in the digital age.
              </p>
            </div>
            <div className="flex justify-center">
              <Image loading="lazy" 
                src="/publicOPT/timeline.webp"
                fill
                alt="Company timeline"
                className="rounded-xl shadow-lg max-w-full hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          Timeline
          <div className="relative">
            <div className="absolute top-4 left-0 w-full h-[2px] bg-gradient-to-r from-purple-500 to-blue-500 hidden md:block"></div>
            <div className="grid md:grid-cols-6 gap-6">
              {timelineData.map((item, idx) => (
                <div key={idx} className="relative text-center group">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 border-4 border-[var(--background)] shadow-lg mx-auto mb-4 group-hover:scale-110 transition-transform z-10 relative"></div>
                  <div className="card-glass p-4 !rounded-[10px] hover:scale-105 transition-transform">
                    <p className="font-bold text-[var(--foreground)] mb-1">{item.year}</p>
                    <p className="text-sm font-medium text-purple-600 mb-2">{item.label}</p>
                    <p className="text-xs text-[var(--muted)]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* Portfolio */}
      {/* <section className="section-block-padding container-padding">
        <div className="">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="title">Portfolio</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rotate-45"></span>
              <span className="w-16 h-[2px] bg-gradient-to-r from-purple-500 to-blue-500"></span>
            </div>
          </div>

          <p className="desc text-[var(--muted)] mb-12 max-w-3xl">
            Tsecond delivers AI-powered edge solutions for real-time insights,
            showcasing our expertise through innovative projects and cutting-edge implementations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="card-glass !rounded-[10px] h-64 group cursor-pointer overflow-hidden">
                <div className="w-full h-full py-4 bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                  <div className="text-center transition-transform">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center mx-auto mb-4">
                      <FaTrophy className="text-white text-xl" />
                    </div>
                    <p className="font-medium text-[var(--foreground)]">Project {i}</p>
                    <p className="text-sm text-[var(--muted)]">Innovation Showcase</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-right">
            <button className="gradient-bg-btn">Explore Portfolio</button>
          </div>
        </div>
      </section> */}

      {/* Our Leaders */}
      <section className="section-block-padding container-padding">
        <div className="">
          <OurLeaders />
        </div>
      </section>

      {/* Certificates */}
      <CertificatesAndAwards />

      {/* Testimonials */}
      <section className="">
        <div className="">
          <Testimonials />
        </div>
      </section>
    </div>
  );
}
