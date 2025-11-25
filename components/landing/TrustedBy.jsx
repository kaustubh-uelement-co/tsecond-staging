"use client ";
import Image from "next/image";
const grid = {
  row1: [
    { light: "/logosOPT/red.webp", dark: "/logosOPT/dark/red.webp" },
    { light: "/logosOPT/nvidia.webp", dark: "/logosOPT/dark/nvidia.webp" },
    { light: "/logosOPT/bigbear.webp", dark: "/logosOPT/dark/bigbearai.webp" },
    { light: "/logosOPT/dell.webp", dark: "/logosOPT/dark/dell.webp" },
    { light: "/logosOPT/curtiss.webp", dark: "/logosOPT/dark/curtiss.webp" },
    { light: "/logosOPT/aws (1).webp", dark: "/logosOPT/dark/aws.webp" },
    { light: "/logosOPT/boeing.webp", dark: "/logosOPT/dark/bbb.webp" },
    { light: "/logosOPT/ditto.webp", dark: "/logosOPT/dark/ditto.webp" },
    { light: "/logosOPT/ecs.webp", dark: "/logosOPT/dark/ecs.webp" },
  ],
  row2: [
    { light: "/logosOPT/flywheel.webp", dark: "/logosOPT/dark/flydata.webp" },
    { light: "/logosOPT/gsn360.webp", dark: "/logosOPT/dark/gsn.webp" },
    { light: "/logosOPT/hh.webp", dark: "/logosOPT/dark/hh.webp" },
    { light: "/logosOPT/horizon.webp", dark: "/logosOPT/dark/horizon.webp" },
    { light: "/logosOPT/immixgroup.webp", dark: "/logosOPT/dark/immix.webp" },
    { light: "/logosOPT/keycode.webp", dark: "/logosOPT/dark/keycode.webp" },
    { light: "/logosOPT/picture.webp", dark: "/logosOPT/dark/picthure.webp" },
    { light: "/logosOPT/redhorse.webp", dark: "/logosOPT/dark/redchos.webp" },
    { light: "/logosOPT/siemens.webp", dark: "/logosOPT/dark/sims.webp" },
  ],
  row3: [
    { light: "/logosOPT/xma.webp", dark: "/logosOPT/dark/xm12s.webp" },
    { light: "/logosOPT/tds.webp", dark: "/logosOPT/dark/Td.webp" },
    { light: "/logosOPT/stream.webp", dark: "/logosOPT/dark/stremland.webp" },
    { light: "/logosOPT/sphere.webp", dark: "/logosOPT/dark/Sphere.webp" },
    { light: "/logosOPT/sigma.webp", dark: "/logosOPT/dark/sigma.webp" },
    {
      light: "/logosOPT/mobilize.webp",
      dark: "/logosOPT/dark/image (27).webp",
    },
    { light: "/logosOPT/hailo.webp", dark: "/logosOPT/dark/ai.webp" },
    { light: "/logosOPT/esl.webp", dark: "/logosOPT/dark/esl.webp" },
    { light: "/logosOPT/arri.webp", dark: "/logosOPT/dark/arri.webp" },
  ],
  row4: [
    { light: "/logosOPT/caci.webp", dark: "/logosOPT/dark/caci.webp" },
    { light: "/logosOPT/carahsoft.webp", dark: "/logosOPT/dark/ca.webp" },
    { light: "/logosOPT/case.webp", dark: "/logosOPT/dark/case.webp" },
    { light: "/logosOPT/central.webp", dark: "/logosOPT/dark/general.webp" },
    { light: "/logosOPT/delloite.webp", dark: "/logosOPT/dark/deloitte.webp" },
    { light: "/logosOPT/elastic.webp", dark: "/logosOPT/dark/elastic.webp" },
    { light: "/logosOPT/govsmart.webp", dark: "/logosOPT/dark/govsmart.webp" },
    { light: "/logosOPT/bt.webp", dark: "/logosOPT/dark/bt.webp" },
    { light: "/logosOPT/altsys.webp", dark: "/logosOPT/dark/alt.webp" },
  ],
};

const allLogos = Object.values(grid).flat();

const baseCell =
  "flex items-center justify-center bg-[var(--card-bg)] md:min-h-[90px] min-h-[45px] min-w-[45px]";
const borderColor = " border-dotted border-[#808080]/20 ";

const TrustedBy = () => {
  return (
    <>
      <section className="w-full container-padding md:flex justify-center section-block-padding bg-[var(--background)] transition-colors duration-300">
        <div className="w-full">
          {/* Heading */}
          <h1 className="text-left title text-[var(--black-white)] title-content-gap">
            Partnerships & Associations
          </h1>

          {/* Desktop view */}
          <div className="hidden lg:grid md:grid-cols-9 grid-cols-9 grid-rows-4">
            {Object.keys(grid).map((rowKey, rowIndex) =>
              grid[rowKey].map((item, colIndex) => (
                <div
                  key={`${rowKey}-${colIndex}`}
                  className={`${baseCell} border-b-[3px] ${borderColor} ${
                    colIndex !== 8 ? "border-r-[3px]" : ""
                  } ${rowIndex === 3 ? "!border-b-0" : ""}`}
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
                    style={{ height: "auto", width: "auto" }} // <-- ADDED
                    sizes="(min-width: 768px) 100px, 30px"
                  />
                </div>
              ))
            )}
          </div>

          {/* Mobile view */}
          <div className="grid grid-cols-6 grid-rows-6 lg:hidden w-full">
            {allLogos.map((item, idx) => {
              const colIndex = idx % 6;
              const rowIndex = Math.floor(idx / 6);

              return (
                <div
                  key={idx}
                  className={`flex items-center justify-center  border-dotted border-[#808080]/20
                ${colIndex !== 5 ? "border-r-[2px]" : ""} 
                ${rowIndex !== 5 ? "border-b-[2px]" : ""}`}
                >
                  <Image
                    loading="lazy"
                    src={item.light}
                    alt={`Logo mobile-${idx}`}
                    width={45}
                    height={45}
                    className="object-contain max-w-[45px] max-h-[45px] block dark:hidden"
                    style={{ height: "auto", width: "auto" }} // <-- ADDED
                    sizes="45px"
                  />
                  <Image
                    loading="lazy"
                    src={item.dark}
                    alt={`Dark Logo mobile-${idx}`}
                    width={45}
                    height={45}
                    className="object-contain max-w-[45px] max-h-[45px] hidden dark:block"
                    style={{ height: "auto", width: "auto" }} // <-- ADDED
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
