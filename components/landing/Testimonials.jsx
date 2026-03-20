"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import "swiper/css";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import { useRef, useState, useEffect } from "react";
import { IoPause, IoPlay } from "react-icons/io5";

const testimonials = [
  {
    id: 1,
    name: "Jeff Goodman",
    designation: "VP (Product Management) - RED Digital Cinema",
    image: "/publicOPT/director.webp",
    text: "BRYCK's integration with RED Connect streamlines workflows and enables high-resolution, high-framerate multicamera, line-to-tape volumetric projects.",
    logo: "/logosOPT/red.webp",
    darklogo: "/logosOPT/dark/red.webp",
  },
  {
    id: 2,
    name: "Hayden Shea",
    designation: "Sr. Manager (Supply Chain) - Boeing",
    image: "/publicOPT/director.webp",
    text: "Data is obviously critical to how companies operate today and we can differentiate several products by accelerating our access to data from edge environments.",
    logo: "/logosOPT/boeing.webp",
    darklogo: "/logosOPT/dark/bbb.webp",
  },
  {
    id: 3,
    name: "Michael Lohnert",
    designation: "Partner - AEI HorizonX",
    image: "/publicOPT/director.webp",
    text: "The velocity at which BRYCK gets all data into the hands of customers will change industries. I'm excited that AEI HorizonX is going to be along for the ride.",
    logo: "/logosOPT/horizon.webp",
    darklogo: "/logosOPT/dark/horizon.webp",
  },
  {
    id: 4,
    name: "David Waters",
    designation: "Managing Director - Picture Shop",
    image: "/publicOPT/director.webp",
    text: "BRYCK Platform enables parallel dailies management workflow (QC, Sound, Color Correction) along with ingestion; reducing processing time by 50%.",
    logo: "/logosOPT/picture.webp",
    darklogo: "/logosOPT/dark/picthure.webp",
  },
  {
    id: 5,
    name: "Peters",
    designation: "Global VP (Financial Solutions) - TD Synnex",
    image: "/publicOPT/director.webp",
    text: "TD Synnex Capital is thrilled to support the launch of BRYCK in our channel by offering extended payment solutions that match how customers want to purchase.",
    logo: "/logosOPT/tds.webp",
    darklogo: "/logosOPT/dark/Td.webp",
  },
  {
    id: 6,
    name: "Mathieu Leclercq",
    designation: "Be4Post, Workflow Specialist",
    image: "/publicOPT/director.webp",
    text: "RED Connect, the BRYCK storage and RED Control App allowed instant access to R3D files, speeding up rendering and post production tasks in Chile.",
    logo: "/logosOPT/be4post.webp",
    darklogo: "/logosOPT/dark/be4post.webp",
  },
  // {
  //   id: 7,
  //   name: "Damien Viel",
  //   designation: "Chief Digital & Innovation Officer - Banijay Entertainment",
  //   image: "/publicOPT/director.webp",
  //   text: "The deployment of BRYCK Mini and DataDart optimized Banijay Entertainment's consolidation of hundreds of terabytes of mission-critical digital media assets while completely avoiding the friction of traditional network upgrades. Tsecond has not only simplified our data logistics but has fundamentally accelerated our ability to derive value from our content. It is a vital asset on our path to digital innovation and operational excellence.",
  //   logo: "/logosOPT/banijay.webp",
  //   // darklogo: "/logosOPT/dark/be4post.webp",
  // },
  // {
  //   id: 8,
  //   name: "Stuart Whitman",
  //   designation: "Account Director - TransACT Technology Solutions​",
  //   image: "/publicOPT/director.webp",
  //   text: "Tsecond’s BRYCK Mini and DataDart provided a highly efficient solution for a national broadcaster’s digital asset restoration project. The performance of the Mini enabled a much faster, parallelized workflow for data retrieval from physical media, and the rugged form factor was ideal for the logistical demands of the project including the upload into the AWS S3.",
  //   logo: "/logosOPT/transACT.webp",
  //   // darklogo: "/logosOPT/dark/be4post.webp",
  // },
];

