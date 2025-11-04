import Image from "next/image";

const SolutionIntro = ({ title, description, imageSrc,features }) => {
  return (
    <section className="container-padding py-10 md:py-16 3xl:py-20">
      <div className="flex md:flex-row flex-col w-full gap-4">
        <div className=" w-full flex flex-col flex-1">
          <span className="title dark:text-white title-content-gap">
            {title}
          </span>
          <span className="text-[14px] text-[var(--muted)] md:text-[20px] font-bold font-poppins 3xl:max-w-[90%] 3xl:leading-[1.75] leading-[1.5] md:max-w-[95%]">
            {description}
          </span>

          {/* Features Section */}
          {features && features.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-1 gap-6 mt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col">
                  <h3 className="text-[16px] md:text-[19px] font-bold font-poppins-bold text-black dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[14px] dark:text-white md:text-[18px] text-black font-poppins leading-[1.5]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* <div className="md:w-1/2 w-full flex-1 items-end justify-end flex">
          <Image
           loding="lazy"
            src={imageSrc}
            className="object-contain w-auto md:max-h-screen rounded-[10px]"
            width={500}
            height={800}
            alt="Solution illustration"
          />

        </div> */}
      </div>
    </section>
  );
};

export default SolutionIntro;
