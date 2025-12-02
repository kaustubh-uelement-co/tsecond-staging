"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { FiFileText, FiShield } from "react-icons/fi";
import Breadcrumb from "@components/global/Breadcrumb";

const Legal = () => {
    const router = useRouter();

    const breadObj = {
        home: "/",
        Legal: "/legal",
    };

    const legalLinks = [
        {
            icon: <FiShield className="text-purple-500 text-2xl" />,
            title: "Privacy Policy",
            desc: "Learn how we collect, use, and protect your personal information.",
            type: "pdf",
            path: "/Tsecond-Privacy-Policy.pdf",
        },
        {
            icon: <FiFileText className="text-blue-500 text-2xl" />,
            title: "Terms & Conditions",
            desc: "Understand the terms of use and conditions for accessing our services.",
            type: "page",
            path: "/terms",
        },
    ];

    const handleClick = (item) => {
        if (item.type === "pdf") {
            window.open(item.path, "_blank");
        } else if (item.type === "page") {
            router.push(item.path);
        }
    };

    return (
        <div>
            <div className="md:pt-10 md:mb-16">
                <Breadcrumb breadObj={breadObj} />
            </div>

            <div className="container-padding section-block-bottom pt-8 md:pt-0 w-full mx-auto">
                <h1 className="title text-center dark:text-white mb-8">Legal</h1>

                <p className="desc text-center text-[var(--muted)] mb-10 max-w-3xl mx-auto">
                    Our legal documents outline how we handle your data, define your rights,
                    and set the standards for using our services responsibly and transparently.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {legalLinks.map((item, idx) => (
                        <div
                            key={idx}
                            onClick={() => handleClick(item)}
                            className="group p-6 bg-white dark:bg-[#1e1e1e] rounded-[10px] shadow-md 
                         border border-gray-200/50 dark:border-white/10 transition-all duration-300 
                         hover:-translate-y-1 hover:shadow-lg cursor-pointer"
                        >
                            <div className="flex items-center gap-4 mb-3">
                                <div className="p-3 rounded-full bg-gray-100 dark:bg-white/10">
                                    {item.icon}
                                </div>
                                <h2 className="sub-title text-lg md:text-xl">{item.title}</h2>
                            </div>
                            <p className="text-sm text-[var(--muted)] dark:text-gray-400 leading-relaxed">
                                {item.desc}
                            </p>
                            <span className="inline-block mt-3 text-blue-500 text-sm group-hover:underline">
                                {item.type === "pdf" ? "View Document →" : "Read More →"}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Legal;
