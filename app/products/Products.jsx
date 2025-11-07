"use client";
import Breadcrumb from "@components/global/Breadcrumb"
import TeamCarousel from "@components/TeamCarousel/TeamCarousel";
import { useRouter } from "next/navigation";

const Products = () => {
  const router = useRouter();
  console.log("in products component");
  

  const breadObj = {
    home: "/",
    products: "/products",
  };

  return (
    <div className=" bg-[var(--white-gray)]">
      <div className="pt-10 mb-12">
        <Breadcrumb breadObj={breadObj} />
      </div>

      <section className="w-full text-[var(--darkGray-white)] px-6 md:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 md:gap-12 max-w-7xl mx-auto py-6 sm:py-10 mb-6">
        <div className="flex-1">
          <h1 className="title sm:pb-3">
            Our <span className="">Solutions</span>
          </h1>
          <h5 className="mt-2 text-[18px] md:text-[24px] font-semibold leading-tight">
            Where Tsecond delivers impact with innovation and reliability.
          </h5>
        </div>
        <div className="flex-1 space-y-4 md:space-y-6">
          <p className="text-gray-600 dark:text-gray-400">
            Tsecond delivers impactful solutions across diverse sectors,
            including Media &amp; Entertainment, Enterprise, Federal &amp;
            Defence, Manufacturing, and Aerospace.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Focus on innovation, security, and scalability, our technology
            empowers organizations to manage critical data efficiently, enhance
            performance, and drive digital transformation tailored to their
            industry needs.
          </p>
          <button
            className="gradient-bg-btn"
            onClick={() => router.push("/solutions")}
          >
            Know More
          </button>
        </div>
      </section>

      <section className="flex flex-col items-center justify-center bg-gray-100 dark:bg-black relative overflow-hidden py-16 transition-colors duration-300">
        <h1 className="title capitalize tracking-tight text-center dark:text-white">
          our products
        </h1>
        <p className="mt-2 md:mt-4 text-gray-600 dark:text-gray-400 desc max-w-2xl text-center px-4">
          BRYCK is a low SWaP, high-performance, petabyte-scale mobile data
          solution, that weighs only 14 lbs. It captures an impressive 1
          petabyte of data in the compact form factor of a construction brick.
        </p>

        <div className="container-padding w-full">
          <TeamCarousel />
        </div>
      </section>

      <section className="relative w-full flex items-center justify-center text-white px-6 md:px-20 bg-cover bg-center bg-[url(/publicOPT/cloud-bg.webp)] py-10 border-b border-b-gray-700">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 w-full flex flex-col items-start gap-6 sm:gap-8">
          <div className="title">
            Our <span className="text-purple-400">Applications</span>
          </div>
          <div className="sub-title">
            Capture. Store. Move. <br /> Without limits.
          </div>
          <div className="bg-white/20 p-2 rounded-[10px] backdrop-blur-[4px]">
            <div className="p-6 rounded-[10px] bg-black/50 backdrop-blur-md max-w-md">
              <p className="text-gray-200">
                Bridge the gap between legacy data and modern infrastructure by
                enabling seamless integration, secure migration, and real-time
                accessibility.
              </p>
              <p className="text-gray-200 mt-4">
                Empowering organizations to unlock the full value of their
                information assets and accelerate transformation with
                confidence.
              </p>
            </div>
          </div>
          <button
            className="gradient-bg-btn"
            onClick={() => router.push("/applications")}
          >
            Learn more
          </button>
        </div>
      </section>
    </div>
  );
};

export default Products;
