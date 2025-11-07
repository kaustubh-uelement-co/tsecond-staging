"use client";
import { useEffect, useState } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Plus, Minus } from "lucide-react"; // icons
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Image from "next/image";

const tabs = ["DATA DART"];

const ProductsDataMovement = () => {
  const [activeTab, setActiveTab] = useState("DATA DART");
  const [openIndex, setOpenIndex] = useState(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabinUrl = searchParams.get("tab");
  const pathname = usePathname();

  const breadObj = {
    home: "/",
    products: "/products",
    [activeTab]: "/products/data-movement",
  };

  const tabContent = {
    "DATA DART": {
      to: "/products/data-movement?tab=data-dart",
      image: "/publicOPT/bryck.webp",
      description:
        "Data Transport As A Service. A secure, scalable solution to move petabytes of data seamlessly across cloud, edge, and on-premise environments. Eliminates the last-mile bottleneck by providing fast, encrypted, and monitored data migration.",
      accordionData: [
        {
          title: "Data Migration Capacity",
          content: "Petabyte-scale data transfer capability.",
        },
        {
          title: "Cloud Support",
          content: "AWS S3, Azure Blob, Google Cloud, Private Clouds",
        },
        {
          title: "Security",
          content: "End-to-end encryption, audit logs, predictive monitoring",
        },
        {
          title: "SSupported Destinations",
          content: "Cloud → On-Prem, On-Prem → Cloud, Cloud → Cloud",
        },
      ],
      sections: [
        {
          image: "/productsOPT/subpage/block-image.webp",
          heading: "REVOLUTIONIZING THE U.2 FORM FACTOR",
          subDesc: `"A breakthrough in storage architecture—delivering 128TB of fault-tolerant, edge-ready performance in a standard U.2 form factor."`,
          texts: [
            {
              title: "Massive Capacity",
              content:
                "Up to 128TB per drive, scalable to petabyte-class storage.",
            },
            {
              title: "Unmatched Reliability",
              content: "Modular NVMe design with 8 independent controllers.",
            },
            {
              title: "Built for the Edge",
              content: "Rugged, fault-tolerant, and field-repairable.",
            },
          ],
        },
        {
          image: "/productsOPT/subpage/block-u.2-device-ad.webp",
          heading: "Seamless Compatibility Across Edge and Core Systems",
          subDesc:
            '"From forward-operating bases to enterprise data centers, BRYCK Block integrates effortlessly wherever you need it."',
          paragraphs: [
            "BRYCK Block is designed to provide a consistent, secure, and highly scalable storage experience across a wide range of platforms and infrastructures. Its architecture ensures that whether deployed on-premises, at the edge, or within hybrid cloud environments, users can rely on predictable performance and robust data integrity.",
            "With plug-and-play U.2 compatibility, BRYCK Block allows for seamless integration into existing enterprise-grade servers, eliminating the need for complex configurations or specialized hardware. This compatibility ensures that organizations can quickly scale their storage solutions without disruption to ongoing operations.",
            "Moreover, BRYCK Block delivers edge-grade resilience, offering reliable protection against power fluctuations, temperature variations, and other environmental challenges commonly encountered in edge deployments. This makes it an ideal choice for enterprises seeking a storage solution that is both durable and flexible, capable of supporting mission-critical applications while maintaining peak performance.",
          ],
          items: [
            {
              title: "BRYCK Mini",
              content:
                "Extends high-capacity storage to ultra-portable and embedded edge systems.",
            },
            {
              title: "VPX Systems",
              content: "Designed for rugged defense and aerospace platforms.",
            },
            {
              title: "Edge Servers",
              content:
                "Enables fault-tolerant, high-throughput storage for real-time analytics and AI workloads.",
            },
            {
              title: "Data Center Servers",
              content:
                "Scales hyperscale AI workloads while maintaining edge-grade reliability.",
            },
          ],
        },
      ],
    },
  };

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const tabActiveHandler = (tab) => {
    setActiveTab(tab);
    const activeTabCont = tabContent[tab];
    router.push(activeTabCont?.to);
  };

  useEffect(() => {
    if (tabinUrl == "bryck-mini-check") {
      setActiveTab(tabs[1]);
    } else {
      setActiveTab(tabs[0]);
    }
  }, [tabinUrl, pathname]);

  return (
    <div>
      <div className="pt-10 sm:mb-7">
        <Breadcrumb breadObj={breadObj} />
      </div>

      <div className="py-8 sm:py-10 container-padding">
        {/* Tabs */}
        <div className="mt-[2rem] w-full overflow-x-auto md:overflow-visible">
          <ul id="tabs" className="dark:!bg-[#333] min-w-[700px]">
            {tabs.map((cat) => (
              <li key={cat} id={cat === activeTab ? "current" : ""}>
                <a
                  href="#"
                  data-id={cat}
                  onClick={(e) => {
                    e.preventDefault();
                    tabActiveHandler(cat);
                  }}
                >
                  {cat}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Content */}
        <div className="flex flex-col items-center tab-content rounded-b-lg bg-white dark:bg-[#555]">
          <section className="w-full text-center p-6 max-w-[1200px] min-h-[450px]">
            {/* Image & Description */}
            <div className="grid place-content-center py-3">
              <img
                loading="lazy"
                  src={tabContent[activeTab]?.image}
                  alt={activeTab}
                className="h-[170px] md:h-[250px] drop-shadow-md"
                />
            </div>
            <h2 className="title mt-4 md:mt-10 dark:text-white">{activeTab}</h2>
            <p className="mt-2 leading-[1.5] text-[#555] dark:text-gray-300">
              {tabContent[activeTab].description}
            </p>
          </section>

          <div className="seperator-x" />

          <section className="w-full p-6 max-w-[1200px] min-h-[450px]">
            <h4 className="text-lg sm:text-2xl font-semibold text-[var(--black-white)] text-center">
              Technical Specification
            </h4>

            {/* Accordion */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
              {tabContent[activeTab].accordionData.map((item, index) => (
                <div
                  key={index}
                  className="border rounded-[10px] shadow-sm bg-white"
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
              ))}
            </div>
          </section>

          <div className="seperator-x" />

          {/* Left-Right image-text section */}
          <section className="w-full p-6 max-w-[1200px] min-h-[450px]">
            <div className="flex flex-col md:flex-row gap-4 md:gap-10 md:items-center text-center md:text-left">
              <div className="flex-1">
                <div className="relative h-[150px] md:h-[250px] drop-shadow-md mx-auto md:mx-[unset]">
                  <Image
                    src={tabContent[activeTab].sections[0].image}
                    alt={activeTab}
                    fill
                    className="object-contain"
                    loading="lazy"
                    sizes="(min-width: 768px) 600px, 100vw"
                    quality={75}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              </div>
              <div className="flex-1">
                <h4 className="text-lg sm:text-xl font-semibold text-[var(--black-white)] capitalize mb-1">
                  {tabContent[activeTab].sections[0].heading1}
                </h4>
                <p className="desc text-14 text-[#555] dark:text-gray-300 mb-4">
                  {tabContent[activeTab].sections[0].desc1}
                </p>

                <h4 className="text-lg sm:text-xl font-semibold text-[var(--black-white)] capitalize mb-1">
                  {tabContent[activeTab].sections[0].heading2}
                </h4>
                <p className="desc text-14 text-[#555] dark:text-gray-300 mb-4">
                  {tabContent[activeTab].sections[0].desc2}
                </p>

                <h4 className="text-lg sm:text-xl font-semibold text-[var(--black-white)] capitalize mb-1">
                  {tabContent[activeTab].sections[0].heading3}
                </h4>
                <p className="desc text-14 text-[#555] dark:text-gray-300">
                  {tabContent[activeTab].sections[0].desc3}
                </p>
              </div>
            </div>
          </section>

          <div className="seperator-x" />

          {/* Right-left text-image section */}
          <section className="w-full p-6 max-w-[1200px] mb-[50px] min-h-[450px]">
            <div className="flex flex-col-reverse md:flex-row gap-4 md:gap-10 md:items-center text-center md:text-left">
              <div className="flex-1">
                <h4 className="text-lg sm:text-xl font-semibold text-[var(--black-white)] capitalize mb-1">
                  {tabContent[activeTab].sections[1].heading1}
                </h4>
                <p className="desc text-14 text-[#555] dark:text-gray-300 mb-4">
                  {tabContent[activeTab].sections[1].desc1}
                </p>

                <h4 className="text-lg sm:text-xl font-semibold text-[var(--black-white)] capitalize mb-1">
                  {tabContent[activeTab].sections[1].heading2}
                </h4>
                <p className="desc text-14 text-[#555] dark:text-gray-300 mb-4">
                  {tabContent[activeTab].sections[1].desc2}
                </p>

                <h4 className="text-lg sm:text-xl font-semibold text-[var(--black-white)] capitalize mb-1">
                  {tabContent[activeTab].sections[1].heading3}
                </h4>
                <p className="desc text-14 text-[#555] dark:text-gray-300">
                  {tabContent[activeTab].sections[1].desc3}
                </p>
              </div>
              <div className="flex-1">
                <div className="relative h-[150px] md:h-[250px] drop-shadow-md mx-auto md:mx-[unset]">
                  <Image
                    src={tabContent[activeTab].sections[1].image}
                    alt={activeTab}
                    fill
                    className="object-contain"
                    loading="lazy"
                    sizes="(min-width: 768px) 600px, 100vw"
                    quality={75}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductsDataMovement;
