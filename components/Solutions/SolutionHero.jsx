import SolutionFeature from "./SolutionFeature";
import Image from "next/image";

function SolutionHero({ title, imageSrc, features, activeFeature = 0 }) {
  return (
    <div className="relative w-full bg-gradient-to-r from-primary to-secondary text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image loading="lazy" src={imageSrc} alt={title} fill sizes="100vw" className="object-cover w-full h-full" />
      </div>
      <div className="absolute inset-0 w-full bg-black/10"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col md:flex-row">
        {/* Left side - Title */}
        <div className="flex-1 flex items-start justify-start pt-8 text-center md:text-left">
          <h1 className="title mb-4 capitalize text-2xl md:text-4xl lg:text-5xl font-bold">
            {title}
          </h1>
        </div>

        {/* Right side - Features Box */}
        <div className="flex-1 flex items-center justify-center md:mt-8">
          <div
            className="
              bg-[#D4D4D41A] 
              backdrop-blur-[35px] 
              p-4 sm:p-6
              rounded-[10px] 
              shadow-lg
              flex flex-col items-center
              w-full 
              max-w-full sm:max-w-md
              min-h-[300px] sm:h-80 md:h-100
              mb-6 md:mb-8
              border-2 border-[#D4D4D41A]
            "
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className={`w-full m-2 md:m-4 flex ${index % 2 === 0 ? "justify-start" : "justify-end"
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

export default SolutionHero;
