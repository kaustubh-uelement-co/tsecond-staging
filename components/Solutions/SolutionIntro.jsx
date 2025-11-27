import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const SolutionIntro = ({
  title,
  subtitle,
  description,
  imageSrc,
  features,
}) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container-padding section-block-padding">
      <div className="mx-auto">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Image - 50% width */}
          <div className="w-full lg:w-1/2">
            <img
              src={imageSrc}
              alt="Solution illustration"
              className="w-full h-[200px] lg:h-[330px] 3xl:h-[270px] object-cover rounded-[12px]"
            />
          </div>

          {/* Content - 50% width */}
          <div className="w-full lg:w-1/2 flex flex-col ">
            <h1 className="sub-title font-bold !font-poppins-semibold text-black mb-6 dark:text-white text-center lg:text-left">
              {title}
            </h1>
            <h1 className="!font-poppins text-[16px] md:text-[18px] md:w-[80%] w-full text-[#232323] dark:text-white mb-6 text-center lg:text-left">
              {subtitle}
            </h1>
            <p className="desc text-[#232323] leading-relaxed whitespace-pre-line dark:text-[#ccc] text-center lg:text-left !font-poppins-light">
              {description}
            </p>
          </div>
        </div>

        {/* Accordion Section */}
        <div className="space-y-0">
          {features &&
            features.length > 0 &&
            features.map((feature, index) => (
              <div key={index} className="border-b border-[#23232350]">
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between items-center py-6 text-left transition-colors duration-200"
                >
                  <h3 className="text-xl lg:text-2xl font-bold font-poppins-semibold text-gray-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <div className="flex-shrink-0 ml-4">
                    {openIndex === index ? (
                        <Minus className="md:w-7 md:h-7 h-5 w-5 text-gray-500 dark:text-white ml-2 text-gradient-primary" />
                      ) : (
                        <Plus className="md:w-7 md:h-7 h-5 w-5 text-gray-500 dark:text-white ml-2" />
                      )}
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index
                      ? "max-h-50 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-[#232323] dark:text-[#ccc] text-base lg:text-lg pb-6 leading-relaxed font-poppins-light">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default SolutionIntro;
