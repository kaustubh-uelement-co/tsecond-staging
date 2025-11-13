'use client';

import { useEffect, useState } from "react";
import { BsSunFill, BsMoonFill } from "react-icons/bs";
import { useTheme } from "@components/context/ThemeContext";

export default function DarkModeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="">
      <div className="relative flex items-center justify-center">
        <input
          type="checkbox"
          id="darkmode-toggle"
          checked={theme === 'dark'}
          onChange={toggleTheme}
          className="hidden"
        />
        <label
          htmlFor="darkmode-toggle"
          className="w-[65px] h-[28px] relative block rounded-full cursor-pointer transition-all duration-500 overflow-hidden shadow-inner bg-gray-200"
          style={{
            touchAction: "manipulation",
            WebkitTapHighlightColor: "transparent",
            userSelect: "none",
          }}
          onTouchEnd={(e) => {
            e.preventDefault();
            toggleTheme();
          }}
        >
          <div className="absolute inset-0 flex items-center justify-between px-2.5">
            <BsSunFill
              className={`w-[14px] h-[14px] ${
                theme === 'dark' ? "text-black" : "text-white"
              }`}
            />
            <BsMoonFill
              className={`w-[14px] h-[14px] ${
                theme === 'dark' ? "text-gray-300" : "text-gray-700"
              }`}
            />
          </div>
          <span
            className={`absolute top-[3px] left-[3px] w-[22px] h-[22px] rounded-full transition-all duration-500 shadow-lg flex items-center justify-center ${
              theme === 'dark'
                ? "translate-x-[34px] bg-gradient-to-b from-[#777] to-[#3a3a3a]"
                : "translate-x-0 bg-white"
            }`}
          >
            {theme === 'dark' ? (
              <BsMoonFill className="w-[12px] h-[12px] text-white" />
            ) : (
              <BsSunFill className="w-[12px] h-[12px] text-black" />
            )}
          </span>
        </label>
      </div>
    </div>
  );
}
