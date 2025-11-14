import Image from "next/image";

const steps = [
  {
    title: "Capture",
    description: "Large volumes of data in any format from any source",
    icon: "/imagesOPT/pioneer/tsecond-circle-īcon-0.webp",
  },
  {
    title: "Inference",
    description:
      "At the edge, leverage AI for the fastest data-driven decision-making",
    icon: "/imagesOPT/pioneer/tsecond-circle-icon-1.webp",
  },
  {
    title: "Process",
    description:
      "At blazing speed, bypassing internet connectivity and its challenges",
    icon: "/imagesOPT/pioneer/tsecond-circle-icon-2.webp",
  },
  {
    title: "Move",
    description:
      "Move data simply, safely and securely via physical transit",
    icon: "/imagesOPT/pioneer/tsecond-circle-icon-3.webp",
  },
  {
    title: "Upload",
    description:
      "To the infrastructure of your choice — cloud or on-premise",
    icon: "/imagesOPT/pioneer/tsecond-circle-icon-4.webp",
  },
];

export default function PioneerAI() {
  return (
    <div className=" w-full flex flex-col items-center justify-center bg-[var(--white-gray)] section-block-padding  px-4">
      <div className="title-content-gap">
        <h2 className="text-center title !font-mont-bold font-bold mb-2 md:!text-[38px] !text-[28px] text-[var(--foreground)]">
          Enabling AI-driven
        </h2>
        <h2
          className="text-center title !font-mont-bold font-bold  md:!text-[38px] !text-[26px]"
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
      <div className="flex flex-col md:flex-row items-center justify-center gap-x-0 md:gap-y-8 w-full">
        {steps.map((step, idx) => (
          <div
            key={step.title}
            className="flex flex-col flex-1  relative z-10 items-center justify-center md:px-2 w-full md:w-auto text-[var(--black-white)]"
          >
            <div
              className={`${idx !== 0 &&
                "w-[3px] h-[100px] [border-left:2px_dotted_#a3a3a3] block md:hidden"
                }`}
            />
            <div
              className="rounded-full relative z-10 w-30 h-30 flex items-center justify-center mb-3"
              style={{}}
            >
              <Image
                loading="lazy"
                src={step.icon}
                alt={step.title}
                width={100}
                height={100}
                className="w-25 h-25 object-contain"
                style={{ width: 'auto', height: 'auto' }}
              />
            </div>
            <h3 className="font-bold font-mont text-lg mb-1">{step.title}</h3>
            <p className="text-sm font-medium text-center max-w-[170px] md:h-[120px]">
              {step.description}
            </p>
            {idx < steps.length - 1 && (
              <>
                <div
                  className="hidden md:block w-[21vw] absolute top-15 left-1/2 -z-10"
                  style={{
                    height: "0px",
                    borderTop: "2px dotted #a3a3a3",
                    zIndex: 0,
                  }}
                />
                {/* <div
                  className="block md:hidden h-50 absolute bottom-0 left-1/2 -z-10"
                  style={{
                    width: "0px",
                    borderLeft: "2px dashed #a3a3a3",
                    transform: "translateX(-50%)",
                  }}
                /> */}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
