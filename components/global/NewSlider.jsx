import { useRef, useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  {
    text: (
      <>
        Engineered for 40 kips.
        <br />
        Designed for mass timber
        <br />
        connections
      </>
    ),
   img: "publicOPT/Bryck.webp",
  },
  {
    text: (
      <>
        We talk about the
        <br />
        Seismic drift stuff
        <br />
        like that
      </>
    ),
    img: "publicOPT/Bryck-ai-mini.webp",
  },
  {
    text: (
      <>
        Fire testing
        <br />
        cool stuff in here
        <br />
        like that
      </>
    ),
    img: "publicOPT/BRYCK_isolated.webp",
  },
  {
    img: "publicOPT/Bryck.webp",
  },
];

export default function NewSlider() {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = (index) => {
    if (!carouselRef.current) return;
    const slideElement = carouselRef.current.querySelector(".slide");
    if (!slideElement) return;
    
    const slideWidth = slideElement.offsetWidth + 20; // slide width + gap
    carouselRef.current.scrollTo({
      left: index * slideWidth,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!carouselRef.current) return;
      const slideElement = carouselRef.current.querySelector(".slide");
      if (!slideElement) return;
      
      const slideWidth = slideElement.offsetWidth + 20; // slide width + gap
      const scrollLeft = carouselRef.current.scrollLeft;
      const index = Math.round(scrollLeft / slideWidth);
      
      if (index >= 0 && index < slides.length && index !== activeIndex) {
        setActiveIndex(index);
      }
    };

    const el = carouselRef.current;
    if (el) {
      el.addEventListener("scroll", handleScroll);
      return () => el.removeEventListener("scroll", handleScroll);
    }
  }, [activeIndex]);

  return (
    <div className="w-full h-screen flex flex-col items-center justify-start overflow-hidden relative">
      <div className="w-full h-full flex flex-col pt-5">
        <div
          ref={carouselRef}
          className="flex gap-3 overflow-x-auto scroll-smooth flex-1 pl-5 pr-5"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {slides.map((s, i) => (
            <div
              key={i}
              className="slide flex-shrink-0 rounded-[10px] overflow-hidden bg-[#111] flex items-center justify-center relative"
              style={{
                width: 'calc(80vw)',
                height: 'calc(100% - 40px)',
                minWidth: 'calc(80vw)',
              }}
            >
              {s.text ? (
                <div className="relative flex items-start justify-start w-full h-full">
                  <Image
                    loading="lazy"
                    src={s.img}
                    alt={`Slide ${i}`}
                    fill={true}
                    className="absolute bottom-0 left-0 w-full h-full object-cover opacity-20 z-0"
                  />
                  <div className="relative z-10 p-12 text-white max-w-[60%]">
                    <h2 className="text-[35px] leading-snug font-semibold tracking-wide">
                      {s.text}
                    </h2>
                  </div>
                </div>
              ) : (
                <Image
                  loading="lazy"
                  src={s.img}
                  alt={`Slide ${i}`}
                  fill={true}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Dots Navigation */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex justify-center gap-2.5 px-6 py-4 border-2 border-[#EEE] rounded-full bg-black bg-opacity-30 backdrop-blur-sm z-50">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToSlide(i)}
            className={`cursor-pointer transition-all duration-300 focus:outline-none ${
              activeIndex === i
                ? "w-[50px] h-3 bg-white rounded-[10px]"
                : "w-3 h-3 bg-[#cfcfcf] rounded-full hover:bg-white"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}