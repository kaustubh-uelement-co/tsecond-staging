import React from "react";
import Image from "next/image";

const RecommendedProducts = ({
  heading = "Recommended Products",
  products = [],
}) => {
  return (
    <section className="bg-[#ffffff] dark:bg-[#0e0e0e] section-block-padding container-padding transition-colors duration-300">
      <h2 className="title mb-8 md:mb-12 text-gray-900 dark:text-gray-100">
        {heading}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl bg-gradient-to-br from-[#f9f9f9] to-[#e6e6e6]
                       dark:from-[#1a1a1a] dark:to-[#2b2b2b]
                       border border-[#e6e6e6] dark:border-[#2a2a2a]
                       p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex flex-col items-center justify-center">
              <div className="relative h-28 mb-3">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain"
                  loading="lazy"
                  quality={75}
                />
              </div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 text-center">
                {item.name}
              </h3>
            </div>

            <p className="text-[15px] text-gray-700 dark:text-gray-300 text-center mb-5">
              {item.description}
            </p>

            <div className="flex justify-center">
              <a
                href={item.link || "#"}
                className="px-6 py-2 rounded-full text-white text-[15px] font-medium
                           bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6]
                           hover:opacity-90 transition"
              >
                Explore
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecommendedProducts;
