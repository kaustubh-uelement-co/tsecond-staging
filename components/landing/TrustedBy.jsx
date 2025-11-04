"use client "
import Image from "next/image";
const grid = {
  row1: [
    { light: "/logos/red.png", dark: "/logos/dark/red.png" },
    { light: "/logos/nvidia.png", dark: "/logos/dark/nvidia.png" },
    { light: "/logos/bigbear.png", dark: "/logos/dark/bigbearai.png" },
    { light: "/logos/dell.png", dark: "/logos/dark/dell.png" },
    { light: "/logos/curtiss.png", dark: "/logos/dark/curtiss.png" },
    { light: "/logos/aws (1).png", dark: "/logos/dark/aws.png" },
    { light: "/logos/boeing.png", dark: "/logos/dark/bbb.png" },
    { light: "/logos/ditto.png", dark: "/logos/dark/ditto.png" },
    { light: "/logos/ecs.png", dark: "/logos/dark/ecs.png" },
  ],
  row2: [
    { light: "/logos/flywheel.png", dark: "/logos/dark/flydata.png" },
    { light: "/logos/gsn360.png", dark: "/logos/dark/gsn.png" },
    { light: "/logos/hh.png", dark: "/logos/dark/hh.png" },
    { light: "/logos/horizon.png", dark: "/logos/dark/horizon.png" },
    { light: "/logos/immixgroup.png", dark: "/logos/dark/immix.png" },
    { light: "/logos/keycode.png", dark: "/logos/dark/keycode.png" },
    { light: "/logos/picture.png", dark: "/logos/dark/picthure.png" },
    { light: "/logos/redhorse.png", dark: "/logos/dark/redchos.png" },
    { light: "/logos/siemens.png", dark: "/logos/dark/sims.png" },
  ],
  row3: [
    { light: "/logos/xma.png", dark: "/logos/dark/xm12s.png" },
    { light: "/logos/tds.png", dark: "/logos/dark/Td.png" },
    { light: "/logos/stream.png", dark: "/logos/dark/stremland.png" },
    { light: "/logos/sphere.png", dark: "/logos/dark/Sphere.png" },
    { light: "/logos/sigma.png", dark: "/logos/dark/sigma.png" },
    { light: "/logos/mobilize.png", dark: "/logos/dark/image (27).png" },
    { light: "/logos/hailo.png", dark: "/logos/dark/ai.png" },
    { light: "/logos/esl.png", dark: "/logos/dark/esl.png" },
    { light: "/logos/arri.png", dark: "/logos/dark/arri.png" },
  ],
  row4: [
    { light: "/logos/caci.png", dark: "/logos/dark/caci.png" },
    { light: "/logos/carahsoft.png", dark: "/logos/dark/ca.png" },
    { light: "/logos/case.png", dark: "/logos/dark/case.png" },
    { light: "/logos/central.png", dark: "/logos/dark/general.png" },
    { light: "/logos/delloite.png", dark: "/logos/dark/deloitte.png" },
    { light: "/logos/elastic.png", dark: "/logos/dark/elastic.png" },
    { light: "/logos/govsmart.png", dark: "/logos/dark/govsmart.png" },
    { light: "/logos/bt.png", dark: "/logos/dark/bt.png" },
    { light: "/logos/altsys.png", dark: "/logos/dark/alt.png" },
  ],
};

const allLogos = Object.values(grid).flat();

const baseCell =
  "flex items-center justify-center bg-[var(--card-bg)] md:min-h-[90px] min-h-[45px] min-w-[45px]";
const borderColor = "!border-[#CECECE] dark:border-gray-700";

