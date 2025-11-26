const steps = [
  {
    title: "Capture",
    description: "Large volumes of data in any format from any source",
    icon: "/images/pioneer/tsecond-circle-īcon-0.png",
  },
  {
    title: "Inference",
    description:
      "At the edge, leverage AI for the fastest data-driven decision-making",
    icon: "/images/pioneer/tsecond-circle-icon-1.png",
  },
  {
    title: "Process",
    description:
      "At blazing speed, bypassing internet connectivity and its challenges",
    icon: "/images/pioneer/tsecond-circle-icon-2.png",
  },
  {
    title: "Move",
    description:
      "Move data simply, safely and securely via physical transit",
    icon: "/images/pioneer/tsecond-circle-icon-3.png",
  },
  {
    title: "Upload",
    description:
      "To the infrastructure of your choice, cloud or on-premise",
    icon: "/images/pioneer/tsecond-circle-icon-4.png",
  },
];

export default function PioneerAI() {
  return (
    <div className=" w-full flex flex-col items-center justify-center bg-[var(--background)] pb-18 md:pb-18 3xl:pb-24 pt-4 md:pt-10 3xl:pt-16 px-4">
      <div className="title-content-gap">
        <h2 className="text-center title !font-mont-bold font-bold mb-2 md:!text-[30px] !text-[22px] text-[var(--foreground)]">
          Enabling AI-driven
        </h2>
        <h2
          className="text-center title !font-poppins font-bold  md:!text-[30px] !text-[22px] pb-2"
          style={{
            background: "linear-gradient(90deg, #7214FF, #14B7FF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Decision-making at the Edge
        </h2>
      </div>


      <div className="hidden md:flex flex-row items-center justify-center gap-x-0 md:gap-y-8 w-full md:mt-10">
        {steps.map((step, idx) => (
          <div
            key={step.title}
            className="flex flex-col flex-1  relative z-10 items-center justify-center md:px-2 w-full md:w-auto text-[var(--black-white)]"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-5 text-[6rem] sm:text-[7rem] font-bold text-[#eeeeee] dark:text-[#1e1e1e]/40 pointer-events-none -mt-[5rem] -ml-[2.5rem]">
              {idx + 1}
            </div>
            {/* <div
              className={`${idx !== 0 &&
                "w-[3px] h-[100px] [border-left:2px_dotted_#a3a3a3] block md:hidden"
                }`}
            /> */}
            <div
              className="rounded-full relative z-10 w-30 h-30 flex items-center justify-center mb-3"

            >
              <img
                loading="lazy"
                src={step.icon}
                alt={step.title}
                className="w-25 h-25 object-contain"
              />
            </div>
            <h3 className="font-bold font-poppins-semibold text-[15px] md:text-[17px] 3xl:text-[19px] mb-1">{step.title}</h3>
            <p className="text-[11px] md:text-[13px] 3xl:text-[15px] font-poppins text-center max-w-[170px] md:h-[120px]">
              {step.description}
            </p>
            {idx < steps.length - 1 && (
              <>
                <div
                  className="w-[21vw] absolute top-15 left-1/2 -z-10"
                  style={{
                    height: "0px",
                    borderTop: "3px dotted #80808020",
                    zIndex: 0,
                  }}
                />
              </>
            )}
          </div>
        ))}
      </div>

      {/* mobile view */}
      <div className="flex md:hidden flex-col items-center w-full gap-8 mt-8">

        <div className="flex items-center justify-between gap-2 mb-6 w-full px-4 relative">

          <div className="flex flex-col items-center flex-1 max-w-[140px] relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-5 text-[6rem] sm:text-[7rem] font-bold text-[#eeeeee] dark:text-[#1e1e1e]/40 pointer-events-none -mt-[4rem] -ml-[2.5rem]">
              1
            </div>
            <div className="rounded-full w-20 h-20 flex items-center justify-center mb-2 -mt-[18px] relative z-10">
              <img
                loading="lazy"
                src={steps[0].icon}
                alt={steps[0].title}
                className="w-full h-full object-contain"
              />
            </div>
            <h3 className="font-bold font-poppins-semibold dark:text-white text-[16px] mb-1 text-center">
              {steps[0].title}
            </h3>
            <p className="text-[13px] font-poppins dark:text-white text-center">
              {steps[0].description}
            </p>
          </div>

          {/* Inference */}
          <div className="flex flex-col items-center flex-1 max-w-[140px] relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-5 text-[6rem] sm:text-[7rem] font-bold text-[#eeeeee] dark:text-[#1e1e1e]/40 pointer-events-none -mt-[2.5rem] -ml-[3rem]">
              2
            </div>
            <div className="rounded-full w-20 h-20 flex items-center justify-center mb-2 relative z-10">
              <img
                loading="lazy"
                src={steps[1].icon}
                alt={steps[1].title}
                className="w-full h-full object-contain"
              />
            </div>
            <h3 className="font-bold font-poppins-semibold dark:text-white text-[16px] mb-1 text-center">
              {steps[1].title}
            </h3>
            <p className="text-[13px] font-poppins dark:text-white text-center">
              {steps[1].description}
            </p>
          </div>
        </div>


        {/* Row 2: Process → Move */}
        <div className="flex justify-between gap-2 w-full px-4 mb-6 relative">
          {/* Process */}
          <div className="flex flex-col items-center flex-1 max-w-[140px] relative">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 z-5 text-[6rem] sm:text-[7rem] font-bold  text-[#eeeeee] dark:text-[#1e1e1e]/40 pointer-events-none -mt-[3rem] -ml-[2.5rem]">
              3
            </div>
           
            <div className="rounded-full w-20 h-20 flex items-center justify-center mb-2 relative z-10">
              <img
                loading="lazy"
                src={steps[2].icon}
                alt={steps[2].title}
                className="w-full h-full object-contain"
              />
            </div>
            <h3 className="font-bold font-poppins-semibold dark:text-white text-[16px] mb-1 text-center">
              {steps[2].title}
            </h3>
            <p className="text-[13px] font-poppins dark:text-white text-center">
              {steps[2].description}
            </p>
          </div>

          {/* Move */}
          <div className="flex flex-col items-center flex-1 max-w-[140px] relative">
            <div className="absolute top-0 right-1/2 -translate-x-1/2 z-5 text-[6rem] sm:text-[7rem] font-bold text-[#eeeeee] dark:text-[#1e1e1e]/40 pointer-events-none  -mt-[2.5rem] -mr-[0.5rem]">
              4
            </div>
            <div className="rounded-full w-20 h-20 flex items-center justify-center mb-2 relative z-10">
              <img
                loading="lazy"
                src={steps[3].icon}
                alt={steps[3].title}
                className="w-full h-full object-contain"
              />
            </div>
            <h3 className="font-bold font-poppins-semibold dark:text-white text-[16px] mb-1 text-center">
              {steps[3].title}
            </h3>
            <p className="text-[13px] font-poppins dark:text-white text-center">
              {steps[3].description}
            </p>
          </div>
        </div>

        <div>

          {/* Row 3: Upload (centered) */}
          <div className="flex justify-center w-full ">

            <div className="flex flex-col items-center max-w-[140px] relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-5 text-[6rem] sm:text-[7rem] font-bold text-[#eeeeee] dark:text-[#1e1e1e]/40 pointer-events-none -mt-[3rem] -ml-[2.5rem]">
                5
              </div>
              <div className="rounded-full w-20 h-20 flex items-center justify-center mb-2 relative z-10">
                <img
                  loading="lazy"
                  src={steps[4].icon}
                  alt={steps[4].title}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-bold font-poppins-semibold dark:text-white text-[16px] mb-1 text-center">
                {steps[4].title}
              </h3>
              <p className="text-[13px] font-poppins dark:text-white text-center">
                {steps[4].description}
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
