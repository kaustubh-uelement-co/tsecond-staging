import { useEffect, useState } from "react";
import { BsSunFill, BsMoonFill } from "react-icons/bs";

export default function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(null);

  // Initial check for theme
  useEffect(() => {
    // Skip localStorage for artifacts - use system preference or default
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const initial = false; // default light
    setDarkMode(initial);
    if (initial) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Update theme when toggled
  useEffect(() => {
    if (darkMode === null) return;
    if (darkMode) {
      document.documentElement.classList.add("dark");
      // localStorage.setItem("theme", "dark"); // Disabled for artifacts
    } else {
      document.documentElement.classList.remove("dark");
      // localStorage.setItem("theme", "light"); // Disabled for artifacts
    }
    window.dispatchEvent(new Event("themeChange"));
  }, [darkMode]);

  if (darkMode === null) return null;

  return (
    <div className="">
      <div className="relative flex items-center justify-center">
        <input
          type="checkbox"
          id="darkmode-toggle"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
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
            setDarkMode(!darkMode);
          }}
        >
          <div className="absolute inset-0 flex items-center justify-between px-2.5">
            <BsSunFill
              className={`w-[14px] h-[14px] ${
                darkMode ? "text-black" : "text-white"
              }`}
            />
            <BsMoonFill
              className={`w-[14px] h-[14px] ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}
            />
          </div>
          <span
            className={`absolute top-[3px] left-[3px] w-[22px] h-[22px] rounded-full transition-all duration-500 shadow-lg flex items-center justify-center ${
              darkMode
                ? "translate-x-[34px]  bg-gradient-to-b from-[#777] to-[#3a3a3a]"
                : "translate-x-0 bg-white"
            }`}
          >
            {darkMode ? (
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
