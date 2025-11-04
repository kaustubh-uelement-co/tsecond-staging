import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Image from "next/image";
import { Html, OrbitControls, useGLTF } from "@react-three/drei";
import { X } from "lucide-react";
import "./BryBlockV1.css";
import PageLoader from "../global/PageLoder";
import Loading from "../global/Loading";

const BryBlockV1 = () => {
  const [activeTab, setActiveTab] = useState("BRYCK Block");
  const [showPopup, setShowPopup] = useState(false);
  const [popupModelUrl, setPopupModelUrl] = useState("");

  const tabs = [
    {
      src: "/landingOPT/Block360.webp",
      modelSrc: "/BRYCK_Model-1.glb", // 3D model for popup
      name: "BRYCK",
      content:
        "High Performance Storage system to capture large amounts of data and move with ease in disadvantaged as well as data center environments.",
    },
    {
      src: "/landingOPT/Block360.webp",
      modelSrc: "/BRYCK_Model-1.glb",
      name: "BRYCK AI",
      content:
        "BRYCK AI is a low SWaP, high-performance, petabyte-scale mobile data solution, that weighs only 14 lbs. It captures an impressive 1 petabyte of data in the compact form factor of a construction brick.",
    },
    {
      src: "/publicOPT/Bryck.webp",
      modelSrc: "/bryck_block-v1.0.glb",
      name: "BRYCK Block",
      content:
        "BRYCK Block is a low SWaP, high-performance, petabyte-scale mobile data solution, that weighs only 14 lbs. It captures an impressive 1 petabyte of data in the compact form factor of a construction brick.",
    },
    {
      src: "/publicOPT/Bryck.webp",
      modelSrc: "/Block-APU.glb",
      name: "Block APU",
      content:
        "Bryck APU is a low SWaP, high-performance, petabyte-scale mobile data solution, that weighs only 14 lbs. It captures an impressive 1 petabyte of data in the compact form factor of a construction brick.",
    },

    {
      src: "/publicOPT/Bryck.webp",
      modelSrc: "/Block-AI-Drive.glb",
      name: "AI Drive",
      content:
        "Ai Drive is a low SWaP, high-performance, petabyte-scale mobile data solution, that weighs only 14 lbs. It captures an impressive 1 petabyte of data in the compact form factor of a construction brick.",
    },
    {
      src: "/publicOPT/Bryck.webp",
      modelSrc: "/Bryck-Block.glb",
      name: "Bryck Mini",
      content:
        "Bryck Mini is a low SWaP, high-performance, petabyte-scale mobile data solution, that weighs only 14 lbs. It captures an impressive 1 petabyte of data in the compact form factor of a construction brick.",
    },
    {
      src: "/publicOPT/Bryck-ai-mini.webp",
      modelSrc: "/Bryck-Block.glb",
      name: "Bryck Mini AI",
      content:
        "Ai Rack is a low SWaP, high-performance, petabyte-scale mobile data solution, that weighs only 14 lbs. It captures an impressive 1 petabyte of data in the compact form factor of a construction brick.",
    },
  ];

  function Model({ url }) {
    const gltf = useGLTF(url);
    console.log("✅ Model loaded:", url, gltf);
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

  return (
    <div className=" bg-[var(--eee-gray)] text-[var(--foreground)] py-8 3xl:py-12 container-padding">
      {/* Tabs Section */}
      <h1 className="title mb-3">Product Offerings</h1>
      <section
        id="wrapper"
        className="shadow-[0_15px_30px_-25px_rgba(0,0,0,0.5)] h-full !bg-[var(--background)]"
      >
        <div className="content h-full flex flex-col">
          <div className="tabs  ">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                className={`tablinks  !text-[var(--black-white)] ${
                  activeTab === tab.name
                    ? "active !bg-[var(--white-black)]"
                    : ""
                }`}
                onClick={() => setActiveTab(tab.name)}
                data-country={tab.name}
              >
                <p data-title={tab.name}>{tab.name}</p>
              </button>
            ))}
          </div>

          <div className="wrapper_tabcontent !bg-[var(--white-gray)] flex-1">
            {tabs.map((tab) => (
              <div
                key={tab.name}
                id={tab.name}
                className={`h-full tabcontent ${
                  activeTab === tab.name ? "active " : ""
                }`}
              >
                <div className="flex flex-col md:flex-row w-full relative">
                  {/* Left: Image instead of 3D Model */}
                  <div className="flex flex-col md:w-[50%] w-full justify-center relative pr-0 px-4 md:px-0 mb-8 md:mb-0">
                    <div className="flex justify-center">
                      <div
                        className=""
                        style={{
                          width: "100%",
                          maxWidth: "100%",
                          height: "350px",
                        }}
                      >
                        <Image
                          loading="lazy"
                          src={tab.src}
                          alt={tab.name}
                            className="w-full h-full"
                            fill
                            style={{ objectFit: 'contain' }}
                            sizes="(min-width: 768px) 50vw, 100vw"
                          priority={false}
                        />

                        {/* View in 360 Button */}
                        <button
                          onClick={() => handleViewIn360(tab.modelSrc)}
                          className="absolute min-w-[300px] justify-center -translate-x-1/2 left-1/2 bg-opacity-70 text-black px-3 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all duration-200 flex items-center gap-2"
                        >
                          Click here to
                          <span className="gradient-text">View</span>in
                          <div className="relative w-[35px] h-[35px]">
                            <Image
                              src="/publicOPT/360.webp"
                              alt="360 view"
                              fill
                                className="w-full h-full"
                                style={{ objectFit: 'contain' }}
                                sizes="35px"
                              loading="lazy"
                              quality={75}
                            />
                          </div>
                        </button>
                      </div>

                      {/* <div className="absolute top-8 left-2">
                        <Image
                          loading="lazy"
                          src="/publicOPT/360.webp"
                          alt="360 view"
                          width={48}
                          height={48}
                          className="object-contain opacity-40"
                        />
                      </div> */}
                    </div>
                  </div>

                  <div class="seperator-y "></div>

                  {/* Right: Info */}
                  <div className=" relative z-10 flex-1 w-full flex items-center justify-center h-full  py-3 2xl:py-6 3xl:py-12 ">
                    <div className="w-[80%]  sm:p-8 z-10">
                      <div className="flex flex-col h-full justify-around">
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold  2xl:mb-3 mb-6 text-[var(--black-white)]">
                            BRYCK Block
                          </h3>
                          <p className=" text-sm pb-4 sm:text-sm !text-[var(--black-white)] ">
                            BRYCK is a low SWaP, high-performance,
                            petabyte-scale mobile data solution, that weighs
                            only 14 lbs. It captures an impressive 1 petabyte of
                            data in the compact form factor of a construction
                            brick.
                          </p>
                        </div>

                        <div className="overflow-x-auto mt-6">
                          <table className="w-full border-collapse text-sm sm:text-base ">
                            <tbody className="text-sm text-[var(--black-white)]">
                              <tr className="border-b border-gray-300 ">
                                <td className="py-2  font-medium border-r border-gray-300  md:w-[150px]">
                                  Capacity
                                </td>
                                <td className="py-2 pl-5">
                                  16TB, 32TB, 64TB, 128TB
                                </td>
                              </tr>
                              <tr className="border-b border-gray-300 ">
                                <td className="py-2  font-medium border-r border-gray-300  md:w-[150px]">
                                  Dimension
                                </td>
                                <td className="py-2 pl-5">
                                  0.60″ x 3.95″ x 2.75″
                                </td>
                              </tr>
                              <tr className="border-b border-gray-300 ">
                                <td className="py-2  font-medium border-r border-gray-300  md:w-[150px]">
                                  Weight
                                </td>
                                <td className="py-2 pl-5">1 lb</td>
                              </tr>
                              <tr className="border-b border-gray-300 ">
                                <td className="py-2  font-medium border-r border-gray-300  md:w-[150px]">
                                  Throughput
                                </td>
                                <td className="py-2 pl-5">Up to 30 Gb/s</td>
                              </tr>
                              <tr>
                                <td className="py-2  font-medium border-r border-gray-300  md:w-[150px]">
                                  Power Input
                                </td>
                                <td className="py-2 pl-5">25 W</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="mt-3 sm:mt-6 flex justify-center">
                          <button
                            className="text-white font-semibold rounded-full px-6 py-2 backdrop-blur-md bg-opacity-70 shadow-lg text-sm sm:text-base"
                            style={{
                              width: "210.87px",
                              height: "41.16px",
                              background:
                                "linear-gradient(92.9deg, #AA00F8 -5.94%, #2080F9 102.61%)",
                            }}
                          >
                            Know More
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showPopup && (
        <div className="fixed inset-0 bg-opacity-75 flex items-center justify-center z-50 p-2 sm:p-4">
          {/* Outer white box with padding */}
          <div className="bg-black/10 backdrop-blur-md md:mt-10 w-full max-w-4xl h-full max-h-[75vh] p-4">
            {/* Inner gray box */}
            <div className="relative bg-[#EEE] flex flex-col w-full h-full overflow-hidden">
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
                  camera={{ position: [3, 3, 3], fov: 7 }}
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
    </div>
  );
};

export default BryBlockV1;
