"use client";
import Image from "next/image";
import OurLeaders from "@components/AboutUs/OurLeader2";
import Breadcrumb from "@components/global/Breadcrumb";
import CertificatesAndAwards from "@components/AboutUs/CertificatesandAwards";
import TrustedBy from "@components/landing/TrustedByV2";
import { Mail, MapPin } from "lucide-react";

export default function AboutUs() {
  const breadObj = {
    home: "/",
    about: "/about-us",
  };

  const locationsData = [
    {
      city: "San Jose, USA",
      address: "Suite# 110, 1735, N 1st St, San Jose, CA - 95112 (USA)",
      map: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3170.901588996827!2d-121.9179914!3d37.3685054!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fcb52df48cb45%3A0x646f16a6e6a90b88!2sTsecond%20Inc.!5e0!3m2!1sen!2sin!4v1758184772930!5m2!1sen!2sin",
      mapLink:
        "https://www.google.com/maps/place/Tsecond+Inc./@37.3685054,-121.9154165,17z/data=!3m2!4b1!5s0x808fcb8dd6c83583:0x37d0e684ca875cf4!4m6!3m5!1s0x808fcb52df48cb45:0x646f16a6e6a90b88!8m2!3d37.3685054!4d-121.9154165!16s%2Fg%2F11hxk9s6x6?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D",
      phone: "+1 6123 4567",
      email: "info@tsecond.ai",
    },

    {
      city: "Bangalore, India",
      address:
        "Tsecond · 3rd Floor, B, Wing 20, Salarpuria Sattva Knowledge Court, 21, 7th Cross Rd, Green Domain Layout, EPIP Zone, Brookefield, Bengaluru, Karnataka - 560048 (India)",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9617024876807!2d77.70724007793858!3d12.974301354701662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae11a0b649f9c7%3A0xba96fc48b712399f!2sTsecond!5e0!3m2!1sen!2sin!4v1758184911369!5m2!1sen!2sin",
      mapLink:
        "https://www.google.com/maps/place/Tsecond/@12.9743066,77.7072455,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae11a0b649f9c7:0xba96fc48b712399f!8m2!3d12.9743014!4d77.712111!16s%2Fg%2F11vr570bln?entry=tts&g_ep=EgoyMDI1MTIwOS4wIPu8ASoASAFQAw%3D%3D&skid=6e2108bd-29e3-4bb4-8193-bccf0d6c33a8",
      phone: "+91 11-2345-6789",
      email: "info@tsecond.ai",
    },
  ];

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
            Low-SWaP Edge Al and Storage for Mission-Critical Warfighting
            Operations
          </h2>
        </div>
        <div className="text-center fl4 md:w-[80%] w-full">
          Tsecond is a defense technology company delivering low-SWaP edge Al
          and high-performance storage for mission-critical operations in
          contested environments. Its BRYCK platform integrates on-device Al
          inferencing, petabyte-scale storage, and high-performance compute into
          a rugged system engineered for air-gapped and DDIL operations,
          enabling secure, autonomous data processing in power and
          communications-denied conditions.
        </div>
      </div>

      <section
        className="relative h-[225px] sm:h-[400px] lg:h-[600px] 3xl:h-[700px] flex items-center justify-center bg-cover bg-center"
        // style={{ backgroundImage: `url('/aboutimages/optimise/tsec-team-main-web.webp')` }}
      >
        <Image
          src="/aboutimages/optimise/aboutus-hero.png"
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
      <section className="section-block-padding container-padding ">
        <div className="w-full pr-0 md:pr-10 2xl:pr-12 3xl:pr-16 ">
          <div className="grid grid-cols-1 lg:grid-cols-[35%_65%] gap-8 lg:gap-12 items-center mx">
            {/* Left side - Text Content (35%) */}
            <div className="flex flex-col justify-center gap-8">
              <div>
                <h2 className="fl1 mb-4">Mission:</h2>
                <p className="fl4 leading-relaxed">
                  To empower organizations to capture, move, and process massive
                  data at the edge securely, reliably, and without compromise.
                </p>
              </div>

              <div>
                <h2 className="fl1 mb-4">Vision:</h2>
                <p className="fl4 leading-relaxed">
                  A world where mission-critical environments have instant,
                  resilient access to their data, enabling faster decisions,
                  safer operations, and smarter Al anywhere data is created and
                  stored.
                </p>
              </div>
            </div>

            {/* Right side - Images Grid (65%) */}
            <div className="w-full min-w-0 bg-[#f3f3f3] p-4 md:p-8 rounded-[8px] ">
              {/* Desktop: Fancy Grid Layout */}
              <div
                className="hidden lg:grid gap-4 h-[350px] md:h-[400px]"
                style={{ gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)" }}
              >
                {/* Large image on the left (takes 2fr) */}
                <div className="relative w-full h-full overflow-hidden rounded-[8px]">
                  <Image
                    src="/aboutimages/optimise/tsec-team-2-web.png"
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
                      src="/aboutimages/optimise/tsec-team1-web.png"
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
                      src="/aboutimages/optimise/tsecond-award-web.png"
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
                    src="/aboutimages/optimise/tsec-team-2-web.png"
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
                    src="/aboutimages/optimise/tsec-team1-web.png"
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
                    src="/aboutimages/optimise/tsecond-award-web.png"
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
      <section className=" container-padding !bg-[var(--eee-gray)] section-block-padding">
        <div className="">
          <OurLeaders />
        </div>
      </section>

      {/* Certificates */}
      {/* <CertificatesAndAwards /> */}

      {/* Testimonials */}
      <section className="">
        <div className="">
          <TrustedBy />
        </div>
      </section>

      <section>
        <div className="w-full pb-10 md:pb-16 3xl:pb-20 pt-6 md:10 container-padding bg-[#EEE] dark:bg-black ">
          <div className="text-center title-content-gap">
            <div className="flex items-center flex-col justify-center mb-2">
              <h2 className="fl1">Our Locations</h2>
            </div>
          </div>

          {/* Enhanced Location Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 ">
            {locationsData.map((loc, i) => (
              <div
                key={i}
                // style={{ boxShadow: "var(--shadow-neomorphism--white-bg)" }}
                className="group hover:scale-[1.02] bg-[var(--background)] transition-all duration-500 overflow-hidden rounded-[10px] shadow-global"
              >
                {/* Card Header */}
                <div className="relative p-6 pb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-[10px] flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="fl3 mb-1">{loc.city}</h3>
                    </div>
                  </div>
                </div>

                {/* Map Section */}
                <div
                  className="relative mx-6 mb-4 rounded-[10px] overflow-hidden group-hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => window.open(loc.mapLink, "_blank")}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <iframe
                    src={loc.map}
                    className="w-full h-40 sm:h-48 transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                    loading="lazy"
                    allowFullScreen
                    title={`Map of ${loc.city}`}
                  ></iframe>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  {/* Contact Info */}
                  <div className="space-y-3 mb-6">
                    {/* Address */}
                    <div className="flex items-center gap-3 group/item h-16 sm:h-20">
                      <div className="w-8 h-8 bg-black dark:bg-green-900/30 flex-shrink-0 rounded-[10px] flex items-center justify-center group-hover/item:scale-105 transition-transform">
                        <MapPin size={16} className="text-white" />
                      </div>

                      <a
                        href={loc.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fl5 hover:text-purple-600 transition-colors line-clamp-3"
                      >
                        {loc.address}
                      </a>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-3 group/item">
                      <div className="w-8 h-8 bg-black dark:bg-blue-900/30 rounded-[10px] flex items-center justify-center group-hover/item:scale-110 transition-transform">
                        <Mail size={16} className="text-white" />
                      </div>

                      <a
                        href={`mailto:${loc.email}`}
                        className="fl5 hover:text-purple-600 transition-colors truncate"
                      >
                        {loc.email}
                      </a>
                    </div>
                  </div>

                  {/* Action Buttons */}
                </div>

                {/* Hover Effect Overlay */}
                {/* <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div> */}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
