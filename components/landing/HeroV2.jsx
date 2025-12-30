"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import HeroVideo from "./HeroVideo";
import { defenceText } from "utils/localize";

export default function HeroV2() {
  const [country, setCountry] = useState("india");
  const [displayedText, setDisplayedText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();
  const [showCursor, setShowCursor] = useState(true);
  const [desktopVideoLoaded, setDesktopVideoLoaded] = useState(false);
  const [mobileVideoLoaded, setMobileVideoLoaded] = useState(false);
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [introIndex, setIntroIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("selectedCountry");

      const mapCountryCodeToName = (code) => {
        const mapping = { IN: "india", US: "usa", GB: "uk" };
        return mapping[code] || "india";
      };

      if (saved === "IN" || saved === "US" || saved === "GB") {
        setCountry(mapCountryCodeToName(saved));
      } else if (saved === "india" || saved === "usa" || saved === "uk") {
        setCountry(saved);
      }

      const handleCountryChange = (e) => {
        const receivedCountry = e.detail;
        let mappedCountry;

        if (receivedCountry === "IN" || receivedCountry === "india")
          mappedCountry = "india";
        else if (receivedCountry === "US" || receivedCountry === "usa")
          mappedCountry = "usa";
        else if (receivedCountry === "GB" || receivedCountry === "uk")
          mappedCountry = "uk";

        if (mappedCountry) setCountry(mappedCountry);
      };

      window.addEventListener("countryChange", handleCountryChange);
      return () =>
        window.removeEventListener("countryChange", handleCountryChange);
    }
  }, []);

  const countryData = {
    india: {
      bg: "/landingOPT/India_Landing_Page-new.webp",
      introImages: ["/landing/India_Landing_Page-new.jpg", "/india-flag.png"],

      video: "/videos/tsecond-intro-desktop-v3.mp4",
      mobilevideo: "/videos/tsecond-intro-mobile-v3.mp4",
      headingimg: "/landingOPT/block-hero.webp",
      title: [
        "World's first AI & Storage Infrastructure",
        "Built for the Edge.",
        "Delivering AI+Data Superiority.",
        "Designed for Tactical Edge.",
        "Petabyte-scale rugged Storage.",
        "Air-gapped AI Infrastructure.",
        "Ready for the Mission.",
      ],
      subtitle: [
        "Driving Open Standards & Powering Innovation at the Edge.",
        "Real-time AI Inferencing to accelerate descicsion advantage.",
        `Shaping the Future of ${defenceText()} Data.`,
        `Zero-trust security designed for ${defenceText()} operations.`,
      ],
    },
    usa: {
      bg: "/landingOPT/USA-Landing-Page01.webp",
      introImages: ["/USA-Landing-Page.jpg"],
      video: "/videos/tsecond-intro-desktop-v3.mp4",
      mobilevideo: "/videos/tsecond-intro-mobile-v3.mp4",
      headingimg: "/landingOPT/block-hero.webp",
      title: [
        "World's first AI & Storage Infrastructure",
        "Built for the Edge.",
        "Delivering AI+Data Superiority.",
        "Designed for Tactical Edge.",
        "Petabyte-scale rugged Storage.",
        "Air-gapped AI Infrastructure.",
        "Ready for the Mission.",
      ],
      subtitle: [
        "Driving Open Standards & Powering Innovation at the Edge.",
        "Real-time AI Inferencing to accelerate descicsion advantage.",
        `Shaping the Future of ${defenceText()} Data.`,
        `Zero-trust security designed for ${defenceText()} operations.`,
      ],
    },
    uk: {
      bg: "/landingOPT/UK-Landing-Page01.webp",
      video: "/videos/tsecond-intro-desktop-v3.mp4",
      mobilevideo: "/videos/tsecond-intro-mobile-v3.mp4",
      headingimg: "/landingOPT/block-hero.webp",
      title: [
        "World's first AI & Storage Infrastructure",
        "Built for the Edge.",
        "Delivering AI+Data Superiority.",
        "Designed for Tactical Edge.",
        "Petabyte-scale rugged Storage.",
        "Air-gapped AI Infrastructure.",
        "Ready for the Mission.",
      ],
      subtitle: [
        "Driving Open Standards & Powering Innovation at the Edge.",
        "Real-time AI Inferencing to accelerate descicsion advantage.",
        `Shaping the Future of Defe${defenceText()}nse Data.`,
        `Zero-trust security designed for ${defenceText()} operations.`,
      ],
    },
  };

  const selected = countryData[country] ?? countryData["india"];

  // Reset animation when country changes
  useEffect(() => {
    setDisplayedText("");
    setLineIndex(0);
    setCharIndex(0);
    setDeleting(false);
    setSubtitleIndex(0);
  }, [country]);

  // Subtitle cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % selected.subtitle.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [selected]);

  // Typing animation
  useEffect(() => {
    const currentLine = selected.title[lineIndex];
    const speed = deleting ? 120 : 140;

    const timeout = setTimeout(() => {
      if (!deleting && charIndex < currentLine.length) {
        setDisplayedText(currentLine.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (deleting && charIndex > 0) {
        setDisplayedText(currentLine.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!deleting && charIndex === currentLine.length) {
        setTimeout(() => setDeleting(true), 5000);
      } else if (deleting && charIndex === 0) {
        const nextIndex = (lineIndex + 1) % selected.title.length;
        setLineIndex(nextIndex);
        setDeleting(false);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, lineIndex, selected]);

  useEffect(() => {
    const imgs = selected.introImages;

    if (!imgs || imgs.length === 0) {
      setShowVideo(true);
      return;
    }

    setShowVideo(false);
    setIntroIndex(0);

    let index = 0;
    const interval = setInterval(() => {
      index++;
      if (index < imgs.length) {
        setIntroIndex(index);
      } else {
        clearInterval(interval);
        setShowVideo(true);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [country]);

  return (
    <section className="relative w-full h-[calc(100vh-var(--navbar-height))] bg-cover bg-center transition-all duration-700 grid lg:block place-content-center">
      {!showVideo && selected.introImages?.length > 0 && (
        <img
          src={selected.introImages[introIndex]}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {showVideo && (
        <HeroVideo
          src={selected?.video}
          bg={selected?.bg}
          isMobile={false}
          loaded={desktopVideoLoaded}
          setLoaded={setDesktopVideoLoaded}
        />
      )}
      
      {showVideo && (
        <HeroVideo
          src={selected?.mobilevideo}
          bg={selected?.bg}
          isMobile={true}
          loaded={mobileVideoLoaded}
          setLoaded={setMobileVideoLoaded}
        />
      )}

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="w-full flex flex-col-reverse lg:flex-row gap-3 items-center">
        <div className="z-10 mx-auto lg:mx-[unset] md:w-full w-full container-padding flex flex-col items-start justify-start lg:h-screen lg:justify-center text-white absolute bottom-20 lg:static left-0">
          <h1
            className="md:text-[40px] gradient-text text-[25px] w-full md:w-auto font-mont-bold font-bold"
            style={{
              background: "linear-gradient(90deg, #7214FF, #14B7FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            AI. Data. Unbounded
          </h1>

          <h1 className="md:text-[40px] text-[17px] font-mont-bold font-bold leading-relaxed tracking-wide mb-2 md:mb-4">
            <span className="whitespace-pre-line">
              {displayedText}
              {showCursor && (
                <span className="ml-1 inline-block w-[0.25em] h-[0.7em] bg-white align-baseline animate-blink"></span>
              )}
            </span>
          </h1>

          <div className="relative text-xs sm:text-base lg:text-[18px] w-full overflow-hidden mb-4 min-h-[3em] flex items-start text-left">
            {selected.subtitle.map((line, i) => (
              <div
                key={i}
                className={`absolute transition-all duration-700 ease-in-out leading-tight ${
                  i === subtitleIndex
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                <span className="block">{line}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 justify-start w-full">
            <button
              className="gradient-bg-btn min-w-[170px]"
              onClick={() => router.push("/products/edge-ai?tab=ai-drive")}
            >
              Explore Products
            </button>
            <div className="gradient-btn-wrapper min-w-[170px]">
              <button
                className="gradient-btn min-w-[170px]"
                onClick={() => router.push("/contact")}
              >
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
    @keyframes blink {
      0%, 50%, 100% { opacity: 1; }
      25%, 75% { opacity: 0; }
    }
    .animate-blink { animation: blink 2s step-start infinite; }
  `}</style>
    </section>
  );
}
