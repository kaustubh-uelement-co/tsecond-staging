import React from "react";

const UseCases = ({ heading = "Real-World Use Cases", cases = [] }) => {
  return (
    <section className="bg-[#ffffff] dark:bg-[#0e0e0e] section-block-padding container-padding transition-colors duration-300">
      <h2 className="title mb-8 md:mb-12 text-gray-900 dark:text-gray-100">{heading}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cases.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl p-6 shadow-md border border-[#e6e6e6] dark:border-[#2a2a2a] 
                       bg-gradient-to-br from-[#f9f9f9] to-[#e4e4e4]
                       dark:from-[#1a1a1a] dark:to-[#2b2b2b]
                       hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="font-bold font-poppins-bold md:text-[22px] text-[14px] mb-3 text-gray-900 dark:text-gray-100">
              {item.title}
            </h3>
            <p className="md:text-[16px] text-[13px] mb-3 leading-relaxed text-gray-700 dark:text-gray-300">
              {item.description}
            </p>
            <ul className="list-disc pl-5 text-[15px] space-y-1 text-gray-700 dark:text-gray-300">
              {item.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UseCases;