const TrustedBy = () => {
  return (
    <>
      <section className="w-full container-padding md:flex justify-center section-block-padding bg-[var(--background)] transition-colors duration-300">
        <div className="w-full">
          {/* Heading */}
          <h1 className="text-left title text-[var(--black-white)] title-content-gap">
            Partnerships & Associations
          </h1>

          {/* Grid - 9 logos per row */}
          <div className="hidden md:grid md:grid-cols-9 grid-cols-9 grid-rows-4">
            {Object.keys(grid).map((rowKey, rowIndex) =>
              grid[rowKey].map((item, colIndex) => (
                <div
                  key={`${rowKey}-${colIndex}`}
                  className={`${baseCell} border-b ${borderColor} ${colIndex !== 8 ? "border-r" : ""
                    } ${rowIndex === 3 ? "border-b-0" : ""}`}
                >
                  <Image
                    loading="lazy"
                    src={item.light}
                    alt={`Logo ${rowKey}-${colIndex}`}
                    width={100}
                    height={60}
                    className="object-contain md:max-w-[100px] md:max-h-[60px] max-h-[30px] max-w-[30px] block dark:hidden"
                    style={{ height: "auto", width: "auto" }}
                    sizes="(min-width: 768px) 100px, 30px"
                  />
                  {/* Dark Mode */}
                  <Image
                    loading="lazy"
                    src={item.dark}
                    alt={`Logo ${rowKey}-${colIndex}`}
                    width={100}
                    height={60}
                    className="object-contain md:max-w-[100px] md:max-h-[60px] max-h-[30px] max-w-[30px] hidden dark:block"
                    style={{ height: "auto", width: "auto" }}   // <-- ADDED
                    sizes="(min-width: 768px) 100px, 30px"
                  />
                </div>
              ))
            )}
          </div>

          <div className="grid grid-cols-6 grid-rows-6 md:hidden w-full">
            {allLogos.map((item, idx) => {
              const colIndex = idx % 6;
              const rowIndex = Math.floor(idx / 6);

              return (
                <div
                  key={idx}
                  className={`flex items-center justify-center border-gray-300
                ${colIndex !== 5 ? "border-r" : ""} 
                ${rowIndex !== 5 ? "border-b" : ""}`}
                >
                  <Image
                    loading="lazy"
                    src={item.light}
                    alt={`Logo mobile-${idx}`}
                    width={45}
                    height={45}
                    className="object-contain max-w-[45px] max-h-[45px] block dark:hidden"
                    style={{ height: "auto", width: "auto" }}   // <-- ADDED
                    sizes="45px"
                  />
                  <Image
                    loading="lazy"
                    src={item.dark}
                    alt={`Dark Logo mobile-${idx}`}
                    width={45}
                    height={45}
                    className="object-contain max-w-[45px] max-h-[45px] hidden dark:block"
                    style={{ height: "auto", width: "auto" }}   // <-- ADDED
                    sizes="45px"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* <section className="w-full block md:hidden container-padding justify-center section-block-padding bg-[var(--background)] transition-colors duration-300">
        <div className="w-full">
          Heading
          <h1 className="text-left title text-[var(--black-white)] pb-3">
            Trusted Alliances
          </h1>
          <div className="text-[20px] font-roboto text-[#CECECE] pb-3">
            Our valued partners and collaborators who fuel our journey of
            innovation and success.
          </div>

          Open grid
          <div className="grid grid-cols-5 grid-rows-4">
            Row 1
            <div className="col-span-5">
              <Marquee direction="right" speed={20} gradient={false}>
                {grid.row1.map((item, col) => (
                  <div key={`r1-${col}`} className={`${baseCell} `}>
                    <Image
                    loading="lazy"
                      src={item}
                      alt={`Logo r1-${col}`}
                      width={160}
                      height={90}
                      className="object-contain md:max-w-[160px] md:max-h-[90px] max-h-[50px] max-w-[50px] mx-6 3xl:mx-10"
                    />
                  </div>
                ))}
              </Marquee>
            </div>

            Row 2
            <div className="col-span-5">
              <Marquee direction="left" speed={20} gradient={false}>
                {grid.row2.map((item, col) => (
                  <div
                    key={`r2-${col}`}
                    className={`${baseCell} !border-[#CECECE] dark:border-gray-700 ${
                      col !== 4 ? "" : ""
                    }`}
                  >
                    <Image
                    loading="lazy"
                      src={item}
                      alt={`Logo r2-${col}`}
                      width={160}
                      height={90}
                      className="object-contain md:max-w-[160px] md:max-h-[90px] max-h-[50px] max-w-[50px] mx-6 3xl:mx-10"
                    />
                  </div>
                ))}
              </Marquee>
            </div>

            Row 3
            <div className="col-span-5">
              <Marquee direction="right" speed={20} gradient={false}>
                {grid.row3.map((item, col) => (
                  <div
                    key={`r3-${col}`}
                    className={`${baseCell}  !border-[#CECECE] dark:border-gray-700 ${
                      col !== 4 ? "" : ""
                    }`}
                  >
                    <Image
                    loading="lazy"
                      src={item}
                      alt={`Logo r3-${col}`}
                      width={160}
                      height={90}
                      className="object-contain md:max-w-[160px] md:max-h-[90px] max-h-[50px] max-w-[50px] mx-6 3xl:mx-10"
                    />
                  </div>
                ))}
              </Marquee>
            </div>

            Row 4
            <div className="col-span-5">
              <Marquee direction="left" speed={20} gradient={false}>
                {grid.row4.map((item, col) => (
                  <div key={`r4-${col}`} className={`${baseCell}`}>
                    <Image
                    loading="lazy"
                      src={item}
                      alt={`Logo r4-${col}`}
                      width={160}
                      height={90}
                      className="object-contain md:max-w-[160px] md:max-h-[90px] max-h-[50px] max-w-[50px] mx-6 3xl:mx-10"
                    />
                  </div>
                ))}
              </Marquee>
            </div>
          </div>
        </div>
      </section>  */}
    </>
  );
};

export default TrustedBy;
