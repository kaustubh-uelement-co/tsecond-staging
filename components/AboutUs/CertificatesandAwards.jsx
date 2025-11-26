import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaAward } from "react-icons/fa";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";

const GradientText = ({ children }) => (
  <span
    style={{
      background: "linear-gradient(90deg, #7214FF, #14B7FF)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    }}
  >
    {children}
  </span>
);

const certificates = [
  {
    id: 8,
    img: "/certificatesOPT/bigbear-ai.webp",
    desc: (
      <>
        Proudly announcing Tsecond's collaboration with BigBear.ai to dominate
        the edge computing space. Get Ready to Dominate the Edge The Future of
        Edge AI Starts Now
      </>
    ),
  },
   {
    id: 7,
    img: "/certificatesOPT/tsecond-sosa2.webp",
    desc: (
      <>
        Tsecond is now a member of <strong>SOSA Consortium</strong>, driving
        open standards and powering innovation at the edge with AI DATA.
        UNBOUNDED solutions.
      </>
    ),
  },
   {
    id: 9,
    img: "/certificatesOPT/the-open-group-logo.webp",
    desc: (
      <>
        Tsecond is a proud member of <strong>The Open Group</strong>,
        contributing to open standards and enterprise architecture excellence.
      </>
    ),
  },
  {
    id: 10,
    img: "/certificatesOPT/xma.webp",
    desc: (
      <>
        Tsecond is a member of <strong>xMach Alliance (XMA)</strong>, advancing
        modular open systems approach for next-generation computing
        architectures.
      </>
    ),
  },
  {
    id: 1,
    img: "/certificatesOPT/g20.webp",
    desc: (
      <>
        Tsecond won Best Audience Choice Award at G20 Digital Innovation
        Alliance Summit 2023 in Secured Digital Infrastructure domain
      </>
    ),
  },
  {
    id: 2,
    img: "/certificatesOPT/sv.webp",
    desc: (
      <>
        TiECon 2023 Silicon Valley recognized Tsecond as one of the Top 50
        Innovative Companies for 2023
      </>
    ),
  },
  {
    id: 3,
    img: "/certificatesOPT/confederation.webp",
    desc: (
      <>
        Confederation of Indian Industry (CII) recognized Tsecond as one of the
        Top 50 Innovative Companies - 2022
      </>
    ),
  },
  {
    id: 4,
    img: "/certificatesOPT/leaders.webp",
    desc: (
      <>
        Tsecond won Company of the Year Award at ET Now Leaders of Tomorrow
        Awards in Electrical and Electronics segment.
      </>
    ),
  },
  {
    id: 5,
    img: "/certificatesOPT/coffee.webp",
    desc: (
      <>
        Tsecond was honoured as Visionaries of Vidarbha in the Coffee Table Book
        revealed at Advantage Vidarbha 2024, Nagpur, India.
      </>
    ),
  },
  {
    id: 6,
    img: "/certificatesOPT/crn.webp",
    desc: (
      <>
        Recognized as one of the 10 Hottest Data Storage Startups of 2021 by
        CRN.Listed amongst top Emerging vendors 2022 by CRN
      </>
    ),
  },
];

const CertificatesAndAwards = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    if (swiperRef.current && prevRef.current && nextRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, [swiperRef, prevRef, nextRef]);

  return (
    <section className="section-block-padding container-padding !bg-[var(--eee-gray)] relative">
      <div>
        <div className="flex items-center gap-4 mb-8">
          <h2 className="title">Accolades & Media Coverage</h2>
        </div>

        <p className="desc text-[var(--muted)] mb-12 max-w-3xl">
          Tsecond is proud to be recognized with industry-leading certifications
          and prestigious awards, reflecting our unwavering commitment to
          technological excellence, innovation, and impact at the edge.
        </p>

        <div className="relative">
          <Swiper
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={3}
            speed={1400}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiperRef.current = swiper;
            }}
            onInit={(swiper) => {
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
              disabledClass: "opacity-30 pointer-events-none",
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-10 overflow-hidden"
          >
            {certificates.map((cert) => (
              <SwiperSlide key={cert.id}>
                <div
                  className="bg-[var(--white-gray)] content-threesixt w-full h-[250px] 2xl:h-[300px] md:min-h-[300px] transition-all transform 
       hover:scale-101 hover:shadow-xl !rounded-[10px] p-4 group cursor-pointer flex items-center justify-center text-center"
                >
                  <div className="flex flex-col items-center justify-start h-full">
                    <div className="md:h-[120px] h-[100px] flex items-center justify-center">
                      <img
                          src={cert?.img}
                        loading="lazy"
                        alt="Certificate"
                        className="md:max-h-[120px] max-h-[100px] w-auto object-contain"
                      />
                    </div>
                    <p className="md:text-[20px] text-[16px] font-bold text-[var(--muted)] mt-4 leading-snug">
                      {cert.desc}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div
            ref={prevRef}
            className="absolute top-1/2 -translate-y-1/2 -left-2 md:-left-8 z-20 
              size-10 md:size-12 flex items-center justify-center 
              rounded-full bg-black/60 text-white text-xl md:text-2xl 
              cursor-pointer hover:scale-110 transition"
          >
            <FiChevronLeft className="text-xl md:text-2xl" />
          </div>

          <div
            ref={nextRef}
            className="absolute top-1/2 -translate-y-1/2 -right-2 md:-right-8 z-20 
              size-10 md:size-12 flex items-center justify-center 
              rounded-full bg-black/60 text-white text-xl md:text-2xl 
              cursor-pointer hover:scale-110 transition"
          >
            <FiChevronRight className="text-xl md:text-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificatesAndAwards;
