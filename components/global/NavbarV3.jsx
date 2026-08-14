"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";

import {
  FiArrowRight,
  FiChevronDown,
  FiMenu,
  FiMinus,
  FiPlus,
  FiX,
} from "react-icons/fi";
import DarkModeToggle from "./DarkModeToggle";
import NavbarImageDropdown from "./NavbarImageDropdown";
import { defenceText } from "utils/localize";
import { useCountry } from "utils/CountryContext";

const NavbarV3 = () => {
  const [showLangDesktop, setShowLangDesktop] = useState(false);
  const [showLangMobile, setShowLangMobile] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [currentLang, setCurrentLang] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [expandedMobileItem, setExpandedMobileItem] = useState(null);
  const navRef = useRef(null);
  const { changeCountry } = useCountry();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setHoveredItem(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initialize currentLang from localStorage on mount
  useEffect(() => {
    const params = new URLSearchParams(
      Array.from(searchParams?.entries ? searchParams.entries() : []),
    );
    const langParam = params.get("lang");
    if (langParam === "IN" || langParam === "US" || langParam === "GB") {
      setCurrentLang(langParam);
      localStorage.setItem("selectedCountry", langParam);
    } else {
      const saved = localStorage.getItem("selectedCountry");
      if (saved === "IN" || saved === "US" || saved === "GB") {
        setCurrentLang(saved);
      }
      if (!saved) {
        const fetchCountry = async () => {
          try {
            const res = await fetch("https://ipapi.co/json/");
            const data = await res.json();
            const countryCode = data?.country?.toUpperCase();
            if (countryCode === "IN" || countryCode === "GB") {
              setCurrentLang(countryCode);
              localStorage.setItem("selectedCountry", countryCode);
            } else {
              setCurrentLang("US");
              localStorage.setItem("selectedCountry", "US");
            }
          } catch (err) {
            console.error("Error fetching country:", err);
          }
        };

        fetchCountry();
      }
    }
  }, [searchParams]);

  const dropdownData = {
    Products: {
      title: "Our Products",
      alignment: "left",
      categories: [
        {
          category: "Edge HPC",
          id: "edge-hpc",
          items: [
            {
              id: "bryck-turbo-hpc",
              name: "BRYCK Turbo HPC",
              desc: "Tactical Edge AI and Compute Powerhouse",
            },
            {
              id: "bryck-fxr",
              name: "BRYCK-FXR",
              desc: "Ruggedized Edge AI Kit",
            },
            {
              id: "bryck-cube",
              name: "BRYCK CUBE",
              desc: "Enterprise storage solution",
            },
          ],
        },
        {
          category: "Edge AI",
          id: "edge-ai",
          items: [
            // {
            //   id: "ai-drive",
            //   name: "AI Drive",
            //   desc: "High performance AI device",
            // },
            // {
            //   id: "bryck-ai-cube",
            //   name: "BRYCK AI CUBE",
            //   desc: "Enterprise Edge AI solution",
            // },
            {
              id: "bryck-mini",
              name: "BRYCK Mini",
              desc: "Portable high-speed storage",
            },
            {
              id: "bryck-ai-mini-gpu",
              name: "BRYCK AI Mini GPU",
              desc: "GPU accelerated edge AI",
            },
            {
              id: "bryck-micro-r",
              name: "BRYCK Micro-R",
              desc: "Micro edge compute",
            },
            // {
            //   id: "bryck-ai-mini",
            //   name: "BRYCK AI Mini",
            //   desc: "Compact AI powerhouse",
            // },
            // {
            //   id: "bryck-ai",
            //   name: "BRYCK AI",
            //   desc: "Enterprise AI solution",
            // },
            // {
            //   id: "bryck-edge-hpc",
            //   name: "BRYCK Edge HPC",
            //   desc: "Tactical Edge AI and Compute Powerhouse",
            // },
          ],
        },
        {
          category: "Edge Storage",
          id: "edge-storage",
          items: [
            { id: "bryck", name: "BRYCK", desc: "Scalable enterprise storage" },
            {
              id: "bryck-block",
              name: "BRYCK Block",
              desc: "Modular storage block",
            },
            // { id: "bryck", name: "BRYCK", desc: "Scalable enterprise storage" },
          ],
        },
        // {
        //   category: "Drive",
        //   id: "drive",
        //   items: [
        //     {
        //       id: "drive-bryck-block",
        //       name: "BRYCK Block",
        //       desc: "Secure data transport",
        //     },
        //     {
        //       id: "drive-bryck-ai-block",
        //       name: "AI Drive",
        //       desc: "AI-powered drive unit",
        //     },
        //   ],
        // },
        {
          category: "Data Center",
          id: "data-center",
          items: [
            { id: "bryck-fx", name: "BRYCK-FX", desc: "Flexible compute node" },

            // { id: "ai-rack", name: "AI Rack", desc: "High density AI servers" },
            // {
            //   id: "bronto-stor",
            //   name: "BRONTO STOR",
            //   desc: "Massive scale storage",
            // },
            // { id: "t2-fx", name: "T2-FX", desc: "Flexible compute node" },
            // { id: "t2-fxr", name: "T2-FXR", desc: "Ruggedized Edge AI Kit" },
            // { id: "t2-hx", name: "T2-HX", desc: "High performance compute" },
          ],
        },
        {
          category: "Software",
          id: "software",
          items: [
            {
              id: "bronto-stor",
              name: "BRONTO STOR",
              desc: "Massive scale storage",
            },
          ],
        },
        {
          category: "Data Movement",
          id: "data-movement",
          items: [
            {
              id: "data-dart",
              name: "DATA DART",
              desc: "Fastest data transfer tool",
            },
          ],
        },
      ],
    },
    Industries: {
      title: "Industries",
      alignment: "left",
      items: [
        {
          id: "federal-defence",
          name: `Federal & ${defenceText({ capitalize: true })}`,
          desc: "Air-gapped security for tactical environments",
        },
        {
          id: "aerospace",
          name: "Aerospace",
          desc: "Extreme environment data solutions",
        },
        {
          id: "enterprise",
          name: "Enterprise",
          desc: " Scalable edge AI and storage",
        },
        {
          id: "manufacturing",
          name: "Manufacturing",
          desc: "Smart manufacturing with edge AI",
        },
        {
          id: "media-entertainment",
          name: "Media & Entertainment",
          desc: "High-performance media production",
        },
        {
          id: "energy",
          name: "Energy",
          desc: "Intelligent energy infrastructure",
        },
      ],
    },
    Solutions: {
      title: "Solutions",
      alignment: "center",
      items: [
        {
          id: "distributed-command-and-control",
          name: "Distributed Command & Control",
          desc: "Enabling autonomous, secure & coordinated decision-making.",
        },
        {
          id: "autonomous-guidance-and-navigation-of-unmanned-systems",
          name: "Guidance & Navigation",
          desc: "Real-time autonomous management of unmanned systems.",
        },
        {
          id: "public-safety",
          name: "Public Safety",
          desc: "Air-gapped protection for sensitive information.",
        },
        {
          id: "intelligent-logistics",
          name: "Intelligent Logistics",
          desc: "Autonomous UGV navigation with adaptive pathfinding & terrain analysis.",
        },
        {
          id: "field-parts-manufacturing",
          name: "Field Parts Manufacturing",
          desc: "AI-powered detection, tagging & redaction of sensitive data in documents.",
        },
        {
          id: "real-time-threat-identification",
          name: "Real time threat Identification",
          desc: "Edge AI application using Computer Vision for real-time, localized Object Detection.",
        },
        ...(currentLang !== "IN"
          ? [
              {
                name: "How to Procure",
                desc: "Explore other Edge AI applications here ...",
                href: "/procure",
                isButton: true,
              },
            ]
          : []),
        {
          id: "partners",
          name: "Tsecond-NVIDIA",
          desc: "Solutions built for Autonomy, Security and Speed.",
          href: "/solutions/partners",
        },
      ],
    },
    Resources: {
      title: "Resources",
      alignment: "center",
      disabled: true,
      items: [
        {
          id: "case-studies",
          name: "Case Studies",
          desc: "Success Stories",
        },
        {
          id: "news",
          name: "News",
          desc: "News & Insights",
          external: "https://medium.com/@tsecond.inc",
        },
        {
          id: "whitepapers",
          name: "Whitepapers",
          desc: "In-depth Knowledge",
        },
        {
          id: "faq",
          name: "FAQ",
          desc: "Frequently Asked Questions",
        },
      ],
    },
    Company: {
      title: "Company",
      alignment: "center",
      disabled: true,
      items: [
        {
          id: "about-us",
          name: "About Us",
          desc: "Who we are & what we do",
        },
        {
          id: "support-and-services",
          name: "Services & Support",
          desc: "Help, training & assistance",
        },
        {
          id: "investor-relations",
          name: "Investor Relations",
          desc: "Financial updates & reports",
        },
        {
          id: "learning",
          name: "Learning & Skill Building",
          desc: "Grow skills with our programs",
        },
        {
          id: "partners",
          name: "Become a Partner",
          desc: "Join our partner ecosystem",
        },
        {
          id: "communities",
          name: "Communities",
          desc: "Connect, share and contribute",
        },
      ],
    },
  };

  const defaultImageData = {
    imageSrc: "/productsOPT/subpage/block-image.webp",
    title: "TSECOND IS THE TRUSTED FORCE BEHIND TOMORROW'S TECHNOLOGY.",
    description:
      "With innovation as our compass and integrity as our foundation, we engineer impact that lasts.",
  };

  const solutionsImageData = {
    imageSrc: "/publicOPT/tsec-nvidia-v3.webp",
    title: "SOLUTIONS BUILT FOR AUTONOMY, SECURITY and SPEED.",
    description: `Empowering ${defenceText()}, enterprise and industrial missions through edge intelligence and real-time decision-making.`,
  };

  const navItems = [
    { name: "Products", href: "/products", disabled: true },
    { name: "Industries", href: "/industries", disabled: true },
    { name: "Solutions", href: "/solutions", disabled: true },
    // { name: "Company", href: "/company", disabled: true },
    { name: "About us", href: "/about-us" },
    { name: "Careers", href: "/careers" },
    // { name: "Contact", href: "/contact" },
    { name: "News", href: "/blog", external: false },
  ];

  const languages = [
    { code: "IN", name: "IND", flag: "/publicOPT/India-flag.webp" },
    { code: "US", name: "USA", flag: "/publicOPT/us-flag.webp" },
    { code: "GB", name: "UK", flag: "/publicOPT/uk-flag.webp" },
  ];

  const selectedLang =
    languages.find((l) => l.code === currentLang) || languages[0];

  const handleLangChange = (langCode) => {
    setCurrentLang(langCode);
    localStorage.setItem("selectedCountry", langCode);
    changeCountry(langCode);

    const params = new URLSearchParams(
      Array.from(searchParams?.entries ? searchParams.entries() : []),
    );
    params.set("lang", langCode);
    router.push(`${pathname}?${params.toString()}`);

    window.dispatchEvent(
      new CustomEvent("countryChange", { detail: langCode }),
    );
    setShowLangDesktop(false);
    setShowLangMobile(false);
  };

  useEffect(() => {
    setHoveredItem(null);
    setMobileMenu(false);
    setExpandedMobileItem(null); // Reset mobile expansion on route change
  }, [pathname]);

  // NEW: Toggle mobile dropdown
  const toggleMobileDropdown = (itemName) => {
    setExpandedMobileItem((prev) => (prev === itemName ? null : itemName));
  };

  return (
    <nav className="h-[var(--navbar-height)] container-padding flex items-center fixed w-full top-0 z-50  bg-[var(--background)] text-[var(--foreground)] shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-colors duration-300">
      <div className="h-full mx-auto flex justify-between items-center w-full relative">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            <Image
              src="/publicOPT/tsecond-logo.webp"
              alt="Logo"
              width={130}
              height={50}
              className="object-contain block dark:hidden"
              loading="lazy"
              quality={75}
            />
            <Image
              src="/publicOPT/TSECOND-Logo-White.png"
              alt="Logo"
              width={130}
              height={50}
              className="object-contain hidden dark:block"
              loading="lazy"
              quality={75}
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div
          ref={navRef}
          className="hidden xl:flex items-center space-x-10 h-full "
        >
          {navItems.map((item) => (
            <div
              onClick={() =>
                setHoveredItem((prev) =>
                  prev === item.name ? null : item.name,
                )
              }
              key={item.name}
              className=" group h-full flex items-center cursor-pointer"
            >
              <Link
                href={item.href}
                className={`flex items-center gap-1 relative pt-[2px] hover:opacity-80 h-full ${
                  item?.disabled && "pointer-events-none"
                }`}
              >
                <span className="">{item.name}</span>
                {dropdownData[item.name] && (
                  <span className="ml-1 transition-transform duration-300">
                    {hoveredItem === item.name ? (
                      <FiMinus
                        size={14}
                        className="transition-all duration-300"
                      />
                    ) : (
                      <FiPlus
                        size={14}
                        className="transition-all duration-300"
                      />
                    )}
                  </span>
                )}

                <span
                  className={`absolute left-0 bottom-0 h-[4px] w-0 
                               border-b-[4.02px] border-transparent
                               [border-image:linear-gradient(90.05deg,#AA00F8_-11.07%,#008DFF_105.59%)_1]
                               transition-all duration-300
                               ${
                                 pathname === item.href ||
                                 pathname.startsWith(item.href + "/")
                                   ? "w-full"
                                   : "group-hover:w-full"
                               }`}
                ></span>
              </Link>

              {/* Desktop Dropdown - keeping existing code */}
              {/* Desktop Dropdown */}
              {dropdownData[item.name] && (
                <div
                  className={`absolute top-full w-fit
bg-[var(--megamenu-bg)] backdrop-blur-2xl backdrop-saturate-150
text-white shadow-xl border border-white/30 rounded-[6px]
overflow-hidden
transform transition-all duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)]
origin-top
${
  hoveredItem === item.name
    ? "opacity-100 visible translate-y-0 scale-y-100"
    : "opacity-0 invisible translate-y-3 scale-y-95 pointer-events-none"
}
left-1/2 -translate-x-1/2 z-50`}
                >
                  {item.name === "Products" &&
                  dropdownData.Products.categories ? (
                    <>
                      <div className="flex gap-4 items-center pt-6 pl-6">
                        <div className="text-[17px] 3xl:text-[18px] font-mont font-semibold">
                          Products
                        </div>
                        <div>|</div>
                        <div
                          className="text-[16px] 3xl:text-[18px] hover:underline hover:underline-offset-2 cursor-pointer font-mont font-medium flex items-center gap-2"
                          onClick={() => router.push("/products")}
                        >
                          View All Products <FiArrowRight />
                        </div>
                      </div>
                      <div className="h-[1px]  bg-white/50 mt-2 mx-6"></div>
                      <div className="grid grid-cols-3 w-full min-w-[1200px] ">
                        {/* Column 1 */}
                        <div className="flex flex-col text-nowrap p-6 pt-5 pb-22">
                          <div className="absolute w-[1px] h-[90%] border-l border-white/50 left-0"></div>

                          <Link
                            href="/products/edge-hpc"
                            className="text-[17px] 3xl:text-[18px] font-mont font-semibold mb-2 py-1 border-b border-white/50 uppercase"
                          >
                            Edge HPC
                          </Link>
                          {dropdownData.Products.categories
                            .find((cat) => cat.category === "Edge HPC")
                            ?.items.map((subItem) => (
                              <Link
                                key={subItem.id}
                                href={`/products/edge-hpc?tab=${subItem.id}`}
                                className="py-2 hover:bg-white/10 rounded-md px-2 block"
                              >
                                <div className="text-[15px] 3xl:text-[16px] font-medium font-mont ">
                                  {subItem.name}
                                </div>
                                {subItem.desc && (
                                  <div className="text-[13px] 3xl:text-[14px] text-gray-300 whitespace-normal break-words w-full">
                                    {subItem.desc}
                                  </div>
                                )}
                              </Link>
                            ))}

                          {currentLang === "IN" && (
                            <>
                              <Link
                                href="/products/data-center"
                                className="text-[17px] 3xl:text-[18px] font-mont font-semibold mt-4 mb-2 py-1 border-b border-white/50 uppercase"
                              >
                                Data Center
                              </Link>
                              {dropdownData.Products.categories
                                .find((cat) => cat.category === "Data Center")
                                ?.items.map((subItem) => (
                                  <Link
                                    key={subItem.id}
                                    href={`/products/data-center?tab=${subItem.id}`}
                                    className="py-2 hover:bg-white/10 rounded-md px-2 block"
                                  >
                                    <div className="text-[15px] 3xl:text-[16px] font-mont font-medium">
                                      {subItem.name}
                                    </div>
                                    {subItem.desc && (
                                      <div className="text-[13px] 3xl:text-[14px] text-gray-300">
                                        {subItem.desc}
                                      </div>
                                    )}
                                  </Link>
                                ))}
                            </>
                          )}

                          {currentLang !== "IN" && (
                            <Link
                              href={"/procure"}
                              className="md:ml-2 absolute bottom-8"
                            >
                              <button class="gradient-bg-btn">
                                How to Procure
                              </button>
                            </Link>
                          )}
                        </div>

                        {/* Column 2 */}
                        <div className="flex flex-col relative text-nowrap p-6 pt-5">
                          <div className="absolute w-[1px] h-[90%] border-l border-white/50 left-0"></div>
                          <Link
                            href="/products/edge-ai"
                            className="text-[17px] 3xl:text-[18px] font-semibold font-mont mb-2 py-1 border-b border-white/50 uppercase"
                          >
                            Edge AI
                          </Link>
                          {dropdownData.Products.categories
                            .find((cat) => cat.category === "Edge AI")
                            ?.items.map((subItem) => (
                              <Link
                                key={subItem.id}
                                href={`/products/edge-ai?tab=${subItem.id}`}
                                className="py-2 hover:bg-white/10 rounded-md px-2 block"
                              >
                                <div className="text-[15px] 3xl:text-[16px] font-medium font-mont ">
                                  {subItem.name}
                                </div>
                                {subItem.desc && (
                                  <div className="text-[13px] 3xl:text-[14px] text-gray-300 whitespace-normal break-words w-full">
                                    {subItem.desc}
                                  </div>
                                )}
                              </Link>
                            ))}

                          {currentLang === "IN" && (
                            <>
                              <Link
                                href="/products/software"
                                className="text-[17px] 3xl:text-[18px] font-mont font-semibold mt-4 mb-2 py-1 border-b border-white/50 uppercase"
                              >
                                Software
                              </Link>
                              {dropdownData.Products.categories
                                .find((cat) => cat.category === "Software")
                                ?.items.map((subItem) => (
                                  <Link
                                    key={subItem.id}
                                    href={`/products/software?tab=${subItem.id}`}
                                    className="py-2 hover:bg-white/10 rounded-md px-2 block"
                                  >
                                    <div className="text-[15px] 3xl:text-[16px] font-mont font-medium">
                                      {subItem.name}
                                    </div>
                                    {subItem.desc && (
                                      <div className="text-[13px] 3xl:text-[14px] text-gray-300">
                                        {subItem.desc}
                                      </div>
                                    )}
                                  </Link>
                                ))}
                            </>
                          )}
                        </div>

                        {/* Column 3 */}
                        {
                          <div className="flex flex-col relative  text-nowrap p-6 pt-5">
                            <div className="absolute w-[1px] h-[90%] border-l border-white/50 left-0"></div>
                            <Link
                              href="/products/edge-storage"
                              className="text-[17px] 3xl:text-[18px] font-semibold font-mont mb-2 py-1 border-b border-white/50 uppercase"
                            >
                              Edge Storage
                            </Link>
                            {dropdownData.Products.categories
                              .find((cat) => cat.category === "Edge Storage")
                              ?.items.map((subItem) => (
                                <Link
                                  key={subItem.id}
                                  href={`/products/edge-storage?tab=${subItem.id}`}
                                  className="py-2 hover:bg-white/10 rounded-md px-2 block"
                                >
                                  <div className="text-[15px] 3xl:text-[16px] font-medium font-mont">
                                    {subItem.name}
                                  </div>
                                  {subItem.desc && (
                                    <div className="text-[13px] 3xl:text-[14px] text-gray-300">
                                      {subItem.desc}
                                    </div>
                                  )}
                                </Link>
                              ))}
                            <Link
                              href="https://datadart.services/"
                              className="text-[17px] 3xl:text-[18px] font-mont font-semibold mt-4 mb-2 py-1 border-b border-white/50 uppercase"
                            >
                              Data Movement
                            </Link>
                            {dropdownData.Products.categories
                              .find((cat) => cat.category === "Data Movement")
                              ?.items.map((subItem) => (
                                <a
                                  key={subItem.id}
                                  href="https://datadart.services/"
                                  target="_blank"
                                  className="py-2 hover:bg-white/10 rounded-md px-2 block"
                                >
                                  <div className="text-[15px] 3xl:text-[16px] font-mont font-medium">
                                    {subItem.name}
                                  </div>
                                  {subItem.desc && (
                                    <div className="text-[13px] 3xl:text-[14px] text-gray-300">
                                      {subItem.desc}
                                    </div>
                                  )}
                                </a>
                              ))}
                          </div>
                        }
                        {/* <NavbarImageDropdown
                          {...defaultImageData}
                          marginClass="-mt-16"
                        /> */}
                      </div>
                    </>
                  ) : (
                    <div className="flex min-w-[900px]">
                      {/* Left Column */}
                      <div className="w-full flex-shrink-0 flex flex-col p-6 pb-0 pe-6">
                        {/* Section Title */}
                        <div className="col-span-2 text-[17px] 3xl:text-[18px] font-mont font-semibold pb-2 border-b border-white/50 text-left">
                          {dropdownData[item.name]?.title}
                        </div>

                        {/* Items */}
                        <div className="flex-1 relative py-2">
                          {/* Divider Line */}
                          <div
                            className="w-[1px] h-[90%] absolute left-1/2 -translate-x-1/2 
         border-r border-white/50 top-1/2 -translate-y-1/2"
                          ></div>

                          <div className="grid grid-cols-2">
                            {dropdownData[item.name].items?.map(
                              (subItem, i) => (
                                <div
                                  key={subItem.id || subItem.name + i}
                                  className={`${
                                    i % 2 !== 0 ? "ps-6" : ""
                                  } cursor-pointer transition text-left pe-6`}
                                >
                                  {subItem.isButton ? (
                                    <Link
                                      href={subItem.href}
                                      scroll={false}
                                      className="p-3 flex items-center justify-start h-full"
                                    >
                                      <button className="gradient-bg-btn">
                                        How to Procure
                                      </button>
                                    </Link>
                                  ) : subItem.external ? (
                                    <a
                                      href={subItem.external}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="p-3 rounded-md hover:bg-white/10 font-mont h-full w-full flex flex-col"
                                    >
                                      <span className="text-[15px] 3xl:text-[16px] font-mont font-medium">
                                        {subItem.name}
                                      </span>
                                      {subItem.desc && (
                                        <span className="text-[13px] 3xl:text-[14px] text-gray-300">
                                          {subItem.desc}
                                        </span>
                                      )}
                                    </a>
                                  ) : (
                                    <Link
                                      href={
                                        item.name === "Solutions"
                                          ? subItem.href
                                            ? subItem.href
                                            : subItem.id
                                              ? `/solutions#${subItem.id}`
                                              : `/solutions`
                                          : subItem.id
                                            ? `/${item.name
                                                .replace(/\s+/g, "-")
                                                .toLowerCase()}/${subItem.id}`
                                            : `/${item.name
                                                .replace(/\s+/g, "-")
                                                .toLowerCase()}`
                                      }
                                      scroll={item.name === "Solutions"}
                                      className="p-3 rounded-md hover:bg-white/10 font-mont h-full w-full flex flex-col"
                                    >
                                      <span className="text-[15px] 3xl:text-[16px] font-mont font-medium">
                                        {subItem.name}
                                      </span>
                                      {subItem.desc && (
                                        <span className="text-[13px] 3xl:text-[14px] text-gray-300">
                                          {subItem.desc}
                                        </span>
                                      )}
                                    </Link>
                                  )}
                                </div>
                              ),
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right Column with Images */}
                      {/* <NavbarImageDropdown
                        {...(item.name === "Solutions"
                          ? {
                              ...solutionsImageData,
                              link: "/solutions/partners",
                            }
                          : defaultImageData)}
                      /> */}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Buttons */}
        <div className="flex items-center gap-3 md:gap-6">
          {/* <div className="relative">
            <button
              onClick={() => setShowLangDesktop(!showLangDesktop)}
              className="flex items-center gap-1 h-[28px] w-[76px] hover:cursor-pointer px-2 text-xs font-medium rounded-full bg-[var(--indicator-background)] text-[var(--gray-white)] justify-center"
            >
              <div className="relative w-[14px] h-[14px]">
                <Image
                  src={selectedLang.flag}
                  alt="Flag"
                  fill
                  className="object-contain"
                  loading="lazy"
                  sizes="14px"
                  quality={75}
                  style={{ objectFit: "contain" }}
                />
              </div>
              {selectedLang.name}
              <FiChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  showLangDesktop ? "rotate-180" : ""
                }`}
              />
            </button>

            {showLangDesktop && (
              <div className="absolute top-12 -right-8 w-40 bg-black/60 backdrop-blur-md shadow-lg border border-white/30 rounded-md z-50 text-white">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLangChange(lang.code)}
                    className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-white/10 w-full text-left"
                  >
                    <div className="relative w-[18px] h-[18px]">
                      <Image
                        src={lang.flag}
                        alt={lang.name}
                        fill
                        className="object-contain"
                        loading="lazy"
                        sizes="18px"
                        quality={75}
                      />
                    </div>
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div> */}

          <button
            onClick={() => setMobileMenu(true)}
            className="text-2xl xl:hidden"
          >
            <FiMenu />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 xl:hidden transition-all duration-500 ease-in-out ${
          mobileMenu ? "translate-x-0" : "translate-x-full"
        } `}
      >
        <div className="absolute top-0 left-0 w-screen h-full bg-[var(--megamenu-bg)] backdrop-blur-2xl text-white shadow-lg p-6 flex flex-col overflow-y-auto scrollbar-hide">
          <button
            onClick={() => setMobileMenu(false)}
            className="self-end text-2xl mb-6"
          >
            <FiX />
          </button>
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <div key={item.name} className="flex flex-col">
                {/* Main Item with +/- icon - Clickable entire row */}
                <div
                  onClick={() => {
                    if (dropdownData[item.name]) {
                      toggleMobileDropdown(item.name);
                    } else {
                      router.push(item.href);
                      setMobileMenu(false);
                    }
                  }}
                  className="flex items-center justify-between py-2 border-b border-white/20 cursor-pointer"
                >
                  <span
                    className={`flex-1 text-lg ${
                      item.disabled && "pointer-events-none"
                    }`}
                  >
                    {item.name}
                  </span>

                  {/* Plus/Minus Icon for items with dropdowns */}
                  {dropdownData[item.name] && (
                    <span className="ml-2">
                      {expandedMobileItem === item.name ? (
                        <FiMinus size={20} />
                      ) : (
                        <FiPlus size={20} />
                      )}
                    </span>
                  )}
                </div>

                {/* Collapsible Dropdown Content */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    expandedMobileItem === item.name
                      ? "max-h-[2000px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  {item.name === "Products" ? (
                    <>
                      <div
                        className="pt-4 text-[16px] cursor-pointer font-poppins-semibold flex items-center gap-2 pl-4 pb-2"
                        onClick={() => {
                          router.push("/products");
                          setMobileMenu(false);
                        }}
                      >
                        View All Products <FiArrowRight />
                      </div>
                      {currentLang !== "IN" && (
                        <Link
                          href={"/procure"}
                          className="py-4 !mt-4 2xl:py-1 ml-4"
                        >
                          <button class="gradient-bg-btn">
                            How to Procure
                          </button>
                        </Link>
                      )}
                      <div>
                        {dropdownData[item.name]?.categories?.map(
                          (category) => {
                            if (
                              (category.id === "software" ||
                                category.id === "data-center") &&
                              currentLang !== "IN"
                            ) {
                              return null;
                            }
                            return (
                              <div
                                className="mt-3 pl-4"
                                key={category.category}
                              >
                                {category.category === "Data Movement" ? (
                                  <a
                                    href="https://datadart.services"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-2 text-sm border-b border-white/20 block"
                                  >
                                    {category.category}
                                  </a>
                                ) : (
                                  <Link
                                    href={`/products/${category.id}`}
                                    onClick={() => setMobileMenu(false)}
                                    className="py-2 text-sm border-b border-white/20 block"
                                  >
                                    {category.category}
                                  </Link>
                                )}

                                <div className="pl-4 py-2 flex flex-col gap-2 mt-2">
                                  {category.items.map((subItem) => (
                                    <div key={subItem.id}>
                                      {category.category === "Data Movement" ? (
                                        <a
                                          href="https://datadart.services"
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="py-2 text-sm"
                                        >
                                          {subItem.name}
                                        </a>
                                      ) : (
                                        <Link
                                          href={`/products/${category.id}?tab=${subItem.id}`}
                                          onClick={() => setMobileMenu(false)}
                                          className="py-2 text-sm"
                                        >
                                          {subItem.name}
                                        </Link>
                                      )}

                                      {subItem.desc && (
                                        <div className="text-sm text-gray-300">
                                          {subItem.desc}
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          },
                        )}
                      </div>
                    </>
                  ) : (
                    dropdownData[item.name]?.items && (
                      <div className="pl-4 py-2 flex flex-col gap-2 mt-2">
                        {dropdownData[item.name]?.items.map((subItem) => (
                          <div key={subItem.name} className="py-2 text-sm">
                            {/* ✅ BUTTON CASE (More Use-cases) */}
                            {subItem.isButton ? (
                              <Link
                                href={subItem.href}
                                onClick={() => setMobileMenu(false)}
                                className="inline-flex mt-2"
                              >
                                <button
                                  type="button"
                                  className="gradient-bg-btn"
                                >
                                  {subItem.name}
                                </button>
                              </Link>
                            ) : item.name === "About Us" ? (
                              <Link
                                href="/about-us"
                                onClick={() => setMobileMenu(false)}
                                className="font-medium"
                              >
                                {subItem.name}
                              </Link>
                            ) : subItem.external ? (
                              <a
                                href={subItem.external}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium"
                              >
                                {subItem.name}
                              </a>
                            ) : (
                              <Link
                                href={
                                  item.name === "Solutions"
                                    ? subItem.href
                                      ? subItem.href
                                      : subItem.id
                                        ? `/solutions#${subItem.id}`
                                        : `/solutions`
                                    : subItem.id
                                      ? `/${item.name
                                          .replace(/\s+/g, "-")
                                          .toLowerCase()}/${subItem.id}`
                                      : `/${item.name
                                          .replace(/\s+/g, "-")
                                          .toLowerCase()}`
                                }
                                scroll={item.name === "Solutions"}
                                onClick={() => setMobileMenu(false)}
                                className="font-medium"
                              >
                                {subItem.name}
                              </Link>
                            )}

                            {/* Description (skip for button automatically) */}
                            {subItem.desc && !subItem.isButton && (
                              <div className="text-xs text-gray-300">
                                {subItem.desc}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )
                  )}
                </div>
              </div>
            ))}
            {/* <NavbarImageDropdown {...defaultImageData} /> */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarV3;
