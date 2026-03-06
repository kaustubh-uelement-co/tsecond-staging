"use client";
import Breadcrumb from "@components/global/Breadcrumb";
import Link from "next/link";
import { useEffect } from "react";

export const Sitemap = () => {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace("#", "");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, []);

  const mainNav = [
    { label: "Landing Page", redirect: "/" },
    { label: "Objective", redirect: "/#mission" },
    { label: "Use Cases", redirect: "/#videodemo" },
    { label: "Hardware Showcase", redirect: "/#product" },
    { label: "Software Showcase", redirect: "/#dashboard" },
    // { label: "Case Studies", redirect: "/#case-study" },
    { label: "Partnerships", redirect: "/#partners" },
    { label: "Testimonials", redirect: "/#testimonials" },
  ];

  const products = {
    "Edge AI": [
      { name: "BRYCK Mini", redirect: "/products/edge-ai?tab=bryck-mini" },
      {
        name: "BRYCK AI Mini",
        redirect: "/products/edge-ai?tab=bryck-ai-mini",
      },
      // { name: "AI Drive", redirect: "/products/edge-ai?tab=ai-drive" },
      // {
      //   name: "BRYCK AI CUBE",
      //   redirect: "/products/edge-ai?tab=bryck-ai-cube",
      // },
      // {
      //   name: "BRYCK AI Mini GPU",
      //   redirect: "/products/edge-ai?tab=bryck-ai-mini-gpu",
      // },
      // { name: "BRYCK AI", redirect: "/products/edge-ai?tab=bryck-ai" },
    ],
    "Edge HPC": [
      {
        name: "BRYCK Turbo HPC",
        redirect: "/products/edge-hpc?tab=bryck-turbo-hpc",
      },
      {
        name: "BRYCK-FXR",
        redirect: "/products/edge-hpc?tab=bryck-fxr",
      },
    ],
    "Edge Storage": [
      {
        name: "BRYCK Block",
        redirect: "/products/edge-storage?tab=bryck-block",
      },
      { name: "BRYCK CUBE", redirect: "/products/edge-storage?tab=bryck-cube" },
      // { name: "BRYCK Mini", redirect: "/products/edge-storage?tab=bryck-mini" },
      // { name: "BRYCK", redirect: "/products/edge-storage?tab=bryck" },
    ],
    Software: [
      {
        name: "BRONTO STOR",
        redirect: "/products/software?tab=bronto-stor",
      },
      // {
      //   name: "BRYCK Block",
      //   redirect: "/products/drive?tab=drive-bryck-block",
      // },
      // {
      //   name: "AI Drive",
      //   redirect: "/products/drive?tab=drive-bryck-ai-block",
      // },
    ],
    "Data Center": [
      { name: "BRYCK", redirect: "/products/data-center?tab=bryck" },
      { name: "BRYCK-FX", redirect: "/products/data-center?tab=bryck-fx" },
      // { name: "AI Rack", redirect: "/products/data-center?tab=ai-rack" },
      // {
      //   name: "BRONTO STOR",
      //   redirect: "/products/data-center?tab=bronto-stor",
      // },
      // { name: "T2-FX", redirect: "/products/data-center?tab=t2-fx" },
      // { name: "T2-FXR", redirect: "/products/data-center?tab=t2-fxr" },
      // { name: "T2-HX", redirect: "/products/data-center?tab=t2-hx" },
    ],
    "Data Movement": [
      { name: "DATA DART", redirect: "https://datadart.services/" },
    ],
  };

  const industries = [
    { name: "Federal & Defence", redirect: "/industries/federal-defence" },
    { name: "Aerospace", redirect: "/industries/aerospace" },
    { name: "Enterprise", redirect: "/industries/enterprise" },
    { name: "Manufacturing", redirect: "/industries/manufacturing" },
    {
      name: "Media & Entertainment",
      redirect: "/industries/media-entertainment",
    },
    { name: "Energy", redirect: "/industries/energy" },
  ];

  const solutions = [
    {
      title: "Distributed Command & Control",
      subtitle: "More Use-cases",
      redirect: "/solutions#distributed-command-and-control",
    },
    {
      title: "Guidance & Navigation",
      subtitle: "Tsecond-NVIDIA Solutions",
      redirect:
        "/solutions#autonomous-guidance-and-navigation-of-unmanned-systems",
    },
    {
      title: "Safeguarding National Security Data",
      redirect: "/solutions#safeguard-national-security-data",
    },
    {
      title: "Critical Infrastructure Protection",
      redirect: "/solutions#critical-infrastructure-protection",
    },
    {
      title: "Telemetry Intelligence",
      redirect:
        "/solutions#synthetic-simulation-training-in-multi-domain-environments",
    },
    {
      title: "Object Detection",
      redirect: "/solutions#object-detection-using-computer-vision",
    },
  ];

  const partners = [
    { title: "Nvidia", redirect: "/solutions/partners" },
    { title: "US Army", redirect: "/partners/devcom" },
    { title: "BigBear.ai", redirect: "/partners/bigbear-ai" },
  ];

  const supportLegal = [
    { title: "About Us", redirect: "/about-us" },
    { title: "Contact", redirect: "/contact" },
    { title: "Careers", redirect: "/careers" },
    { title: "News", redirect: "/blog" },
    { title: "Help Center", redirect: "/contact" },
    { title: "Terms of Use", redirect: "/terms" },
    { title: "Legal", redirect: "/legal" },
  ];

  const breadObj = {
    home: "/",
    Sitemap: "/privacy",
  };

  return (
    <div className="w-full bg-white">
      <div className="pt-10 md:mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div>
      <div className="mx-auto container-padding">
        <h1 className="fl1 mb-12 text-center">Sitemap</h1>

        <section className="mb-16">
          <h2 className="font-poppins-semibold md:text-[26px] w-fit text-[16px] mb-6 pb-4 border-b border-gray-300 gradient-text">
            Home
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {mainNav.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="text-black">●</span>
                <Link
                  href={item.redirect}
                  scroll={false}
                  className="fl4 text-left hover:text-purple-600 hover:underline transition-colors cursor-pointer"
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section className="mb-16">
          <h2 className="font-poppins-semibold md:text-[26px] w-fit text-[16px] mb-6 pb-4 border-b border-gray-300 gradient-text">
            Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10">
            {Object.entries(products).map(([category, items]) => (
              <div key={category}>
                <h3 className="fl3 font-semibold mb-4">{category}</h3>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item.name} className="flex items-start gap-2">
                      <span className="text-black">●</span>
                      <Link
                        href={item.redirect}
                        className="fl4 hover:text-purple-600 hover:underline transition-colors cursor-pointer"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Industries Section */}
        <section className="mb-16">
          <h2 className="font-poppins-semibold md:text-[26px] w-fit text-[16px] mb-6 pb-4 border-b border-gray-300 gradient-text">
            Industries
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {industries.map((industry) => (
              <div key={industry.name} className="flex items-center gap-2">
                <span className="text-black">●</span>
                <Link
                  href={industry.redirect}
                  className="fl4 hover:text-purple-600 hover:underline transition-colors cursor-pointer"
                >
                  {industry.name}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Solutions Section */}
        <section className="mb-16">
          <h2 className="font-poppins-semibold md:text-[26px] w-fit text-[16px] mb-6 pb-4 border-b border-gray-300 gradient-text">
            Solutions
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
            {solutions.map((solution, idx) => (
              <div key={idx}>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-black">●</span>

                    {solution.redirect ? (
                      <Link
                        href={solution.redirect}
                        scroll={false}
                        className="fl4 hover:text-purple-600 hover:underline transition-colors cursor-pointer"
                      >
                        {solution.title}
                      </Link>
                    ) : (
                      <span className="fl4">{solution.title}</span>
                    )}
                  </li>

                  {solution.subtitle && (
                    <li className="flex items-start gap-2">
                      <span className="text-black">●</span>
                      <span className="fl4">{solution.subtitle}</span>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Partners Section */}
        <section className="mb-16">
          <h2 className="font-poppins-semibold md:text-[26px] w-fit text-[16px] mb-6 pb-4 border-b border-gray-300 gradient-text">
            Partners
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
            {partners.map((item, idx) => (
              <div key={idx}>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-black">●</span>

                    <Link
                      href={item.redirect}
                      scroll={false}
                      className="fl4 hover:text-purple-600 hover:underline transition-colors cursor-pointer"
                    >
                      {item.title}
                    </Link>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Support & Legal Section */}
        <section className="mb-16">
          <h2 className="font-poppins-semibold md:text-[26px] w-fit text-[16px] mb-6 pb-4 border-b border-gray-300 gradient-text">
            Support & Legal
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
            {supportLegal.map((item, idx) => (
              <div key={idx}>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-black">●</span>

                    <Link
                      href={item.redirect}
                      scroll={false}
                      className="fl4 hover:text-purple-600 hover:underline transition-colors cursor-pointer"
                    >
                      {item.title}
                    </Link>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
