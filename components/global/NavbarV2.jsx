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
import DarkModeToggle from "./DarkModeToggle"; // assuming this is your own component
import DarkModeToggleV2 from "./DarkModeToggleV2"; // assuming this is your own component
import NavbarImageDropdown from "./NavbarImageDropdown";

const NavbarV2 = () => {
  const [showLangDesktop, setShowLangDesktop] = useState(false);
  const [showLangMobile, setShowLangMobile] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [currentLang, setCurrentLang] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const navRef = useRef(null);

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

  // const location = useLocation();
  // const navigate = useNavigate();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initialize currentLang from localStorage on mount
  useEffect(() => {
    // Build a mutable URLSearchParams from the readonly searchParams
    const params = new URLSearchParams(
      Array.from(searchParams?.entries ? searchParams.entries() : [])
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
            // Fetch country info from IP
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
          category: "Edge AI",
          id: "edge-ai",
          items: [
            {
              id: "ai-drive",
              name: "AI Drive (U.2)",
              desc: "High performance AI device",
            },
            {
              id: "bryck-ai-cube",
              name: "BRYCK AI CUBE",
              desc: "Enterprise Edge AI solution",
            },
            {
              id: "bryck-ai-mini",
              name: "BRYCK AI Mini",
              desc: "Compact AI powerhouse",
            },
            {
              id: "bryck-ai-mini-gpu",
              name: "BRYCK AI Mini GPU",
              desc: "GPU accelerated edge AI",
            },
            {
              id: "bryck-ai",
              name: "BRYCK AI",
              desc: "Enterprise AI solution",
            },
          ],
        },
        {
          category: "Edge Storage",
          id: "edge-storage",
          items: [
            {
              id: "bryck-block",
              name: "BRYCK Block (U.2)",
              desc: "Modular storage block",
            },
            {
              id: "bryck-cube",
              name: "BRYCK CUBE",
              desc: "Enterprise storage solution",
            },
            {
              id: "bryck-mini",
              name: "BRYCK Mini",
              desc: "Portable high-speed storage",
            },
            { id: "bryck", name: "BRYCK", desc: "Scalable enterprise storage" },
          ],
        },
        {
          category: "Drive",
          id: "drive",
          items: [
            {
              id: "drive-bryck-block",
              name: "BRYCK Block (U.2)",
              desc: "Secure data transport",
            },
            {
              id: "drive-bryck-ai-block",
              name: "AI Drive (U.2)",
              desc: "AI-powered drive unit",
            },
          ],
        },
        {
          category: "Data Center",
          id: "data-center",
          items: [
            { id: "ai-rack", name: "AI Rack", desc: "High density AI servers" },
            {
              id: "bronto-stor",
              name: "BRONTO STOR",
              desc: "Massive scale storage",
            },
            { id: "t2-fx", name: "T2-FX", desc: "Flexible compute node" },
            { id: "t2-hx", name: "T2-HX", desc: "High performance compute" },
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
          name: "Federal & Defence",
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
          // id: "distributed-command-control",
          // id: "uses",
          name: "Distributed Command & Control",
          desc: "Enabling autonomous, secure & coordinated decision-making.",
        },
        {
          // id: "guidance-navigation",
          // id: "uses",
          name: "Guidance & Navigation",
          desc: "Real-time autonomous management of unmanned systems.",
        },
        {
          // id: "national-security-data",
          // id: "uses",
          name: "Safeguarding National Security Data",
          desc: "Air-gapped protection for sensitive information.",
        },
        {
          // id: "infrastructure-protection",
          // id: "uses",
          name: "Critical Infrastructure Protection",
          desc: "Secure, real-time monitoring and anomaly detection.",
        },
        {
          // id: "telemetry-intelligence",
          // id: "uses",
          name: "Telemetry Intelligence",
          desc: "Multi-domain sensor data collection, analysis & forecasting at the Edge.",
        },
        {
          // id: "object-detection",
          name: "Object Detection",
          // id: "uses",
          desc: "Edge AI application using Computer Vision for real-time, localized Object Detection.",
        },
        {
          // id: "more-use-cases",
          name: "More Use-cases ...",
          // id: "uses",
          desc: "Explore other Edge AI applications here ...",
        },
        {
          // id: "Tsecond-NVIDIA",
          name: "Tsecond-NVIDIA",
          id: "partners",
          desc: "Solutions built for Autonomy, Security, and Speed.",
        },
      ],
    },
    // "About Us": {
    //   title: "About TSecond",
    //   alignment: "center",
    //   items: [
    //     { name: "Company", desc: "Redefining Data Mobility and Edge AI" },
    //     {
    //       name: "What we do",
    //       desc: "Empowering Smarter Decisions at the Edge",
    //     },
    //     {
    //       name: "Branding",
    //       desc: "Redefining Data Mobility and Edge Intelligence",
    //     },
    //     { name: "Careers", desc: "Innovate, Learn, Grow" },
    //     { name: "Investor Relation", desc: "Partnering for Growth" },
    //   ],
    // },
    Resources: {
      title: "Resources",
      alignment: "center",
      disabled: true,
      items: [
        // {
        //   id: "blogs",
        //   name: "Blogs",
        //   desc: "Insights & Updates",
        //   external: "https://medium.com/@tsecond.inc",
        // },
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
  };

  const defaultImageData = {
    imageSrc: "/productsOPT/subpage/block-image.webp",
    title: "TSECOND IS THE TRUSTED FORCE BEHIND TOMORROW’S TECHNOLOGY.",
    description:
      "With innovation as our compass and integrity as our foundation, we engineer impact that lasts.",
  };

  const solutionsImageData = {
    imageSrc: "/publicOPT/tsec-nvidia-v3.webp",
    title: "SOLUTIONS BUILT FOR AUTONOMY, SECURITY, AND SPEED.",
    description:
      "Empowering defense, enterprise, and industrial missions through edge intelligence and real-time decision-making.",
  };

  const navItems = [
    { name: "Products", href: "/products", disabled: true },
    { name: "Industries", href: "/industries", disabled: true },
    { name: "Solutions", href: "/solutions", disabled: true },
    { name: "About Us", href: "/about-us" },
    { name: "Careers", href: "/careers" },
    // { name: "Resources", href: "/resources", disabled: true },
    { name: "Contact", href: "/contact" },
    { name: "Blog", href: "https://medium.com/@tsecond.inc", external: true },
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

    // Build new params from current searchParams
    const params = new URLSearchParams(
      Array.from(searchParams?.entries ? searchParams.entries() : [])
    );
    params.set("lang", langCode);
    // Push full pathname + query so we don't lose the current path
    router.push(`${pathname}?${params.toString()}`);

    window.dispatchEvent(
      new CustomEvent("countryChange", { detail: langCode })
    );
    setShowLangDesktop(false);
    setShowLangMobile(false);
  };
  useEffect(() => {
    setHoveredItem(null);
    setMobileMenu(false);
  }, [pathname]);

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
              className="object-contain"
              loading="lazy"
              quality={75}
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div
          ref={navRef}
          className="hidden md:flex items-center space-x-10 h-full "
        >
          {navItems.map((item) => (
            <div
              // onMouseEnter={() => setHoveredItem(item.name)}
              // onMouseLeave={() => setHoveredItem(null)}
              onClick={() =>
                setHoveredItem((prev) =>
                  prev === item.name ? null : item.name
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

              {/* Dropdown */}
              {dropdownData[item.name] && (
                <div
                  className={`absolute top-full w-fit
    bg-[var(--megamenu-bg)] backdrop-blur-2xl backdrop-saturate-150
    text-white shadow-xl border border-white/30 rounded-md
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
                      <div
                        className="md:pt-8 md:pl-6 text-[22px] hover:underline hover:underline-offset-4 cursor-pointer font-poppins-bold flex items-center gap-2"
                        onClick={() => router.push("/products")}
                      >
                        View All Products <FiArrowRight />
                      </div>
                      <div className="grid grid-cols-4 w-full min-w-[1200px] ">
                        {/* Column 1 */}
                        <div className="flex flex-col  text-nowrap p-6">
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
                                  <div className="text-[13px] 3xl:text-[14px] text-gray-300">
                                    {subItem.desc}
                                  </div>
                                )}
                              </Link>
                            ))}
                        </div>

                        {/* Column 2 */}
                        <div className="flex flex-col relative  text-nowrap p-6">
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
                            href="/products/drive"
                            className="text-[17px] 3xl:text-[18px] font-mont font-semibold mt-4 mb-2 py-1 border-b border-white/50 uppercase"
                          >
                            Drive
                          </Link>
                          {dropdownData.Products.categories
                            .find((cat) => cat.category === "Drive")
                            ?.items.map((subItem) => (
                              <Link
                                key={subItem.id}
                                href={`/products/drive?tab=${subItem.id}`}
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
                        </div>

                        {/* Column 3 */}
                        <div className="flex flex-col relative    text-nowrap p-6">
                          <div className="absolute w-[1px] h-[90%] border-l border-white/50 left-0"></div>
                          <Link
                            href="/products/data-center?tab=ai-rack"
                            className="text-[17px] 3xl:text-[18px] font-mont font-semibold mb-2 py-1 border-b border-white/50 uppercase"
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

                          <Link
                            href="https://datadart.services/"
                            className="text-[17px] 3xl:text-[18px] font-mont font-semibold mt-4 mb-2 py-1 border-b border-white/50 uppercase"
                          >
                            Data Movement
                          </Link>
                          {dropdownData.Products.categories
                            .find((cat) => cat.category === "Data Movement")
                            ?.items.map((subItem) => (
                              // <Link
                              //   key={subItem.id}
                              //   to={`/products/data-movement?tab=${subItem.id}`}
                              //   className="py-2 hover:bg-white/10 rounded-md px-2 block"
                              // >
                              //   <div className="text-base font-mont font-medium">
                              //     {subItem.name}
                              //   </div>
                              //   {subItem.desc && (
                              //     <div className="text-sm text-gray-300">
                              //       {subItem.desc}
                              //     </div>
                              //   )}
                              // </Link>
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
                        <NavbarImageDropdown {...defaultImageData} />
                      </div>
                    </>
                  ) : (
                    <div className="flex min-w-[1100px]">
                      {/* Left Column */}
                      <div className="w-2/3 flex-shrink-0 flex flex-col p-6 pb-0 pe-6">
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
                                  {subItem.external ? (
                                    // External link (e.g., Medium blogs)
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
                                    // Internal link
                                    <Link
                                      href={
                                        subItem.id
                                          ? `/${item.name
                                              .replace(/\s+/g, "-")
                                              .toLowerCase()}/${subItem.id}`
                                          : `/${item.name
                                              .replace(/\s+/g, "-")
                                              .toLowerCase()}`
                                      }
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
                              )
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right Column with Images */}
                      <NavbarImageDropdown
                        {...(item.name === "Solutions"
                          ? {
                              ...solutionsImageData,
                              link: "/solutions/partners",
                            }
                          : defaultImageData)}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Buttons */}
        <div className="flex items-center gap-3 md:gap-6">
          <div className="relative">
            <button
              // style={{ boxShadow: "var(--toggle-boxshadow)" }}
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
              <div className="absolute top-12 left-0 w-40 bg-black/60 backdrop-blur-md shadow-lg border border-white/30 rounded-md z-50 text-white">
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
          </div>
          {/* <DarkModeToggle /> */}
          <DarkModeToggle />
          <button
            onClick={() => setMobileMenu(true)}
            className="text-2xl md:hidden"
          >
            <FiMenu />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-500 ease-in-out ${
          mobileMenu ? "translate-x-0" : "translate-x-full"
        } `}
      >
        <div className="absolute top-0 left-0 w-screen h-full bg-[var(--megamenu-bg)] backdrop-blur-2xl text-white shadow-lg p-6 flex flex-col overflow-y-auto">
          <button
            onClick={() => setMobileMenu(false)}
            className="self-end text-2xl mb-6"
          >
            <FiX />
          </button>
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <div key={item.name} className="flex flex-col">
                <Link
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  className={`py-2 text-lg border-b border-white/20 ${
                    item.disabled && "pointer-events-none"
                  }`}
                >
                  {item.name}
                </Link>
                {item.name === "Products" ? (
                  <>
                    <div
                      className="pt-4 text-[16px] cursor-pointer font-poppins-bold flex items-center gap-2"
                      onClick={() => router.push("/products")}
                    >
                      View All Products <FiArrowRight />
                    </div>
                    <div>
                      {dropdownData[item.name]?.categories?.map((category) => (
                        <div className="mt-3" key={category.category}>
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
                      ))}
                    </div>
                  </>
                ) : (
                  dropdownData[item.name]?.items && (
                    <div className="pl-4 py-2 flex flex-col gap-2 mt-2">
                      {dropdownData[item.name]?.items.map((subItem) => (
                        <div key={subItem.name} className="py-2 text-sm">
                          {item.name === "About Us" ? (
                            <Link
                              href="/about-us"
                              onClick={() => setMobileMenu(false)}
                              className="font-medium"
                            >
                              {subItem.name}
                            </Link>
                          ) : (
                            <Link
                              href={`/${item.name.toLowerCase()}/${
                                subItem.id || ""
                              }`}
                              onClick={() => setMobileMenu(false)}
                              className="font-medium"
                            >
                              {subItem.name}
                            </Link>
                          )}

                          {subItem.desc && (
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
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarV2;
