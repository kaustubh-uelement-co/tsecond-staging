import { useState } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Plus, Minus } from "lucide-react"; // icons
import Image from "next/image";
import { useNavigate } from "react-router";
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
  const navigate = useNavigate();

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const tabActiveHandler = (tab) => {
    setActiveTab(tab);
    const activeTabCont = tabContent[tab.label];
    navigate(activeTabCont?.to);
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
            <section className="w-full text-center p-6 md:px-20 max-w-[1200px] min-h-[450px] section-block-padding">
              {/* Image & Description */}
              <div className="grid place-content-center py-3 bg-[url('/productsOPT/circles.webp')] bg-no-repeat bg-center relative">
                <img
                  loading="lazy"
                    src={tabContent[activeTab.label]?.image}
                    alt={activeTab.label}
                  className="h-[170px] md:h-[250px] drop-shadow-md"
                  />
                {tabContent[activeTab?.label]?.isAi && (
                  <div className="absolute -top-2 right-1/3 -translate-x-1/2">
                    <img
                      loading="lazy"
                        src="/landingOPT/Ailogo.webp"
                      className="w-10 z-10"
                      alt={activeTab.label}
                    />
                  </div>
                )}
              </div>
              {/* <h2 className="title mt-4 md:mt-10 dark:text-white title-content-gap">
                {activeTab?.label}
              </h2> */}
              <img
                loading="lazy"
                  src={tabContent[activeTab?.label]?.logoimage}
                alt={activeTab.label}
                className="mx-auto md:h-16 h-8 md:my-8 my-6"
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
                <h1 className="text-xl md:text-2xl font-bold text-[var(--black-white)]">
                  {tabContent[activeTab?.label]?.hero.title}
                </h1>
                <p className="mt-3  text-[var(--black-white)]">
                  {tabContent[activeTab?.label]?.hero.desc}
                </p>
                <p className="mt-3 font-bold text-[var(--black-white)]">
                  {tabContent[activeTab?.label]?.hero.desc2}
                </p>
                <p className=" mt-3 text-sm text-[var(--black-white)]">
                  {tabContent[activeTab?.label]?.hero.desc3}
                </p>
              </div>
            </section>

            {/* <div className="seperator-x" /> */}

            {/* Left-Right image-text section */}
            <section className="w-full p-6 md:px-20 max-w-[1200px] pb-10 md:pb-16 3xl:pb-20">
              <div className="flex flex-col md:flex-row gap-4 md:gap-10 md:items-center text-center md:text-left">
                {/* <div className="flex-1">
                  <img
                    loading="lazy"
                    src={tabContent[activeTab.label].sections[0].image}
                    alt={activeTab.label}
                    className="h-[150px] md:h-[250px] 3xl:h-[250px] drop-shadow-md mx-auto md:mx-[unset]"
                  />
                </div> */}

                <div className="flex-1 space-y-4">
                  {/* Main Heading */}
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--black-white)]">
                    {tabContent[activeTab.label].sections[0].heading}
                  </h3>

                  {/* Sub Description */}
                  <p className="text-[#555] dark:text-gray-300 italic">
                    {tabContent[activeTab.label].sections[0].subDesc}
                  </p>

                  {/* Dynamic Bold + Text */}
                  {tabContent[activeTab.label].sections[0].texts.map(
                    (item, index) => (
                      <p
                        key={index}
                        className="text-14 text-[#555] dark:text-gray-300"
                      >
                        <span className="font-semibold text-[var(--black-white)]">
                          {item.title}:
                        </span>{" "}
                        {item.content}
                      </p>
                    )
                  )}
                </div>
              </div>
            </section>

            {/* <div className="seperator-x" /> */}

            {/* Right-left text-image section */}
            <section className="w-full p-6 md:px-20 max-w-[1200px] min-h-[450px]">
              <div className="flex flex-col-reverse md:flex-col-reverse gap-4 md:gap-10 md:items-center text-center md:text-left">
                <div className="flex-1">
                  {/* Main Heading */}
                  <h4 className="sub-title !font-mont-bold text-[var(--black-white)] mb-3">
                    {tabContent[activeTab.label].sections[1].heading}
                  </h4>

                  {/* Sub Description */}
                  <p className="italic text-[#555] dark:text-gray-300 mb-4">
                    {tabContent[activeTab.label].sections[1].subDesc}
                  </p>

                  {/* Paragraphs */}
                  {tabContent[activeTab.label].sections[1].paragraphs?.map(
                    (para, idx) => (
                      <p
                        key={idx}
                        className="desc text-14 text-[#555] dark:text-gray-300 mb-2"
                      >
                        {para}
                      </p>
                    )
                  )}

                  {/* Items List */}
                  <div className="md:mt-8 mt-4">
                    {tabContent[activeTab.label].sections[1].items?.map(
                      (item, idx) => (
                        <p
                          key={idx}
                          className="desc text-14 text-[#555] dark:text-gray-300 mb-2"
                        >
                          <span className="font-semibold">{item.title} – </span>
                          {item.content}
                        </p>
                      )
                    )}
                  </div>
                </div>

                {/* Right Image */}
                {/* <div className="flex-1 flex items-center justify-center">
                  <img
                    loading="lazy"
                    src={tabContent[activeTab.label]?.sections[1]?.image}
                    alt={activeTab.label}
                    className="h-[150px] md:h-[250px] drop-shadow-md mx-auto md:mx-[unset]"
                  />
                </div> */}
              </div>
            </section>

            {/* <div className="seperator-x" /> */}

            <section className="w-full p-6 md:px-20 max-w-[1200px] min-h-[450px] section-block-padding">
              <h4 className="text-lg sm:text-2xl font-semibold text-[var(--black-white)] text-center">
                Technical Specification
              </h4>

              {/* Accordion */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 items-start ">
                {tabContent[activeTab.label].accordionData.map(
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
                        className={`overflow-hidden rounded-[10px] transition-all duration-500 ease-in-out bg-white dark:bg-[#323232] ${
                          openIndex === index ? "max-h-40" : "max-h-0"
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsCategoryPageLayout;
