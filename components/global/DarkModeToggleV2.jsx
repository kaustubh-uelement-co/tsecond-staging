import { useEffect, useState } from "react";
import { BsSunFill, BsMoonFill } from "react-icons/bs";
import "./DarkModeToggle.css";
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

  console.log({ darkMode });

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
  }, [darkMode]);

  if (darkMode === null) return null;

  return (
    <label
      className="label relative"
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
      <div className="toggle">
        <input
          className="toggle-state"
          type="checkbox"
          name="check"
          value="check"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
        <div className="indicator"></div>
        <div className="absolute inset-0 flex items-center justify-between px-2.5 w-full">
          <BsSunFill
            className={`size-[12px] ${darkMode ? "text-gray-500" : "text-black"}`}
          />
          <BsMoonFill
            className={`size-[12px] ${
              darkMode ? "text-white" : " text-gray-300"
            }`}
          />
        </div>
      </div>
    </label>
  );
}
