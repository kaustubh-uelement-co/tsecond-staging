import SolutionFeature from "./SolutionFeature";
import Image from "next/image";

function SolutionHeroV2({
  title,
  subtitle,
  imageSrc,
  features,
  activeFeature = 0,
}) {
  return (
    <div className="relative w-full bg-gradient-to-r from-primary to-secondary text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          loading="lazy"
          src={imageSrc}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover w-full h-full"
        />
      </div>
      <div className="absolute inset-0 w-full bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col md:flex-row items-center">
        {/* Left side - Title */}
        <div className="flex flex-col justify-center py-8 md:w-1/2 w-full text-center md:text-left">
          <h1 className="title mb-4 capitalize !text-white">{title}</h1>
          <div className="sub-title !text-white">{subtitle}</div>
        </div>

        {/* Right side - Features Box */}
        <div className="flex-1 flex items-center justify-center md:my-8 md:w-1/2 w-full">
          <div
            className="
              px-6 sm:px-10 md:px-12
              mb-8 md:mb-0
              rounded-lg 
              shadow-lg
              flex flex-col items-center justify-center gap-4
              w-full 
              max-w-full sm:max-w-md 
              min-h-[250px] sm:h-80 md:h-100
              border-2 border-[#fff]
            "
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className={`w-full mx-2 md:mx-4  flex justify-start items-center ${
                  index !== features.length - 1 ? "border-b border-white" : ""
                }`}
              >
                <SolutionFeature
                  title={feature}
                  isActive={index === activeFeature}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SolutionHeroV2;
