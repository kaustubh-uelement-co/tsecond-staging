import React, { useState, useRef, useEffect, useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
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
  // US-focused certificates
  {
    id: 8,
    country: "US",
    img: "/certificatesOPT/bigbear-ai.webp",
    darkimg: "/certificatesOPT/dark/bigbear-ai-dark.webp",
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
    country: "US",
    img: "/certificatesOPT/tsecond-sosa2.webp",
    darkimg: "/certificatesOPT/dark/tsecond-sosa2-dark.webp",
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
    country: "US",
    img: "/certificatesOPT/the-open-group-logo.webp",
    darkimg: "/certificatesOPT/dark/the-open-group-logo.webp",
    desc: (
      <>
        Tsecond is a proud member of <strong>The Open Group</strong>,
        contributing to open standards and enterprise architecture excellence.
      </>
    ),
  },
  {
    id: 10,
    country: "US",
    img: "/certificatesOPT/xma.webp",
    darkimg: "/certificatesOPT/dark/xma.webp",
    desc: (
      <>
        Tsecond is a member of <strong>xMach Alliance (XMA)</strong>, advancing
        modular open systems approach for next-generation computing
        architectures.
      </>
    ),
  },
  {
    id: 2,
    country: "US",
    img: "/certificatesOPT/sv.webp",
    darkimg: "/certificatesOPT/dark/sv-dark.webp",
    desc: (
      <>
        TiECon 2023 Silicon Valley recognized Tsecond as one of the Top 50
        Innovative Companies for 2023
      </>
    ),
  },
  {
    id: 6,
    country: "US",
    img: "/certificatesOPT/crn.webp",
    darkimg: "/certificatesOPT/dark/crn-dark.webp",
    desc: (
      <>
        Recognized as one of the 10 Hottest Data Storage Startups of 2021 by
        CRN.Listed amongst top Emerging vendors 2022 by CRN
      </>
    ),
  },
  // IN-specific certificates
  {
    id: 1,
    country: "IN",
    img: "/certificatesOPT/g20.webp",
    darkimg: "/certificatesOPT/dark/g20-dark.webp",
    desc: (
      <>
        Tsecond won Best Audience Choice Award at G20 Digital Innovation
        Alliance Summit 2023 in Secured Digital Infrastructure domain
      </>
    ),
  },
  {
    id: 3,
    country: "IN",
    img: "/certificatesOPT/confederation.webp",
    darkimg: "/certificatesOPT/dark/confederation.webp",
    desc: (
      <>
        Confederation of Indian Industry (CII) recognized Tsecond as one of the
        Top 50 Innovative Companies - 2022
      </>
    ),
  },
  {
    id: 4,
    country: "IN",
    img: "/certificatesOPT/leaders.webp",
    darkimg: "/certificatesOPT/dark/leaders-dark.webp",
    desc: (
      <>
        Tsecond won Company of the Year Award at ET Now Leaders of Tomorrow
        Awards in Electrical and Electronics segment.
      </>
    ),
  },
  {
    id: 5,
    country: "IN",
    img: "/certificatesOPT/coffee.webp",
    darkimg: "/certificatesOPT/dark/coffee.webp",
    desc: (
      <>
        Tsecond was honoured as Visionaries of Vidarbha in the Coffee Table Book
        revealed at Advantage Vidarbha 2024, Nagpur, India.
      </>
    ),
  },
];

