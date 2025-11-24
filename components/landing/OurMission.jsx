"use client";
import { useRouter } from "next/navigation";

const OurMission = () => {
  const router = useRouter();
  return (
    <section className="w-full bg-[var(--background)] text-black pt-10 md:pt-16 3xl:pt-20 container-padding mb-6 md:mb-0">
      <div className=" mx-auto text-center">
        <h1
          className="text-[18px] font-poppins font-bold leading-[1.7] md:text-[30px] text-center break-words mb-6 md:w-[80%] w-[90%] mx-auto"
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
            className="font-poppins-bold text-black"
            style={{
              WebkitTextFillColor: "black",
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
            <div className="w-full border-t-[3px] border-dotted border-[#808080]/60" />
          </div>
          <h2 className="md:text-[20px] text-[16px] font-poppins-bold font-medium mb-4 text-center text-black dark:text-white w-full">
            Engineered for mission-critical operations in disconnected, power
            and communication denied environments
          </h2>
        </div>
        <p className="md:text-[17px] text-[14px] text-[#232223] font-roboto bg-[#F4F4F4] dark:bg-[#555] w-fit p-3 rounded-[4px] mx-auto dark:text-white">
          Low-SWaP | Petabyte-scale | Air Gapped Compute & Inferencing
        </p>
        <div className="mt-8">
          <button
            className="gradient-bg-btn"
            onClick={() => router.push("/contact")}
          >
            Schedule a demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
