"use client";
import Image from "next/image";
import { useState } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Plus, Minus } from "lucide-react"; // icons
import { useRouter } from "next/navigation";
import Select from "react-select";
import { FiDownloadCloud } from "react-icons/fi";

const ProductsCategoryPageLayoutV4 = ({
  tabs,
  tabContent,
  breadObj,
  activeTab,
  setActiveTab,
}) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [openSectionTwo, setOpenSectionTwo] = useState(0);
  const [openDropdown, setOpenDropdown] = useState(false);
  console.log("activeTab", activeTab);
  console.log("tabContent", tabContent);

  const customDropdownOptions = tabs.map((t) => ({
    ...t,
    label: (
      <div className="flex items-center gap-3">
        <span
          className={`text-base font-semibold ${
            t.label === activeTab.label ? "text-black" : "text-gray-700"
          }`}
        >
          {t.label}
        </span>
      </div>
    ),
  }));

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
        {/* <div className="hidden lg:block pt-4 w-full overflow-x-auto container-padding ">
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
        </div> */}

        {/* Dropdown (Mobile) */}
        {/* <div className="block lg:hidden  w-full container-padding">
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
        </div> */}

        {/* Content */}
        <div className="">
          <div className="flex flex-col items-center">
            <div className="flex flex-col bg-[#EEE] dark:bg-[#555] container-padding section-block-padding">
              <section className="w-full text-center flex md:flex-row flex-col gap-10 md:gap-2">
                {/* Image & Description */}
                <div className="text-left md:w-[60%] w-full">
                  <div className="flex w-fit items-center justify-between mx-auto md:mx-0 border border-[#00000080] title-content-gap rounded-[4px] p-1 px-3">
                    <h1 className="text-[16px] md:text-[22px] font-bold text-black dark:text-white font-poppins-bold">
                      {tabContent[activeTab?.label]?.category}
                    </h1>

                    <div className="w-[2px] mx-4 h-12 bg-black opacity-40"></div>

                    <div className="relative">
                      <div
                        onClick={() => setOpenDropdown(!openDropdown)}
                        className="cursor-pointer p-2 rounded-[4px] text-xl font-semibold
      border-2 border-transparent
      bg-clip-padding
      hover:opacity-90
      flex items-center gap-3
      relative
      "
                      >
                        <img
                          src={tabContent[activeTab?.label]?.logoimage}
                          alt=""
                          className="md:max-w-[200px] md:h-[50px] max-w-[100px] w-auto h-[30px] object-contain"
                        />

                        {/* Arrow Icon */}
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="black"
                          strokeWidth="3"
                          className={`transition-transform ${
                            openDropdown ? "rotate-180" : "rotate-0"
                          }`}
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>

                      {/* DROPDOWN MENU */}
                      {openDropdown && (
                        <div className="absolute right-0 mt-3 w-56 bg-white shadow-xl rounded-xl border border-gray-200 z-50">
                          {tabs.map((tab) => (
                            <div
                              key={tab.value}
                              onClick={() => {
                                setOpenDropdown(false);
                                tabActiveHandler(tab); // ← works with your existing logic
                              }}
                              className="px-4 py-3 text-lg hover:bg-gray-100 cursor-pointer"
                            >
                              {tab.label}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <h1 className="text-xl md:text-3xl font-mont-bold text-center md:text-left text-[var(--black-white)]">
                    {tabContent[activeTab?.label]?.hero?.title}
                  </h1>
                  <p className="mt-5 title-content-gap text-[var(--black-white)] text-center md:text-left md:w-[85%] text-xl md:text-2xl w-full font-poppins font-bold">
                    {tabContent[activeTab?.label]?.hero?.desc}
                  </p>
                  <p className="font-poppins-bold text-[var(--black-white)] text-center md:text-left md:text-[18px] text-[15px] md:w-[85%] w-full font-bold">
                    {tabContent[activeTab?.label]?.hero?.desc2}
                  </p>
                </div>
                <div className="flex items-center justify-end py-3 relative md:w-[40%] w-full">
                  <img
                    loading="lazy"
                    src={tabContent[activeTab.label]?.image}
                    alt={activeTab.label}
                    className={`
                  drop-shadow-md h-auto
                  ${
                    tabContent[activeTab.label]?.isCube
                      ? "md:h-16 h-8 w-auto"
                      : tabContent[activeTab.label]?.id === "t2fx"
                      ? "md:h-[200px] h-[100px] md:w-[600px] w-[200px]"
                      : "md:h-[250px] 3xl:h-[350px] h-[125px]"
                  }
                `}
                  />

                  {tabContent[activeTab?.label]?.isAi && (
                    <div className="absolute -top-2 right-1 -translate-x-1/2">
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
                </div>
              </section>
              <p className="md:mt-20 mt-10 text-[var(--black-white)] bg-[#FBFBFB] dark:bg-[#323232] p-8 rounded-[12px] font-poppins md:text-[20px] text-[16px]">
                {tabContent[activeTab?.label]?.hero?.desc3}
              </p>
            </div>

            <div className="container-padding section-block-padding">
              <section className="w-full flex flex-col gap-4 md:gap-6">
                {tabContent[activeTab.label]?.sectionTwo?.map((item, index) => (
                  <div key={index} className="border-[#23222350] border-b">
                    <button
                      onClick={() =>
                        setOpenSectionTwo(
                          openSectionTwo === index ? null : index
                        )
                      }
                      className="text-[18px] text-left sm:text-2xl font-poppins-bold font-bold text-[var(--black-white)] flex justify-between items-center w-full bg-white dark:bg-[#323232] py-3 rounded-[10px]"
                    >
                      {item.title}

                      {openSectionTwo === index ? (
                        <Minus className="w-5 h-5 text-gray-500 dark:text-white" />
                      ) : (
                        <Plus className="w-5 h-5 text-gray-500 dark:text-white" />
                      )}
                    </button>

                    <div
                      className={`overflow-hidden rounded-[10px] transition-all duration-500 ease-in-out bg-white dark:bg-[#323232] ${
                        openSectionTwo === index ? "max-h-50" : "max-h-0"
                      }`}
                    >
                      <div className="mt-1 text-[var(--black-white)] mb-3 md:mb-6">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </section>

              <section className="w-full flex flex-col gap-6 pt-10 md:pt-16 3xl:pt-20">
                <h6
                  className="text-lg sm:text-3xl font-bold font-poppins-bold text-[var(--black-white)]"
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
                    <p className="mt-1 text-[var(--black-white)]">
                      {data.desc}
                    </p>
                  </div>
                ))}
              </section>
            </div>

            {tabContent[activeTab.label]?.deploymentReadyPlatforms?.length >
              0 && (
              <section className="w-full p-6 md:px-20 flex flex-col gap-6 bg-[#EEE] dark:bg-[#555] container-padding section-block-padding">
                <h6
                  className="text-lg sm:text-3xl font-bold font-poppins-bold text-[var(--black-white)]"
                  style={{
                    background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Deployment-Ready Platforms
                </h6>
                <div className="grid md:grid-cols-4 grid-cols-1 gap-4">
                  {tabContent[activeTab.label]?.deploymentReadyPlatforms.map(
                    (data) => (
                      <div
                        key={data.title}
                        className="bg-white dark:bg-[#323232] p-4 rounded-[12px] flex flex-col justify-between items-center"
                      >
                        <h1 className="text-lg sm:text-2xl mb-2 font-poppins-bold text-center font-bold text-[var(--black-white)]">
                          {data.title}
                        </h1>
                        <p className="mt-1 font-poppins text-center dark:text-white">
                          {data.desc}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}

            {tabContent[activeTab.label]?.accordionData && (
              <section
                className={`w-full container-padding min-h-[450px] ${
                  tabContent[activeTab.label]?.deploymentReadyPlatforms
                    ?.length > 0
                    ? "section-block-padding"
                    : "pb-10 md:pb-16 3xl:pb-20"
                }`}
              >
                <h4
                  className="text-lg sm:text-3xl font-bold font-poppins-bold text-[var(--black-white)]"
                  style={{
                    background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Technical Specification
                </h4>

                <div className="mt-8 w-full">
                  {tabContent[activeTab.label]?.accordionData?.map(
                    (item, index) => (
                      <div
                        key={index}
                        className="
            grid grid-cols-[45%_55%]   /* 2 columns always */
            py-4
            border-b dark:border-[#6b6b6b] border-[#00000030]
          "
                      >
                        {/* TITLE */}
                        <div
                          className="
              font-poppins-bold 
              text-[15px] sm:text-[18px] md:text-[20px]
              text-black dark:text-white
              pr-4
              border-r border-[#00000030] dark:border-[#6b6b6b]
              flex items-center
            "
                        >
                          {item.title}
                        </div>

                        {/* VALUE */}
                        <div
                          className="
              text-gray-700 dark:text-gray-300 
              text-[14px] sm:text-[16px] md:text-[17px]
              md:pl-20 pl-6
              flex items-center
            "
                        >
                          {item.content}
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

export default ProductsCategoryPageLayoutV4;