const CertificatesAndAwards = () => {
  const [progress, setProgress] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [countryCode, setCountryCode] = useState("US"); // Default to US
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  // Get country code from localStorage on mount
  useEffect(() => {
    const storedCountryCode = localStorage.getItem("selectedCountry");
    // console.log("Stored country code:", storedCountryCode);
    if (storedCountryCode === "IN") {
      setCountryCode("IN");
    } else {
      setCountryCode("US"); // Default for non-IN or missing
    }
  }, []);

  // Filter certificates based on countryCode
  const filteredCertificates = useMemo(() => {
    // IN: only IN certificates | US/default: only US certificates
    return certificates.filter((cert) => cert.country === countryCode);
  }, [countryCode]);

  const handleSlideChange = (swiper) => {
    const totalSlides = swiper.slides.length;
    const slidesPerView =
      swiper.params.slidesPerView === "auto"
        ? swiper.slidesPerViewDynamic()
        : swiper.params.slidesPerView;

    const currentIndex = swiper.activeIndex;
    const maxIndex = totalSlides - slidesPerView;

    const progressPercentage =
      maxIndex > 0
        ? Math.min(((currentIndex + 1) / (maxIndex + 1)) * 100, 100)
        : 100;

    setProgress(progressPercentage);
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  useEffect(() => {
    if (swiperRef.current) {
      const swiper = swiperRef.current;
      const totalSlides = swiper.slides.length;
      const slidesPerView =
        swiper.params.slidesPerView === "auto"
          ? swiper.slidesPerViewDynamic()
          : swiper.params.slidesPerView;

      const maxIndex = totalSlides - slidesPerView;
      const initialProgress = maxIndex > 0 ? (1 / (maxIndex + 1)) * 100 : 100;
      setProgress(initialProgress);

      setIsBeginning(swiper.isBeginning);
      setIsEnd(swiper.isEnd);
    }
  }, [filteredCertificates]); // Re-init when certificates change

  return (
    <section className="section-block-padding container-padding !bg-[var(--eee-gray)] relative overflow-hidden">
      <div className="pb-4">
        {/* Header */}
        <h2 className="fl1 title-content-gap">Accolades & Media Coverage</h2>

        <p className="fl3 text-[var(--muted)] mb-6 md:mb-12 w-full">
          Tsecond is proud to be recognized with industry-leading certifications
          and prestigious awards, reflecting our unwavering commitment to
          technological excellence, innovation and impact at the edge.
        </p>

        {/* Debug info - remove in production */}
        <p className="text-xs text-gray-500 mb-4">
          Showing <strong>{filteredCertificates.length}</strong> accolades for{" "}
          <strong>{countryCode}</strong>
        </p>

        {/* Swiper Section */}
        <div className="relative">
          <Swiper
            modules={[Navigation]}
            spaceBetween={10}
            slidesPerView="auto"
            speed={1400}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiperRef.current = swiper;
            }}
            onSlideChange={handleSlideChange}
            onInit={(swiper) => {
              swiper.navigation.init();
              swiper.navigation.update();
              swiperRef.current = swiper;
              handleSlideChange(swiper);
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
              disabledClass: "opacity-30 pointer-events-none",
            }}
            watchSlidesProgress={true}
            className="!pb-4"
          >
            {filteredCertificates.map((cert) => (
              <SwiperSlide
                key={cert.id}
                className="p-4 pr-0"
                style={{ width: "min(480px, 90vw)" }}
              >
                <div className="bg-[var(--card-bg)] shadow-global w-full h-[250px] 2xl:h-[300px] md:min-h-[300px] transition-all transform !rounded-[10px] p-4 group flex items-center justify-center text-center">
                  <div className="flex flex-col items-center justify-start h-full">
                    <div className="md:h-[120px] h-[100px] flex items-center justify-center">
                      <img
                        src={cert?.img}
                        loading="lazy"
                        alt="Certificate"
                        className="dark:hidden md:max-h-[120px] max-h-[100px] w-auto object-contain"
                      />
                      <img
                        src={cert?.darkimg}
                        loading="lazy"
                        alt="Certificate"
                        className="hidden dark:block md:max-h-[120px] max-h-[100px] w-auto object-contain"
                      />
                    </div>
                    <p className="fl5 mt-4 leading-snug">{cert.desc}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Progress Bar Section */}
        <div className="mt-6">
          <div className="flex items-center gap-4">
            {/* Left Arrow */}
            {!isBeginning && (
              <button
                ref={prevRef}
                onClick={() => swiperRef.current?.slidePrev()}
                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-gray-800 text-xl md:text-2xl cursor-pointer hover:scale-110 transition flex-shrink-0"
              >
                <FiChevronLeft />
              </button>
            )}

            {/* Progress Bar */}
            <div className="flex-1 h-2 bg-gray-300 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300 ease-out"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                }}
              />
            </div>

            {/* Right Arrow */}
            {!isEnd && (
              <button
                ref={nextRef}
                onClick={() => swiperRef.current?.slideNext()}
                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-gray-800 text-xl md:text-2xl cursor-pointer hover:scale-110 transition flex-shrink-0"
              >
                <FiChevronRight />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificatesAndAwards;