export default function Testimonials() {
  const [isPlaying, setIsPlaying] = useState(true);
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const toggleAutoplay = () => {
    if (swiperRef.current && swiperRef.current.autoplay) {
      if (isPlaying) {
        swiperRef.current.autoplay.stop();
      } else {
        swiperRef.current.autoplay.start();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      <section
        className="container-padding section-block-padding relative !bg-[var(--eee-gray)]"
        id="testimonials"
        style={{
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
        }}
      >
        <div className="fl1 text-left title-content-gap">Testimonials</div>

        <div className="w-full relative">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={10}
            slidesPerView="auto"
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              el: paginationRef.current,
              clickable: true,
              bulletClass: "swiper-pagination-bullet hero-bullet",
              bulletActiveClass:
                "swiper-pagination-bullet-active hero-bullet-active",
            }}
            touchEventsTarget="container"
            simulateTouch={true}
            allowTouchMove={true}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              // Reinitialize pagination after mount
              if (paginationRef.current) {
                swiper.params.pagination.el = paginationRef.current;
                swiper.pagination.destroy();
                swiper.pagination.init();
                swiper.pagination.render();
                swiper.pagination.update();
              }
            }}
            onInit={(swiper) => {
              // Additional init handler to ensure pagination is ready
              if (paginationRef.current && isMounted) {
                swiper.params.pagination.el = paginationRef.current;
                swiper.pagination.destroy();
                swiper.pagination.init();
                swiper.pagination.render();
                swiper.pagination.update();
              }
            }}
            className="overflow-hidden hero-swiper has-custom-pagination"
          >
            {testimonials.map((t) => (
              <SwiperSlide
                key={t.id}
                className="!h-auto p-4 pr-0 pb-6"
                style={{ width: "min(480px, 90vw)" }}
              >
                <div className="bg-[var(--white-black)] rounded-[10px] p-6 flex flex-col gap-6 w-full h-full md:min-h-[300px] transition-all transform shadow-global">
                  {/* Top */}
                  <div className="flex items-start justify-between flex-shrink-0  pb-6 relative ">
                    <div className="flex items-center gap-3">
                      <div>
                        <h3 className="fl2-1">{t.name}</h3>
                        <p className="fl4">{t.designation}</p>
                      </div>
                    </div>

                    <div
                      className="absolute bottom-0 left-0 right-0 h-[3px]"
                      style={{
                        background:
                          "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
                      }}
                    />
                  </div>

                  {/* Text content with flex-grow to fill available space */}
                  <div className="flex-1 flex flex-col justify-between min-h-0">
                    <p
                      className="fl5 leading-relaxed"
                      style={{ color: "var(--muted)" }}
                    >
                      {t.text}
                    </p>

                    {/* Logo container - always at bottom */}
                    <div className="w-full flex justify-end mt-6 flex-shrink-0">
                      <Image
                        loading="lazy"
                        src={t.logo}
                        alt="testimonial"
                        width={200}
                        height={60}
                        className="dark:hidden md:w-[50%] 3xl:w-[45%] w-[60%] object-contain max-h-[60px]"
                        style={{ height: "auto" }}
                      />
                      <Image
                        loading="lazy"
                        src={t.darklogo}
                        alt="testimonial"
                        width={200}
                        height={60}
                        className="hidden dark:block md:w-[50%] 3xl:w-[45%] w-[60%] object-contain max-h-[60px]"
                        style={{ height: "auto" }}
                      />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="w-full flex justify-center items-center mt-4">
            <div className="flex justify-center items-center gap-0">
              <button
                onClick={toggleAutoplay}
                className="play-pause-btn"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <IoPause className="md:w-4 w-3 h-3 md:h-4 text-[#c0c0c0] dark:text-[#555]" />
                ) : (
                  <IoPlay className="md:w-4 w-3 h-3 md:h-4 text-[#c0c0c0] dark:text-[#555]" />
                )}
              </button>
              <div className="h-6 items-center flex justify-center">
                <div ref={paginationRef} className="custom-pagination"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
