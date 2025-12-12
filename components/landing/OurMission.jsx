"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const OurMission = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const updateTheme = () => {
      const currentTheme = localStorage.getItem("theme") || "light";
      setTheme(currentTheme);
    };

    updateTheme();
    window.addEventListener("themeChange", updateTheme);
    return () => window.removeEventListener("themeChange", updateTheme);
  }, []);

  const router = useRouter();

  return (
    <section className="w-full bg-[var(--background)] text-black section-block-padding container-padding" id="mission">
      <div className=" mx-auto text-center">
        <h1
          className="fl2 leading-[1.7] text-center break-words mb-6 md:w-[80%] w-[90%] mx-auto"
          style={{
            background:
              "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Delivering real-time, secure intelligence at the tactical{" "}
          <br className="hidden md:block" /> edge through{" "}
          <span
            className="font-poppins-semibold"
            style={{
              WebkitTextFillColor: theme === "light" ? "black" : "white",
              background: "none",
            }}
          >
            hyperconverged
          </span>{" "}
          Edge AI, Storage & <br className="hidden md:block" /> Compute
          solutions
        </h1>
        <div className="w-fit mx-auto">
          <div className="w-full flex justify-center my-6 md:my-10">
            <div className="w-full border-t-[3px] border-dotted border-[#808080]/20 mx-6 md:mx-0" />
          </div>
          <h2 className="fl3 mb-4 text-center text-[#232323] dark:text-white w-full">
            Engineered for mission-critical operations in disconnected, power
            and communication denied environments
          </h2>
        </div>
        <p className="fl4 text-[#232223] bg-[#F4F4F4] dark:bg-[#555] w-fit p-3 rounded-[4px] mx-auto dark:text-white">
          Low-SWaP | Petabyte-scale | Air Gapped Compute & Inferencing
        </p>
        <div className="mt-8">
          <button
            className="gradient-bg-btn"
            onClick={() => router.push("/contact#footer")}
          >
            Schedule a Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
