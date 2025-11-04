"use client";
import Breadcrumb from "@components/global/Breadcrumb";
import ApplicationMission from "./ApplicationMission";
import { useRouter } from "next/navigation";
import { applicationData } from "@app/utils/applicationData";
import Image from "next/image";

export default function ApplicationLayout() {


  const { title, breadcrumbPath, sections } = applicationData['distributed-command-control'];

  const router = useRouter();

  const breadObj = {
    home: "/",
    Solutions: "/solutions",
    [title]: breadcrumbPath,
  };

  return (
    <section className="container-padding md:mb-16 mb-8">
      <div className="pt-10 mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div>

      <section className="md:mb-16 mb-8">
        <ApplicationMission />
      </section>

      <div className="md:py-10 py-4 rounded-[10px] content-threesixty section-block-padding">
        <h2 className="title container-padding md:mb-8 mb-4 text-left text-black dark:text-white">
          {title}
        </h2>

        {sections.map((sec, i) => (
          <div key={i}>
            {i !== 0 && <div className="seperator-x"></div>}

            <div
              className={`flex flex-wrap items-start gap-8 container-padding mb-8 mx-auto ${i % 2 !== 0 ? "flex-row-reverse" : ""
                }`}
            >
              <div className="flex-1 min-w-[220px] max-w-[350px]">
                <div className="relative rounded-[10px] w-full h-auto">
                  <Image
                    src={sec.img}
                    alt={sec.title}
                    width={350}
                    height={250}
                    className="object-cover rounded-[10px]"
                    loading="lazy"
                    quality={75}
                  />
                </div>
              </div>

              <div className="flex-2 min-w-[300px] flex flex-col">
                <p className="text-[24px] leading-[1.15] md:text-[34px] font-mont-bold mb-3 text-black dark:text-white">
                  {sec.imgTitle}
                </p>
                <h3 className="text-[20px] md:text-[26px] font-bold font-poppins mb-3 dark:text-white">
                  {sec.title}
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  {sec.text}
                </p>
                <div
                  className={`md:mt-30 mt-15 flex ${i % 2 == 0 ? "justify-end" : "justify-start"
                    }`}
                >
                  <button onClick={() => {
                    router.push('/contact')
                  }} className="gradient-bg-btn">{sec.btn}</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}