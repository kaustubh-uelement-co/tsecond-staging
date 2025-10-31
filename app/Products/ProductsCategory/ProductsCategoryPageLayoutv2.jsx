import { useState } from "react";

const ProductsCategoryPageLayoutv2 = ({ title, description, imageSrc, capabilities, platforms }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-[900px] mx-auto py-12 px-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-black mb-4">
        {title}
      </h1>
      {/* <p className="text-lg text-gray-800 leading-relaxed mb-8">
        {description}
      </p> */}

      {/* Capabilities Accordion */}
      <div className="space-y-4 mb-12">
        {capabilities.map((item, idx) => (
          <div key={idx}>
            <button
              onClick={() => toggleAccordion(idx)}
              className="w-full text-left flex justify-between items-center py-3 px-4 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              <span className="text-lg font-semibold text-black">
                {item.title}
              </span>
              <span className="text-2xl text-gray-500">
                {openIndex === idx ? "−" : "+"}
              </span>
            </button>
            <div
              className={`overflow-hidden transition-max-h duration-300 ${
                openIndex === idx ? "max-h-40" : "max-h-0"
              }`}
            >
              <p className="px-4 pt-2 pb-4 text-gray-700">{item.content}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Deployment-Ready Platforms */}
      <h2 className="text-2xl font-semibold text-black mb-4">
        Deployment-Ready Platforms
      </h2>
      <ul className="space-y-2">
        {platforms.map((p, i) => (
          <li key={i} className="text-gray-800">
            {/* • <span className="font-medium">{p.title}:</span> {p.description} */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductsCategoryPageLayoutv2;
