import { useEffect, useRef } from "react";

const HeroVideo = ({ src, bg, isMobile, loaded, setLoaded }) => {
  const videoRef = useRef();

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    // If video is already ready (cached)
    if (videoEl.readyState >= 3) {
      setLoaded(true);
      return;
    }

    // Fallback: listen for loadeddata
    const handleLoaded = () => setLoaded(true);
    videoEl.addEventListener("loadeddata", handleLoaded);

    return () => videoEl.removeEventListener("loadeddata", handleLoaded);
  }, [src, setLoaded]);

  return (
    <>
      {/* Video */}
      <video
        ref={videoRef}
        key={src}
        className={`absolute inset-0 w-full h-full object-cover ${isMobile ? "block md:hidden" : "hidden md:block"}`}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}
      />

      {/* Fallback Image */}
      {/* {!loaded  && (
         <Loading />
      )} */}
    </>
  );
};

export default HeroVideo;
