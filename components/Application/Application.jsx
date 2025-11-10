"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Breadcrumb from "@components/global/Breadcrumb";

const Application = () => {
    const router = useRouter();

    const breadObj = {
        home: "/",
        Solutions: "/solutions"
    };

    const features = [
        {
            title: "Distributed Command &amp Control",
            img: "/applicationsOPT/Autonomousguidanceandnavi.webp",
        },
        {
            title: "Autonomous Guidance &amp Navigation of Unmanned Systems",
            img: "/applicationsOPT/Autonomousguidance.webp",
        },
        {
            title: "Safeguard National Security Data",
            img: "/applicationsOPT/safeguardnational.webp",
        },
        {
            title: "Critical Infrastructure Protection",
            img: "/applicationsOPT/criticalinfrastructure protection.webp",
        },
        {
            title: "Synthetic Simulation &amp Training in Multi-domain Environments",
            img: "/applicationsOPT/multidomainsensor.webp",
        },
        {
            title: "Multi-domain sensor Data Collection, Analysis &amp Forcasting at the Edge",
            img: "/applicationsOPT/multidomain sensondata.webp",
        },
        {
            title: "Cotested Logistics",
            img: "/applicationsOPT/generated-image.webp",
        },
        {
            title: "Object Detection using Computer Vision",
            img: "/applicationsOPT/objectdetection.webp",
        },
        {
            title: "GIS DATA Mapping",
            img: "/applicationsOPT/Gisdatamapping.webp",
        },
        {
            title: "Offline Chatbots with Generative AI",
            img: "/applicationsOPT/offlinechatbot.webp",
        },
    ];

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

            <section className="section-block-padding container-padding">
                <div className="grid grid-cols-2 md:grid-cols-5 p-4">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className="relative group overflow-hidden cursor-pointer"
                            onClick={() => router.push('/solutions/uses')}
                        >
                            <div className="relative w-full md:h-60 h-40">
                                <Image
                                    loading="lazy"
                                    src={item.img}
                                    alt={item.title}
                                    fill
                                    className="object-cover group-hover:scale-105 duration-300 transition-all ease-in-out"
                                    quality={75}
                                />
                            </div>
                            <div className="absolute inset-0 bg-black/20 flex items-end">
                                <h3 className="md:text-[14px] text-[10px] text-white font-bold !font-mont-bold md:p-3 p-3 bg-black/20 backdrop-blur-md w-full h-20 flex justify-start items-center">
                                    {item.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="relative w-full flex items-center justify-center text-white px-6 md:px-20 bg-cover bg-center bg-[url(/publicOPT/cloud-bg.webp)] py-10 border-b border-b-gray-700">
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 max-w-6xl w-full flex flex-col items-start gap-6 sm:gap-8">
                    <div className="title">
                        Our <span className="text-purple-400">Industries</span>
                    </div>
                    <div className="sub-title">
                        Capture. Store. Move. <br /> Without limits.
                    </div>
                    <div className="bg-white/20 p-2 rounded-[10px] backdrop-blur-[4px]">
                        <div className="p-6  rounded-[10px] bg-black/50 backdrop-blur-md max-w-md">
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
                        onClick={() => router.push("/industries")}
                    >
                        Learn more
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Application;
