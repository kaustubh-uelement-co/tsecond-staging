
"use client" 
import { useRouter } from "next/navigation";

const OurMission = () => {
  const router = useRouter();
  return (
    <section className="w-full bg-[var(--background)] text-black pt-10 md:pt-16 3xl:pt-20 container-padding">
      <div className=" mx-auto text-center">
        <h1
          className="text-[26px] font-mont-bold leading-[1.15] md:text-[38px] text-center break-words mb-6 md:w-[80%] w-full mx-auto"
          style={{
            background:
              "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Delivering real-time, secure intelligence at the tactical edge through{" "}
          <span
            className="font-bold text-black"
            style={{
              WebkitTextFillColor: "black",
              background: "none",
            }}
          >
            hyperconverged
          </span>{" "}
          Edge AI, Storage & Compute solutions
        </h1>

        <h2 className="md:text-[20px] text-[17px] font-poppins-bold font-bold mb-6 text-center text-black dark:text-white w-full">
          Engineered for mission-critical operations in disconnected, power-and
          communication-denied environments
        </h2>

        <p className="md:text-[19px] text-[16px] text-black mb-8 mx-auto font-medium dark:text-white">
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
