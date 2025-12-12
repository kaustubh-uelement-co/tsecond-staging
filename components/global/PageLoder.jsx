"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const text = "AI . Data . Unbounded";
  const [visibleCount, setVisibleCount] = useState(0);
  const [startTyping, setStartTyping] = useState(false);
  const [showLoadingText, setShowLoadingText] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setStartTyping(true);
    }, 100); // landing page delay

    return () => clearTimeout(startTimeout);
  }, []);

  useEffect(() => {
    if (!startTyping) return;

    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev === text.length) {
          clearInterval(interval);

          // Show the loading text slightly after last letter
          setTimeout(() => setShowLoadingText(true), 200); 
          return prev;
        }
        return prev + 1;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [startTyping]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white text-black gap-4">
      <h1 className="font-mont-bold font-bold md:text-[70px] 3xl:text-[100px] gradient-text text-[25px] flex gap-2">
        {text.split("").map((char, index) => (
          <span
            key={index}
            className={`transition-opacity duration-300 ${
              index < visibleCount ? "opacity-100" : "opacity-0"
            }`}
          >
            {char}
          </span>
        ))}
      </h1>

      {/* {showLoadingText && (
        <p className="text-[12px] md:text-[16px] animate-pulse">
          ...
        </p>
      )} */}
    </div>
  );
}
