"use client ";

import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import "swiper/css";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import { FiPause, FiPlay } from "react-icons/fi";
import { useRef, useState } from "react";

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
];

export default function Testimonials() {
  const [isPlaying, setIsPlaying] = useState(true);
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);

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
  // const prevRef = useRef(null);
  // const nextRef = useRef(null);
  // const swiperRef = useRef(null);

  // useEffect(() => {
  //   if (swiperRef.current && prevRef.current && nextRef.current) {
  //     swiperRef.current.params.navigation.prevEl = prevRef.current;
  //     swiperRef.current.params.navigation.nextEl = nextRef.current;
  //     swiperRef.current.navigation.init();
  //     swiperRef.current.navigation.update();
  //   }
  // }, [swiperRef, prevRef, nextRef]);

  return (
    <>
      <section
        className="container-padding section-block-padding relative !bg-[var(--eee-gray)] !pb-8"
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
              // ✅ CRITICAL: Reinitialize pagination after mount
              if (paginationRef.current) {
                swiper.params.pagination.el = paginationRef.current;
                swiper.pagination.destroy(); // Destroy default
                swiper.pagination.init(); // Reinit with custom element
                swiper.pagination.render(); // Render bullets
                swiper.pagination.update(); // Update state
              }
            }}
            // breakpoints={{
            //   0: { slidesPerView: 1 },
            //   768: { slidesPerView: 2.4 },
            //   1024: { slidesPerView: 3.4 },
            // }}
            className="overflow-hidden hero-swiper has-custom-pagination"
          >
            {testimonials.map((t) => (
              <SwiperSlide
                key={t.id}
                className="!h-auto p-4 pr-0 pb-6 "
                style={{ width: "min(480px, 90vw)" }}
              >
                <div
                  className="bg-[var(--white-black)] rounded-[10px] p-6 flex flex-col gap-6 
       w-full h-full md:min-h-[300px] transition-all transform shadow-global
       "
                >
                  {/* Top */}
                  <div className="flex items-start justify-between flex-shrink-0  pb-6 relative ">
                    <div className="flex items-center gap-3">
                      <div>
                        <h3 className="fl2-1">{t.name}</h3>
                        <p
                          className="fl4"
                          // style={{ color: "var(--muted)" }}
                        >
                          {t.designation}
                        </p>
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
                  {/* <hr
                    style={{ borderColor: "var(--muted)", opacity: 0.2 }}
                    className="flex-shrink-0"
                  /> */}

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

          <div className="w-full flex justify-center items-center">
            <div className="flex justify-center items-center gap-5">
              <div className="h-6 items-center flex justify-center">

              <div ref={paginationRef} className="custom-pagination"></div>
              </div>
              <button
                onClick={toggleAutoplay}
                className="play-pause-btn"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <FiPause className="w-4 h-4" />
                ) : (
                  <FiPlay className="w-4 h-4 ml-0.5" />
                )}
              </button>
            </div>
          </div>

          {/* <div className="custom-pagination mt-8 justify-self-center"></div> */}
        </div>
      </section>
    </>
  );
}
