"use client";
import Image from "next/image";
import { useState } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Plus, Minus } from "lucide-react"; // icons
import { useRouter } from "next/navigation";
import Select from "react-select";
import { FiDownloadCloud } from "react-icons/fi";

const ProductsCategoryPageLayout = ({
  tabs,
  tabContent,
  breadObj,
  activeTab,
  setActiveTab,
}) => {
  const [openIndex, setOpenIndex] = useState(null);
  const router = useRouter();

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const tabActiveHandler = (tab) => {
    setActiveTab(tab);
    const activeTabCont = tabContent[tab.label];
    router.push(activeTabCont?.to);
  };

  return (
    <div>
      <div className="pt-10 mb-12">
        <Breadcrumb breadObj={breadObj} />
      </div>

      <div className="pb-8 sm:pb-10 ">
        {/* Tabs (Desktop) */}
        <div className="hidden lg:block pt-4 w-full overflow-x-auto container-padding ">
          <ul id="tabs" className="dark:!bg-[#333] min-w-[700px] flex">
            {tabs.map((cat) => (
              <li
                key={cat.value}
                id={cat.value === activeTab.value ? "current" : ""}
              >
                <a
                  href="#"
                  data-id={cat.label}
                  onClick={(e) => {
                    e.preventDefault();
                    tabActiveHandler(cat);
                  }}
                  className="px-4 py-2 whitespace-nowrap"
                >
                  {cat.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Dropdown (Mobile) */}
        <div className="block lg:hidden  w-full container-padding">
          <div className="my-4">
            <Select
              value={activeTab}
              onChange={(selected) => tabActiveHandler(selected)}
              options={tabs}
              className="w-full"
              isSearchable={false}
              classNamePrefix="custom-select"
              menuPortalTarget={document.body}
              styles={{
                control: (base, state) => ({
                  ...base,
                  borderRadius: "0.5rem",
                  borderColor: state.isFocused ? "#667eea" : "#D1D5DB",
                  padding: "2px 4px",
                  fontSize: "0.875rem",
                  backgroundColor: "var(--white-gray)",
                  boxShadow: state.isFocused ? "0 0 0 2px #667eea33" : "none",
                  "&:hover": { borderColor: "#667eea" },
                  minHeight: "40px",
                  zIndex: 20,
                }),
                menuPortal: (base) => ({
                  ...base,
                  zIndex: 9999,
                }),
                menu: (base) => ({
                  ...base,
                  borderRadius: "0.5rem",
                  marginTop: "4px",
                  backgroundColor: "white",
                  border: "1px solid #D1D5DB",
                }),
                option: (base, state) => ({
                  ...base,
                  fontSize: "0.875rem",
                  backgroundColor: state.isSelected
                    ? "#667eea"
                    : state.isFocused
                      ? "#E0E7FF"
                      : "white",
                  color: state.isSelected ? "white" : "#111827",
                  cursor: "pointer",
                }),
              }}
            />
          </div>
          {/* <ul id="tabs" className="dark:!bg-[#333] pointer-events-none">
              <li className="current">
                <a href="">{activeTab.label}</a>
              </li>
            </ul> */}
        </div>

        {/* Content */}
        <div className="container-padding">
          <div className="flex flex-col items-center tab-content rounded-b-[10px] md:rounded-tr-[10px] rounded-t-[10px] md:rounded-tl-[0px] bg-white dark:bg-[#555]">
            {/* <div className="gradient-btn-wrapper min-w-[170px] md:min-w-0 absolute right-5 top-5">
              <button
                className="gradient-btn flex items-center justify-center gap-2 min-w-[200px] md:min-w-0"
              >
                <FiDownloadCloud />
                Datasheet
              </button>
            </div> */}
            <section className="w-full text-center p-6 md:px-20 max-w-[1200px]">
              {/* Image & Description */}
              <div className="grid place-content-center py-3 bg-[url('/productsOPT/circles.webp')] bg-no-repeat bg-center relative">
                <Image
                  loading="lazy"
                  src={tabContent[activeTab.label]?.image}
                  alt={activeTab.label}
                  width={tabContent[activeTab.label]?.id === "t2fx" ? 500 : 250}
                  height={
                    tabContent[activeTab.label]?.id === "t2fx" ? 200 : 250
                  }
                  className={`drop-shadow-md
    ${tabContent[activeTab.label]?.isCube
                      ? "mx-auto md:h-16 h-8 md:my-8 my-6"
                      : tabContent[activeTab.label]?.id === "t2fx"
                        ? "h-[100px] md:h-[200px] md:w-[500px] w-[300px]"
                        : "h-[170px] md:h-[250px]"
                    }
  `}
                />

                {tabContent[activeTab?.label]?.isAi && (
                  <div className="absolute -top-2 right-1/3 -translate-x-1/2">
                    <Image
                      loading="lazy"
                      src="/landingOPT/Ailogo.webp"
                      alt="AI Logo"
                      width={40}
                      height={40}
                      className="w-10 z-10"
                    />
                  </div>
                )}

                {/* {tabContent[activeTab?.label]?.isCube && (
                  <div className="absolute top-72 -right-8 -translate-x-1/2">
                    <Image
                      loading="lazy"
                      src="/landingOPT/cube-logos.webp"
                      alt="Cube Logo"
                      width={240}
                      height={240}
                      className="w-60 z-10"
                    />
                  </div>
                )} */}

              </div>
              {/* <h2 className="title mt-4 md:mt-10 dark:text-white title-content-gap">
                {activeTab?.label}
              </h2> */}
              <img
                loading="lazy"
                src={tabContent[activeTab?.label]?.logoimage}
                alt={`${activeTab?.label} logo`}
                className={`
                    mx-auto md:my-8 my-6 
                    ${tabContent[activeTab?.label]?.isCube
                    ? "md:h-24 h-14 md:w-auto w-auto"   
                    : "md:h-16 h-8 md:w-auto w-auto"     
                  }
                `}
              />
              {/* <p className="mt-2 leading-[1.5] text-[#555] dark:text-gray-300">
                {tabContent[activeTab?.label]?.description}
              </p> */}
              {/* <div className="gradient-btn-wrapper w-[170px] md:mt-4 mx-auto">
                <button
                  className="gradient-btn flex items-center justify-center gap-2 w-[170px] md:min-w-0"
                  onClick={() => window.open(tabContent[activeTab?.label]?.datasheet, "_blank")}
                >
                  <FiDownloadCloud />
                  Datasheet
                </button>
              </div> */}

              <div className="text-left ">
                <h1 className="text-xl md:text-3xl font-mont-bold text-[var(--black-white)]">
                  {tabContent[activeTab?.label]?.hero?.title}
                </h1>
                <p className="mt-1 text-[var(--black-white)] md:w-[70%] w-full font-poppins font-bold">
                  {tabContent[activeTab?.label]?.hero?.desc}
                </p>
                <p className="mt-5 text-[var(--black-white)] md:text-[18px] text-[15px] md:w-[80%] w-full font-bold">
                  {tabContent[activeTab?.label]?.hero?.desc2}
                </p>
                <p className="mt-3 text-[var(--black-white)]">
                  {tabContent[activeTab?.label]?.hero?.desc3}
                </p>
              </div>
            </section>

            <section className="w-full p-6 md:px-20 max-w-[1200px] flex flex-col gap-6">
              {tabContent[activeTab.label]?.sectionTwo?.map((data) => (
                <div key={data.title}>
                  <h1 className="text-lg sm:text-2xl font-poppins-bold font-bold text-[var(--black-white)]">
                    {data.title}
                  </h1>
                  <p className="mt-1 text-[var(--black-white)]">{data.desc}</p>
                </div>
              ))}
            </section>
            <section className="w-full p-6 md:px-20 max-w-[1200px] section-block-pading flex flex-col gap-6">
              <h6
                className="text-lg sm:text-3xl font-bold text-[var(--black-white)]"
                style={{
                  background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Key Capabilities
              </h6>
              {tabContent[activeTab.label]?.keycapabilities?.map((data) => (
                <div key={data.title}>
                  <h1 className="text-lg sm:text-2xl font-poppins-bold font-bold text-[var(--black-white)]">
                    {data.title}
                  </h1>
                  <p className="mt-1 text-[var(--black-white)]">{data.desc}</p>
                </div>
              ))}
            </section>
            {tabContent[activeTab.label]?.deploymentReadyPlatforms?.length >
              0 && (
                <section className="w-full p-6 md:px-20 max-w-[1200px] flex flex-col gap-6">
                  <h6
                    className="text-lg sm:text-3xl font-bold text-[var(--black-white)]"
                    style={{
                      background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Deployment-Ready Platforms
                  </h6>
                  {tabContent[activeTab.label]?.deploymentReadyPlatforms.map(
                    (data) => (
                      <div key={data.title}>
                        <h1 className="text-lg sm:text-2xl font-poppins-bold font-bold text-[var(--black-white)]">
                          {data.title}
                        </h1>
                        <p className="mt-1">{data.desc}</p>
                      </div>
                    )
                  )}
                </section>
              )}

            {tabContent[activeTab.label]?.accordionData && (
              <section className="w-full p-6 md:px-20 max-w-[1200px] min-h-[450px] section-block-padding">
                <h4 className="text-lg sm:text-3xl font-semibold text-[var(--black-white)] text-center">
                  Technical Specification
                </h4>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 items-start ">
                  {tabContent[activeTab.label]?.accordionData?.map(
                    (item, index) => (
                      <div
                        key={index}
                        style={{
                          boxShadow: "var(--shadow-neomorphism--white-bg)",
                        }}
                        className=" rounded-[10px] shadow-sm  "
                      >
                        {/* Accordion Header */}
                        <button
                          onClick={() => toggleAccordion(index)}
                          className="flex rounded-[10px] justify-between items-center bg-white dark:bg-[#323232] w-full px-4 py-3 text-left text-gray-800 dark:text-white font-bold font-poppins"
                        >
                          {item.title}
                          {openIndex === index ? (
                            <Minus className="w-5 h-5 text-gray-500 dark:text-white" />
                          ) : (
                            <Plus className="w-5 h-5 text-gray-500 dark:text-white" />
                          )}
                        </button>

                        {/* Accordion Content with Smooth Animation */}
                        <div
                          className={`overflow-hidden rounded-[10px] transition-all duration-500 ease-in-out bg-white dark:bg-[#323232] ${openIndex === index ? "max-h-40" : "max-h-0"
                            }`}
                        >
                          <div className="px-4 pb-4 text-gray-600 dark:text-gray-300 text-sm text-left">
                            {item.content}
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}

            {tabContent[activeTab.label]?.datasheet && (
              <div className="gradient-btn-wrapper min-w-[170px] mb-12 md:min-w-0">
                <button
                  className="gradient-btn flex items-center justify-center gap-2 min-w-[170px] md:min-w-0"
                  onClick={() =>
                    window.open(
                      `${tabContent[activeTab.label]?.datasheet}`,
                      "_blank"
                    )
                  }
                >
                  <FiDownloadCloud />
                  Datasheet
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsCategoryPageLayout;
