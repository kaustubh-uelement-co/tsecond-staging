"use client";
import { useRouter } from "next/navigation";

export default function FeaturesSection() {
  const router = useRouter();
  return (
    <div className="section-block-padding">
      <section
        className="flex  flex-col items-center container-padding bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300"
        style={{
          height: "calc(100vh - var(--navbar-height))",
        }}
      >
        <div className="w-full title-content-gap">
          {/* heading */}
          <h1 className="text-left title !text-[18px] md:!text-[38px]">
            Where Tsecond Delivers Impact
          </h1>
        </div>

        {/* Image grid */}
        <div className="flex-1  max-h-full overflow-hidden grid grid-cols-1 lg:grid-cols-4 gap-3 w-full">
          {/* Column 1 */}
          <div
            className="lg:col-span-1 relative group overflow-hidden rounded-[10px]"
            onClick={() => router.push("/solutions/federal-defence")}
          >
            {/* Background */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: "url('/landingOPT/defence.webp')" }}
            />
            <div className="absolute inset-0 bg-black/30"></div>

            <span className="absolute top-2 left-2 p-2 text-white font-poppins font-semibold text-[20px] z-10">
              Federal & Defence
            </span>

            {/* Description overlay */}
            <div className="absolute bottom-0 left-0 w-full bg-black/50 h-fit text-white p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10">
              <p className="text-[16px] 3xl:text-[22px]">
                We deliver mission-critical EdgeAI infrastructure designed
                specifically for federal agencies and defense organizations
                through our comprehensive BRYCK® platform ecosystem and
                specialized data transport services
              </p>
            </div>
          </div>

          {/* Column 2 */}
          <div
            className="lg:col-span-1 relative group overflow-hidden rounded-[10px]"
            onClick={() => router.push("/solutions/aerospace")}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: "url('/landingOPT/aerospace.webp')" }}
            />
            <div className="absolute inset-0 bg-black/30"></div>

            <span className="absolute top-2 left-2 p-2 text-white font-poppins font-semibold text-[20px] z-10">
              Aerospace
            </span>

            <div className="absolute bottom-0 left-0 w-full bg-black/50 h-fit text-white p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10">
              <p className="text-[16px] 3xl:text-[22px]">
                Our specialized EdgeAI solutions elevate safety, efficiency, and
                innovation across the industry through the ruggedized BRYCK®
                platform—air-gapped for secure airborne and space applications
              </p>
            </div>
          </div>

          {/* Column 3 & 4 */}
          <div className="lg:col-span-2 flex flex-col gap-4 max-h-full">
            {/* Top row */}
            <div className="grid grid-cols-2 gap-3 flex-1">
              <div
                className="relative group overflow-hidden rounded-[10px]"
                onClick={() => router.push("/solutions/manufacturing")}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: "url('/landingOPT/manufacturing.webp')",
                  }}
                />
                <div className="absolute inset-0 bg-black/30"></div>

                <span className="absolute top-2 left-2 p-2 text-white font-poppins font-semibold text-[20px] z-10">
                  Manufacturing
                </span>
                <div className="absolute bottom-0 left-0 w-full bg-black/50 h-fit text-white p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10">
                  <p className="text-[14px] 3xl:text-[22px]">
                    Our Solution empowers smart manufacturing through ruggedized
                    EdgeAI solutions that bring real-time intelligence directly
                    to the factory floor.
                  </p>
                </div>
              </div>

              <div
                className="relative group overflow-hidden rounded-[10px]"
                onClick={() => router.push("/solutions/media-entertainment")}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: "url('/landingOPT/energy.webp')" }}
                />
                <div className="absolute inset-0 bg-black/30"></div>

                <span className="absolute top-2 left-2 p-2 text-white font-poppins font-semibold text-[20px] z-10">
                  Energy
                </span>
                <div className="absolute bottom-0 left-0 w-full bg-black/50 h-fit text-white p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10">
                  <p className="text-[14px] 3xl:text-[22px]">
                    Our BRYCK® platform delivers energy-efficient EdgeAI
                    infrastructure ideally suited for energy sector operations.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom row */}
            <div className="grid grid-cols-2 gap-3 flex-1">
              <div
                className="relative flex-1 group overflow-hidden rounded-[10px]"
                onClick={() => router.push("/solutions/enterprise")}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: "url('/landingOPT/enterprise.webp')" }}
                />
                <div className="absolute inset-0 bg-black/30"></div>

                <span className="absolute top-2 left-2 p-2 text-white font-poppins font-semibold text-[20px] z-10">
                  Enterprise
                </span>
                <div className="absolute bottom-0 left-0 w-full bg-black/50 h-fit text-white p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10">
                  <p className="text-[14px] 3xl:text-[24px]">
                    We deliver comprehensive enterprise-grade EdgeAI
                    infrastructure designed to accelerate data center
                    modernization.
                  </p>
                </div>
              </div>
              <div
                className="relative flex-1 group overflow-hidden rounded-[10px]"
                onClick={() => router.push("/solutions/energy")}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: "url('/landingOPT/vegas-sphere.webp')",
                  }}
                />
                <div className="absolute inset-0 bg-black/30"></div>

                <span className="absolute top-2 left-2 p-2 text-white font-poppins font-semibold text-[20px] z-10">
                  M&E
                </span>
                <div className="absolute bottom-0 left-0 w-full bg-black/50 h-fit text-white p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10">
                  <p className="text-[14px] 3xl:text-[24px]">
                    Solutions equips media and entertainment teams with rugged
                    AI-powered platforms for ultra-fast, secure data capture,
                    processing and mobility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
