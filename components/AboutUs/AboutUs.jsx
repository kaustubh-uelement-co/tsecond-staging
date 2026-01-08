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

  return (
    <div className="w-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      <div className="md:pt-10 md:mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div>

      {/* Hero Section */}

      <div className=" w-full flex flex-col items-center justify-center g-[var(--white-black)] pb-10 md:pb-16 3xl:pb-20 pt-8 md:pt-0 container-padding">
        <div className="title-content-gap">
          <h2 className="text-center fl1 mb-4 ">About Tsecond</h2>
          <h2 className="text-center fl3">
            Empowering organizations to act faster, think smarter and operate
            anywhere
          </h2>
        </div>
        <div className="text-center fl4 md:w-[80%] w-full">
          We believe the most powerful decisions happen at the edge—where speed,
          resilience and intelligence converge. Whether you’re defending
          nations, securing infrastructure, or driving innovation, Tsecond is
          your force multiplier at the tactical edge.
        </div>
      </div>

      <section
        className="relative h-[225px] sm:h-[400px] lg:h-[600px] 3xl:h-[700px] flex items-center justify-center bg-cover bg-center"
        // style={{ backgroundImage: `url('/aboutimages/optimise/tsec-team-main-web.webp')` }}
      >
        <Image
          src="/aboutimages/optimise/tsec-team-main-web.webp"
          alt="Tsecond team working on edge AI infrastructure"
          fill
          className="md:object-cover"
          loading="lazy"
          decoding="async"
          sizes="(max-width:640px) 100vw, (max-width:1024px) 100vw, 1200px"
          quality={75}
        />
        {/* <div className="absolute inset-0 bg-black/20"></div> */}
        <div className="relative z-10 text-center container-padding"></div>
      </section>

      {/* Our Story */}
      <section className="section-block-padding container-padding">
        <div className="w-full pr-4 md:pr-10 2xl:pr-12 3xl:pr-16 ">
          <div className="grid grid-cols-1 lg:grid-cols-[35%_65%] gap-8 lg:gap-12 items-center">
            {/* Left side - Text Content (35%) */}
            <div className="flex flex-col justify-center">
              <h2 className="fl1 mb-6">Our Story</h2>
              <p className="fl4 leading-relaxed">
                Founded on innovation and driven by purpose, what began as a
                small team with a big idea in a home office has grown into a
                focused mission to redesign how organizations see, secure, and
                act on data at the edge. The team saw frontline users struggling
                with opaque, fragmented systems and realized that without
                visibility and trust, edge data remained an underused asset
                rather than a strategic advantage. Instead of waiting for legacy
                vendors to evolve, the founders chose to build a platform that
                brings real-time insight, accountability, and control to where
                decisions actually happen, addressing the market’s need for
                greater transparency and efficiency in every interaction with
                data.
              </p>
            </div>

            {/* Right side - Images Grid (65%) */}
            <div className="w-full min-w-0 bg-[#f3f3f3] p-4 md:p-8 rounded-[8px]">
              {/* Desktop: Fancy Grid Layout */}
              <div
                className="hidden lg:grid gap-4 h-[400px] md:h-[500px]"
                style={{ gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)" }}
              >
                {/* Large image on the left (takes 2fr) */}
                <div className="relative w-full h-full overflow-hidden rounded-[8px]">
                  <Image
                    src="/aboutimages/optimise/tsec-team-2-web.webp"
                    alt="Innovation meeting discussing defense technology"
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 45vw"
                    quality={75}
                  />
                </div>

                {/* Two smaller images stacked on the right (1fr) */}
                <div className="flex flex-col gap-4 min-w-0">
                  {/* Top image */}
                  <div className="relative w-full h-full overflow-hidden rounded-[8px]">
                    <Image
                      src="/aboutimages/optimise/tsec-team1-web.webp"
                      alt="Team collaboration on edge AI solutions"
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 22vw"
                      quality={75}
                    />
                  </div>

                  {/* Bottom image */}
                  <div className="relative w-full h-full overflow-hidden rounded-[8px]">
                    <Image
                      src="/aboutimages/optimise/tsecond-award-web.webp"
                      alt="Strategic discussion and team achievements"
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 22vw"
                      quality={75}
                    />
                  </div>
                </div>
              </div>

              {/* Mobile: Simple Vertical Stack */}
              <div className="flex flex-col gap-4 lg:hidden">
                {/* First image */}
                <div className="relative w-full h-64 overflow-hidden rounded-[8px]">
                  <Image
                    src="/aboutimages/optimise/tsec-team-2-web.webp"
                    alt="Innovation meeting discussing defense technology"
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    sizes="100vw"
                    quality={75}
                  />
                </div>

                {/* Second image */}
                <div className="relative w-full h-64 overflow-hidden rounded-[8px]">
                  <Image
                    src="/aboutimages/optimise/tsec-team1-web.webp"
                    alt="Team collaboration on edge AI solutions"
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    sizes="100vw"
                    quality={75}
                  />
                </div>

                {/* Third image */}
                <div className="relative w-full h-64 overflow-hidden rounded-[8px]">
                  <Image
                    src="/aboutimages/optimise/tsecond-award-web.webp"
                    alt="Strategic discussion and team achievements"
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    sizes="100vw"
                    quality={75}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Leaders */}
      <section className="pb-10 md:pb-16 3xl:pb-20 container-padding">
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
