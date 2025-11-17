"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Image from "next/image";
import { Html, OrbitControls, useGLTF } from "@react-three/drei";
import { X } from "lucide-react";
import Loading from "../global/Loading";
import Select, { components } from "react-select";
import { FiDownload, FiDownloadCloud } from "react-icons/fi";
import { useRouter } from "next/navigation";

const MenuList = (props) => {
  const children = React.Children.toArray(props.children);
  const enhanced = [];

  children.forEach((child, i) => {
    enhanced.push(child);

    // Add separator AFTER certain positions
    if (i === 1 || i === 3 || i === 5) {
      enhanced.push(
        <div
          key={`separator-${i}`}
          className="h-[1px] bg-[#e4e4e4] my-1 mx-2"
        />
      );
    }
  });

  return <components.MenuList {...props}>{enhanced}</components.MenuList>;
};

const BryBlockV2 = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(1); // Default to "BRYCK Block" (index 2)
  const [showPopup, setShowPopup] = useState(false);
  const [popupModelUrl, setPopupModelUrl] = useState("");
  const router = useRouter();
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const tabs = [
    {
      src: "/publicOPT/BRYCK1.webp",
      datasheet: "/datasheet/BRYCK Platform_Datasheet.pdf",
      modelSrc: "/BRYCK_Model-1.glb",
      img: "/productsOPT/BRYCK-Logo.webp",
      name: "BRYCK",
      activelink: "/products/edge-storage?tab=bryck",
      content: "Activating the Data that runs the world",
      highlights: ["Up to 1PB Storage", "14 lbs", "Up to 40GB/s"],
      specs: {
        Capacity: "Up to 1PB raw capacity",
        Dimension: "5″ x 5.4″ x 10″",
        Weight: "14 lbs",
        Throughput: "Up to 40 Gb/s",
        "Power Input": "240-800 W",
      },
    },
    {
      src: "/publicOPT/BRYCK1.webp",
      datasheet: "/datasheet/BRYCK-AI2.pdf",
      modelSrc: "/BRYCK_Model-1.glb",
      img: "/productsOPT/BRYCKAI_Logo.webp",
      name: "BRYCK AI",
      activelink: "/products/edge-ai?tab=bryck-ai",
      AI: true,
      content:
        "Revolutionary AI and Storage Performance, Scalability, Efficiency & Security for Every Edge",
      highlights: ["Up to 1664 TOPS", "Up to 512TB Storage", "Up to 20 GB/s"],
      specs: {
        Capacity: "448TB",
        Dimension: "5″ x 5.4″ x 10″",
        Weight: "14 lbs",
        Performance: "Up to 1664 TOPS",
        "Power Input": "240-320/800 W",
      },
    },
    {
      src: "/publicOPT/block-image.webp",
      datasheet: "/datasheet/BRYCK-block2.pdf",
      modelSrc: "/bryck_block-v1.0.glb",
      img: "/productsOPT/BRYCKBlock_Logo.webp",
      activelink: "/products/edge-storage?tab=bryck-block",
      name: "BRYCK Block (U.2)",
      content: "World's First 128 TB Fault Tolerance U.2 SSD",
      highlights: ["Up to 128TB", "3.5GB/s", "3PB in 2U"],
      specs: {
        Capacity: "Up to 128TB",
        Dimension: "0.60″ x 3.95″ x 2.75″",
        Weight: "1 lb",
        Throughput: "Up to 30 Gb/s",
        "Power Input": "25 W",
      },
    },
    {
      src: "/publicOPT/ai-drive-front.webp",
      datasheet: "/datasheet/AI_Drive2.pdf",
      modelSrc: "/Block-AI-Drive.glb",
      img: "/productsOPT/ai-drive-logo.webp",
      name: "AI Drive (U.2)",
      activelink: "/products/edge-ai?tab=ai-drive",
      AI: true,
      content: "World's First AI + Storage U.2 SSD",
      highlights: ["Up to 64TB", "Up to 160 TOPS", "Operates at just 25W"],
      specs: {
        Capacity: "64TB",
        Dimension: "0.60″ x 3.95″ x 2.75″",
        Weight: "1 lb",
        Performance: "104 TOPS",
        "Power Input": "25 W",
      },
    },
    {
      src: "/publicOPT/BRYCK-Mini1.webp",
      datasheet: "/datasheet/BRYCK_Mini2.pdf",
      modelSrc: "/Bryck-Block.glb",
      img: "/productsOPT/BRYCKMini_Logo.webp",
      name: "BRYCK Mini",
      activelink: "/products/edge-storage?tab=bryck-mini",
      content:
        "Hyperconverged Compute, Storage performance, Scalability, Efficiency & Security for Every Edge",
      highlights: ["Up to 512TB", "5GB/s", "AES 256-bit data encryption"],
      specs: {
        Capacity: "256TB",
        Dimension: "13.5″ x 7″ x 3″",
        Weight: "11 lbs",
        Throughput: "5+ Gb/s",
        "Power Input": "264V AC, 50-400 HZ, Internal PSU's",
      },
    },
    {
      src: "/publicOPT/BRYCK-Mini1.webp",
      datasheet: "/datasheet/BRYCK AI_Mini2.pdf",
      modelSrc: "/Bryck-Block.glb",
      img: "/productsOPT/BRYCKAIMini_Logo.webp",
      name: "BRYCK AI Mini",
      activelink: "/products/edge-ai?tab=bryck-ai-mini",
      AI: true,
      content:
        "High-performance AI inferencing and high-speed data storage in one unit for disadvantage edge, mobile, field deployments",
      highlights: ["Up to 256TB", "Up to 832 TOPS", "260W"],
      specs: {
        Capacity: "128TB",
        Dimension: "13.5″ x 7″ x 3″",
        Weight: "11 lbs",
        Performance: "416 TOPS",
        "Power Input": "260 W (Max)",
      },
    },
    {
      src: "/productsOPT/Bryck Ai Cube.webp",
      datasheet: "/datasheet/Tsecond_BRYCK AI CUBE_Datasheet.pdf",
      modelSrc: "/Bryck-Block.glb",
      img: "",
      name: "BRYCK AI Cube",
      activelink: "/products/edge-storage?tab=bryck-cube",
      AI: true,
      content:
        "SOSA-aligned, CMOSS-compliant Edge Al platform delivering scalable, secure compute and storage for rugged airborne and ground mobile inferencing ",
      highlights: [" Up to 256TB", "Up to 416 TOPS", "15 lbs"],
      specs: {
        Capacity: "512TB",
        Dimension: "17″ x 10″ x 15″",
        Weight: "30 lbs",
        Performance: "832 TOPS",
        "Power Input": "800 W (Max)",
      },
    },
  ];

  const prevSrc = useRef("");
  useEffect(() => {
    const currentSrc = tabs[activeTabIndex].src;

    if (prevSrc.current !== currentSrc) {
      setIsImageLoaded(false);
      prevSrc.current = currentSrc;
    }
  }, [activeTabIndex, tabs]);

  useEffect(() => {
    tabs.forEach((tab) => {
      const imgElement = new window.Image();
      imgElement.src = tab.src;
    });
  }, [tabs]);

  const options = tabs.map((tab, index) => ({
    value: index,
    label: tab.name,
  }));

  function Model({ url }) {
    const gltf = useGLTF(url);
    return <primitive object={gltf.scene} scale={2.5} />;
  }

  const handleViewIn360 = (modelUrl) => {
    setPopupModelUrl(modelUrl);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setPopupModelUrl("");
  };

  const activeTab = tabs[activeTabIndex];

  return (
    <div className="bg-[var(--eee-gray)]  text-[var(--foreground)] section-block-padding container-padding  section-threesixty">
      <div className="">
        <h1 className="title text-left title-content-gap text-[var(--black-white)]">
          Pioneering Edge AI + Storage
        </h1>

        <div className="flex flex-col-reverse lg:flex-row gap-4 lg:h-[500px] ">
          {/* Content Area */}
          <div className="flex-1 !bg-[var(--white-gray)] rounded-lg content-threesixty overflow-hidden relative">
            <div className="flex flex-col md:flex-row md:items-center h-full">
              {/* Left: Image */}
              <div className="absolute md:top-15 md:left-15">
                {activeTab.AI === true && (
                  <Image
                    loading="lazy"
                    src="/landingOPT/Ailogo.webp"
                    alt="AI logo"
                    className="md:w-13 w-7 h-auto"
                    width={52}
                    height={28}
                    style={{ width: "auto", height: "auto" }}
                  />
                )}
              </div>
              <div className="md:w-[40%] relative p-8 flex flex-col justify-center">
                <div className="flex justify-center mb-4 relative">
                  <div className="w-full max-w-sm h-70 relative flex items-center justify-center">
                    {/* Loader - shows until image is loaded */}
                    {!isImageLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10">
                        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                      </div>
                    )}

                    {/* Image */}
                    <Image
                      loading="lazy"
                      key={activeTab.src}
                      src={activeTab.src}
                      alt={activeTab.name}
                      className={`w-full h-full object-contain transition-opacity duration-300 ${
                        isImageLoaded ? "opacity-100" : "opacity-0"
                      }`}
                      onLoad={() => setIsImageLoaded(true)}
                      fill={true}
                      sizes="(min-width: 768px) 384px, 100vw"
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                </div>

                {/* <div className="flex justify-start mt-4 absolute md:bottom-4 -bottom-8 -translate-1/2 left-1/2">
                  <button
                    onClick={() => handleViewIn360(activeTab.modelSrc)}
                    className="min-w-[300px] justify-center bg-opacity-70 text-black px-3 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all duration-200 flex items-center gap-0"
                  >
                    <span className="gradient-text">view in</span>
                    <Image
                     loading="lazy"
                      src="/publicOPT/360.webp"
                      alt="360 view"
                      width={35}
                      height={35}
                      className="object-contain"
                    />
                  </button>
                </div> */}
              </div>

              {/* Right: Info */}
              <div className="md:flex-1 p-8 md:mr-8">
                <div className="h-full flex flex-col justify-start">
                  <div className=" text-[var(--black-white)]">
                    <h3 className="text-2xl font-bold !text-[20px] md:!text-[28px] title mb-4">
                      {activeTab.img && (
                        <img
                          src={activeTab.img}
                          alt={activeTab.name}
                          className="h-16 -ml-3"
                        />
                      )}
                    </h3>
                    <p className="mb-4 leading-relaxed sub-title !text-[18px] md:!text-[24px] !font-mont">
                      {activeTab.content}
                    </p>
                    <div className="grid md:grid-cols-3 grid-cols-1 gap-4 mt-6 mr-6">
                      {activeTab.highlights?.map((highlight, idx) => (
                        <div
                          key={idx}
                          className="border p-2 border-transparent rounded-[10px] md:text-[17px] 3xl:text-[20px] text-[14px] content-threesixty text-center justify-center flex items-center h-[60px]"
                        >
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    {/* Specifications Table */}
                    {/* <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-sm">
                        <tbody className="text-[var(--black-white)]">
                          {Object.entries(activeTab.specs).map(
                            ([key, value], index, arr) => (
                              <tr
                                key={key}
                                className={`border-b border-[var(--black-white)] ${
                                  index === arr.length - 1 ? "border-b-0" : ""
                                }`}
                              >
                                <td className="py-3 font-semibold border-r border-[var(--black-white)] w-32">
                                  {key}
                                </td>
                                <td className="py-3 pl-4">{value}</td>
                              </tr>
                            )
                          )}
                        </tbody>
                      </table>
                    </div> */}

                    {/* Know More Button */}
                    <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start w-full">
                      <button
                        className="gradient-bg-btn min-w-[170px] md:min-w-0"
                        onClick={() => router.push(`${activeTab?.activelink}`)}
                      >
                        Learn More
                      </button>
                      <div className="gradient-btn-wrapper min-w-[170px] md:min-w-0">
                        <button
                          className="gradient-btn flex items-center justify-center gap-2 min-w-[170px] md:min-w-0"
                          onClick={() =>
                            window.open(`${activeTab?.datasheet}`, "_blank")
                          }
                        >
                          <FiDownloadCloud />
                          Datasheet
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Navigation Tabs */}
          <div className="lg:w-[17%] px-1 lg:px-4 overflow-auto flex-shrink-0">
            <nav className="relative rounded-lg pt-[5px]">
              {/* Mobile Dropdown */}
              <div className="block lg:hidden mb-4">
                <Select
                  value={options[activeTabIndex]}
                  onChange={(selected) => setActiveTabIndex(selected.value)}
                  options={options}
                  className="w-full"
                  isSearchable={false}
                  classNamePrefix="custom-select"
                  menuPortalTarget={document.body}
                  components={{ MenuList }}
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      borderRadius: "10px",
                      borderColor: state.isFocused ? "#667eea" : "#D1D5DB",
                      padding: "2px 4px",
                      fontSize: "0.875rem",
                      backgroundColor: "var(--white-gray)",
                      boxShadow: "var(--threesixty-content-shadow)",
                      minHeight: "40px",
                      zIndex: 20,
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: "black",
                    }),
                    menuPortal: (base) => ({
                      ...base,
                      zIndex: 9999, // ensures it shows above everything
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

              {/*  Desktop Sidebar Tabs */}
              <ul className="relative space-y-5 hidden lg:block">
                {tabs.map((tab, index) => (
                  <>
                    {(index === 2 || index === 4 || index === 6) && (
                      <div className=" h-[1px]  bg-[#d6d6d6] w-full  "></div>
                    )}
                    <li key={tab.name} className="relative ">
                      <button
                        type="button"
                        onClick={() => setActiveTabIndex(index)}
                        aria-selected={activeTabIndex === index}
                        className={`py-2 px-3 w-full flex items-center justify-center focus:outline-none focus-visible:underline h-10 relative z-10 rounded-[10px] ${
                          activeTabIndex === index &&
                          "active bg-[var(--white-gray)]"
                        }`}
                      >
                        <span
                          className={`text-sm ${
                            activeTabIndex === index
                              ? "font-bold"
                              : "font-medium"
                          } capitalize text-[var(--gray-white)]`}
                        >
                          {tab.name}
                        </span>
                      </button>
                    </li>
                  </>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* 3D Model Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-opacity-75 flex items-center justify-center z-50 p-2 sm:p-4">
          {/* Outer white box with padding */}
          <div className="bg-black/10 backdrop-blur-md md:mt-10 w-full max-w-4xl rounded-[10px] h-full max-h-[75vh] p-4">
            {/* Inner gray box */}
            <div className="relative bg-[#EEE] rounded-[10px] flex flex-col w-full h-full overflow-hidden">
              {/* Close Button */}
              <button
                onClick={closePopup}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
              >
                <X size={20} className="text-gray-600 sm:w-6 sm:h-6" />
              </button>

              {/* 3D Model Canvas */}
              <div className="flex-1">
                <Canvas
                  className="w-full h-full"
                  camera={{
                    position: [3, 3, 3],
                    fov: window.innerWidth <= 768 ? 12 : 7,
                  }}
                >
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[5, 5, 5]} intensity={1} />
                  <directionalLight position={[-5, -5, -5]} intensity={0.5} />

                  <Suspense
                    fallback={
                      <Html center>
                        <div className="!w-[100vw] !h-[100vh]">
                          <Loading />
                        </div>
                      </Html>
                    }
                  >
                    {popupModelUrl && <Model url={popupModelUrl} />}
                  </Suspense>

                  <OrbitControls
                    enablePan={true}
                    enableRotate={true}
                    autoRotate={false}
                    maxDistance={10}
                    minDistance={1}
                  />
                </Canvas>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .transition-medium {
          transition-duration: 200ms;
        }
        .ease-out {
          transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
        }
        .focus-visible\\:underline:focus-visible {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default BryBlockV2;
