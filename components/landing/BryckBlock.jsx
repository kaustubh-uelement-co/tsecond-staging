import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import Image from "next/image";
import { OrbitControls, useGLTF } from "@react-three/drei";
import "./BryckBlock.css";
import PageLoader from "../global/PageLoder";

function Model({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={2.5} />;
}

export default function BryckBlock() {
  const [activeTab, setActiveTab] = useState(0);

  const models = [
    { id: 0, name: "Model 1", src: "/bryck_block-v1.0.glb" },
    { id: 1, name: "Model 2", src: "/bryck_block-v1.0.glb" },
    { id: 2, name: "Model 3", src: "/bryck_block-v1.0.glb" },
    { id: 3, name: "Model 4", src: "/bryck_block-v1.0.glb" },
    { id: 4, name: "Model 5", src: "/bryck_block-v1.0.glb" },
  ];

  return (
    <div className="min-h-screen container-padding w-full section-gap transition-colors duration-300 bg-[var(--background)] text-[var(--foreground)]">
      {/* Worko Tabs Style */}
      <div className="worko-tabs">
        {models.map((m) => (
          <input
            key={m.id}
            className="state"
            type="radio"
            name="tabs-state"
            id={`tab-${m.id}`}
            checked={activeTab === m.id}
            onChange={() => setActiveTab(m.id)}
          />
        ))}

        <div className="tabs flex-tabs">
          {models.map((m) => (
            <label
              key={m.id}
              htmlFor={`tab-${m.id}`}
              className={`tab ${activeTab === m.id ? "active" : ""}`}
            >
              {m.name}
            </label>
          ))}

          {models.map((m) => (
            <div
              key={m.id}
              className={`panel ${activeTab === m.id ? "active" : ""}`}
            >
              <div className="flex flex-col md:flex-row h-auto items-center">
                {/* Left: Model */}
                <div className="flex-1 flex flex-col justify-center relative pr-0 w-full px-4 md:px-0 mb-8 md:mb-0">
                  <div className="flex justify-center relative">
                    <Canvas
                      style={{
                        width: "100%",
                        maxWidth: "650px",
                        height: "450px",
                      }}
                      camera={{ position: [-20, 10.6, 50], fov: 45 }}
                    >
                      <ambientLight intensity={1.6} />
                      <directionalLight position={[5, 5, 5]} intensity={5} />

                      <Suspense
                        fallback={
                          <div className="text-black">Loading Model...</div>
                        }
                      >
                        <Model url={m.src} rotation={[0, 0, 0]} />
                      </Suspense>

                      <OrbitControls
                        enableZoom={false}
                        autoRotate
                        target={[0, 1.6, 10]}
                      />
                    </Canvas>

                    <div className="absolute bottom-4 right-4">
                      
                        <Image
                          src="/publicOPT/360.webp"
                          alt="360 view"
                          width={48}
                          height={48}                          
                          className="object-contain"
                          style={{ width: 'auto', height: 'auto' }}
                          sizes="48px"
                          loading="lazy"
                          quality={75}
                        />
                      
                    </div>
                  </div>
                </div>

                {/* Right: Info */}
                <div className="flex-1 relative outline outline-[hsl(0deg_0%_0%/0.25)] z-10  px-4 py-4 sm:px-6 md:px-6 mt-2 w-full">
                  <div className="backdrop -z-10 "></div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold mb-4">
                      BRYCK Block
                    </h3>
                    <p className="mb-6 text-sm sm:text-base">
                      BRYCK is a low SWaP, high-performance, petabyte-scale
                      mobile data solution, that weighs only 14 lbs. It captures
                      an impressive 1 petabyte of data in the compact form
                      factor of a construction brick.
                    </p>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-sm sm:text-base">
                        <tbody>
                          <tr className="border-b border-gray-300 dark:border-gray-700">
                            <td className="py-2 font-medium">Capacity</td>
                            <td className="py-2">16TB, 32TB, 64TB, 128TB</td>
                          </tr>
                          <tr className="border-b border-gray-300 dark:border-gray-700">
                            <td className="py-2 font-medium">Dimension</td>
                            <td className="py-2">0.60″ x 3.95″ x 2.75″</td>
                          </tr>
                          <tr className="border-b border-gray-300 dark:border-gray-700">
                            <td className="py-2 font-medium">Weight</td>
                            <td className="py-2">1 lb</td>
                          </tr>
                          <tr className="border-b border-gray-300 dark:border-gray-700">
                            <td className="py-2 font-medium">Throughput</td>
                            <td className="py-2">Up to 30 Gb/s</td>
                          </tr>
                          <tr>
                            <td className="py-2 font-medium">Power Input</td>
                            <td className="py-2">25 W</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-6 sm:mt-8 flex justify-center">
                      <button className="gradient-bg-btn ">Know More</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

useGLTF.preload("/bryck_block-v1.0.glb");
