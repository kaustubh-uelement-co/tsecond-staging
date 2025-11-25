"use client";
import { useRouter } from "next/navigation";

const ApplicationMission = () => {
  const router = useRouter();

  return (
    <section className="w-full text-black pb-10 md:pb-16 3xl:pb-20">
      <div className="mx-auto flex flex-col md:flex-row gap-10 md:gap-20">
        <div className="flex-1">
          <h3 className="mb-4 sub-title !font-mont-bold dark:text-white title-content-gap">
            NO CLOUD DEPENDENCY. <br />
            NO COMPROMISE.
          </h3>
          <h2
            className="title font-bold"
            style={{
              background: "linear-gradient(90deg, #7214FF, #14B7FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Empowering real-time intelligence at the Edge-secure, air-gapped,
            and built for the world’s toughest environments.
          </h2>
        </div>

        {/* Right side */}
        <div className="flex-1 text-base sm:text-[18px] font-poppins font-bold dark:text-white leading-relaxed flex flex-col justify-between">
          <div className="space-y-6">
            <p className="font-poppins-semibold">
              Our advanced Edge AI and storage platforms are engineered for the
              most demanding conditions disconnected, power-denied, and
              communication restricted.
            </p>
            <p className="mt-2 font-poppins-semibold">
              From Rugged & compact devices to petabyte-scale systems:
            </p>
            <div className="mt-2">
              <ul className="list-disc list-inside">
                <li>Onboard AI inferencing for instant insights</li>
                <li>Massive local storage for uninterrupted data capture</li>
                <li>Seamless data mobility across domains</li>
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <button
              className="gradient-bg-btn"
              onClick={() => router.push("/contact")}
            >
              Know More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApplicationMission;
