"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function LandingLoader() {
  const pathname = usePathname();
  const isLanding = pathname === "/";
  const [show, setShow] = useState(false);

  const text = "AI . Data . Unbounded";
  const [visibleCount, setVisibleCount] = useState(0);
  const [startTyping, setStartTyping] = useState(false);

  useEffect(() => {
    if (!isLanding) {
      setShow(false);
      return;
    }

    setShow(true);
    setStartTyping(false);
    setVisibleCount(0);

    const startTimeout = setTimeout(() => {
      setStartTyping(true);
    }, 100);

    const hideTimeout = setTimeout(() => {
      setShow(false);
    }, 3000);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(hideTimeout);
    };
  }, [isLanding]);

  useEffect(() => {
    if (!startTyping) return;

    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= text.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [startTyping, text.length]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white text-black gap-4">
      <h1 className="font-mont-bold font-bold sm:text-[50px] 3xl:text-[100px] gradient-text text-[18px] flex gap-2">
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
    </div>
  );
}
