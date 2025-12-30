import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import DarkModeToggle from "./DarkModeToggle";

const Navbar = () => {
  const [showLangDesktop, setShowLangDesktop] = useState(false);
  const [showLangMobile, setShowLangMobile] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [currentLang, setCurrentLang] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);

  // const location = useLocation();
  // const navigate = useNavigate();
  const router = useRouter();

  // Initialize currentLang from localStorage on mount
  useEffect(() => {
    const params = new URLSearchParams(window.router.query);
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
  }, []);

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
              name: "AI Drive",
              desc: "High performance AI device",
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
              name: "BRYCK Block",
              desc: "Modular storage block",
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
              name: "BRYCK Block",
              desc: "Secure data transport",
            },
            {
              id: "drive-bryck-ai-block",
              name: "BRYCK AI Block",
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
    Solutions: {
      title: "Our Solutions",
      alignment: "left",
      items: [
        {
          id: "aerospace",
          name: "Aerospace",
          desc: "Intelligence at New Heights",
        },
        {
          id: "enterprise",
          name: "Enterprise",
          desc: "Powering Enterprise Innovation",
        },
        {
          id: "federal-defence",
          name: "Federal Defence",
          desc: "Secure Data, Stronger Defence",
        },
        {
          id: "manufacturing",
          name: "Manufacturing",
          desc: "Smarter Manufacturing Through Data",
        },
        {
          id: "media-entertainment",
          name: "Media & Entertainment",
          desc: "Seamless Data for Creative Power",
        },
      ],
    },
    Applications: {
      title: "Applications",
      alignment: "center",
      items: [
        { name: "Edge Applications", desc: "Intelligence Where It Matters" },
        {
          name: "Enterprise Exchange",
          desc: "Seamless Content, Smarter Collaboration",
        },
        { name: "Edge Analytics", desc: "Real-Time Insights at the Edge" },
        {
          name: "What we do",
          desc: "Empowering Smarter Decisions at the Edge",
        },
      ],
    },
    "About Us": {
      title: "About Tsecond",
      alignment: "center",
      items: [
        { name: "Our Team", desc: "Redefining Data Mobility and Edge AI" },
        {
          name: "Branding",
          desc: "Redefining Data Mobility and Edge Intelligence",
        },
        { name: "Careers", desc: "Innovate, Learn, Grow" },
        { name: "Investor Relation", desc: "Partnering for Growth" },
      ],
    },
    Resources: {
      title: "Resources",
      alignment: "center",
      disabled: true,
      items: [
        { id: "blogs", name: "Blogs", desc: "Insights & Updates" },
        {
          id: "case-studies",
          name: "Case Studies",
          desc: "Success Stories",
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

  const navItems = [
    { name: "Products", href: "/products" },
    { name: "Solutions", href: "/solutions" },
    { name: "Applications", href: "/applications" },
    { name: "About Us", href: "/about-us" },
    { name: "Resources", href: "/resources", disabled: true },
    { name: "Contact", href: "/contact" },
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

    const params = new URLSearchParams(window.router.query);
    params.set("lang", langCode);
    router.push(`?${params.toString()}`);

    window.dispatchEvent(
      new CustomEvent("countryChange", { detail: langCode })
    );
    setShowLangDesktop(false);
    setShowLangMobile(false);
  };
  useEffect(() => {
    setHoveredItem(null);
    setMobileMenu(false);
  }, [location.pathname, ]);

  return (
    <nav className="h-[var(--navbar-height)] container-padding flex items-center fixed w-full top-0 z-50  bg-[var(--background)] text-[var(--foreground)] shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-colors duration-300">
      <div className="h-full mx-auto flex justify-between items-center w-full relative">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            
              <Image
                src="/publicOPT/tsecond-logo.webp"
                alt="Tsecond home logo"
                 width={130}
              height={50}
                className="object-contain"
                loading="lazy"
                quality={75}
              />
            
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10 h-full ">
          {navItems.map((item) => (
            <div
              onMouseEnter={() => setHoveredItem(item.name)}
              onMouseLeave={() => setHoveredItem(null)}
              key={item.name}
              className=" group h-full flex items-center"
            >
              <Link
                 href={item.href}
                className={`flex items-center gap-1 relative pt-[2px] hover:opacity-80 h-full ${
                  item?.disabled && "pointer-events-none"
                }`}
              >
                <span className="">{item.name}</span>
                {dropdownData[item.name] && (
                  <FiChevronDown
                    size={14}
                    className="transition-transform duration-200 group-hover:rotate-180"
                  />
                )}
                <span
                  className={`absolute left-0 bottom-0 h-[4px] w-0 
                               border-b-[4.02px] border-transparent
                               [border-image:linear-gradient(90.05deg,#AA00F8_-11.07%,#008DFF_105.59%)_1]
                               transition-all duration-300
                               ${
                                 location.pathname.startsWith(item.href)
                                   ? "w-full"
                                   : "group-hover:w-full"
                               }`}
                ></span>
              </Link>

              {/* Dropdown */}
              {dropdownData[item.name] && (
                <div
                  className={`absolute top-full 
          bg-[var(--megamenu-bg)] backdrop-blur-2xl backdrop-saturate-150
          text-white shadow-xl border border-white/30 rounded-md
          transition-all duration-200 transform
          ${
            hoveredItem === item.name
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible translate-y-2 pointer-events-none"
          }
          left-1/2 -translate-x-1/2 z-50 `}
                >
                  {item.name === "Products" &&
                  dropdownData.Products.categories ? (
                    <div className="grid grid-cols-4 gap-8 w-full min-w-[1200px]">
                      {/* Column 1 */}
                      <div className="flex flex-col  text-nowrap p-6">
                        <Link
                           href="/products/edge-ai"
                          className="text-[18px] font-semibold font-mont mb-2 py-1 border-b border-white/50 uppercase"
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
                              <div className="text-base font-medium font-mont">
                                {subItem.name}
                              </div>
                              {subItem.desc && (
                                <div className="text-sm text-gray-300">
                                  {subItem.desc}
                                </div>
                              )}
                            </Link>
                          ))}
                      </div>

                      {/* Column 2 */}
                      <div className="flex flex-col border-l ps-8 border-white/50  text-nowrap py-6">
                        <Link
                           href="/products/edge-storage"
                          className="text-[18px] font-semibold font-mont mb-2 py-1 border-b border-white/50 uppercase"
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
                              <div className="text-base font-medium font-mont">
                                {subItem.name}
                              </div>
                              {subItem.desc && (
                                <div className="text-sm text-gray-300">
                                  {subItem.desc}
                                </div>
                              )}
                            </Link>
                          ))}

                        <Link
                           href="/products/drive"
                          className="text-[18px] font-mont font-semibold mt-4 mb-2 py-1 border-b border-white/50 uppercase"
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
                              <div className="text-base font-mont font-medium">
                                {subItem.name}
                              </div>
                              {subItem.desc && (
                                <div className="text-sm text-gray-300">
                                  {subItem.desc}
                                </div>
                              )}
                            </Link>
                          ))}
                      </div>

                      {/* Column 3 */}
                      <div className="flex flex-col border-l ps-8 border-white/50  text-nowrap py-6">
                        <Link
                           href="/products/data-center"
                          className="text-[18px] font-mont font-semibold mb-2 py-1 border-b border-white/50 uppercase"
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
                              <div className="text-base font-mont font-medium">
                                {subItem.name}
                              </div>
                              {subItem.desc && (
                                <div className="text-sm text-gray-300">
                                  {subItem.desc}
                                </div>
                              )}
                            </Link>
                          ))}

                        <Link
                           href="/products/data-movement"
                          className="text-[18px] font-mont font-semibold mt-4 mb-2 py-1 border-b border-white/50 uppercase"
                        >
                          Data Movement
                        </Link>
                        {dropdownData.Products.categories
                          .find((cat) => cat.category === "Data Movement")
                          ?.items.map((subItem) => (
                            <Link
                              key={subItem.id}
                               href={`/products/data-movement?tab=${subItem.id}`}
                              className="py-2 hover:bg-white/10 rounded-md px-2 block"
                            >
                              <div className="text-base font-mont font-medium">
                                {subItem.name}
                              </div>
                              {subItem.desc && (
                                <div className="text-sm text-gray-300">
                                  {subItem.desc}
                                </div>
                              )}
                            </Link>
                          ))}
                      </div>
                      <div className="flex flex-col bg-black/50 px-3 py-6 rounded-r-md  ">
                        <div className="flex-1 py-3">
                          <div className="relative w-[300px] h-[200px] mx-auto">
                            <Image
                              src="/mini-gpu.webp"
                              alt="BRYCK Platform AI"
                              fill
                              className="object-contain"
                              loading="lazy"
                              quality={75}
                            />
                          </div>
                        </div>
                        <div className="h-[2px] bg-white/50 "></div>
                        <div className="flex-1 p-3 rounded-[10px] py-3">
                          <h5 className="mt-2  font-semibold leading-tight">
                            Tsecond delivers impact with innovation and
                            reliability.
                          </h5>
                          <p className="text-white/50 dark:text-gray-400 text-[12px] mt-3">
                            Tsecond delivers impactful solutions across diverse
                            sectors, including Media &amp; Entertainment,
                            Enterprise, Federal &amp; Defence, Manufacturing,
                            and Aerospace.
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex min-w-[1000px]">
                      <div className="w-2/3  p-6">
                        <div className="grid grid-cols-2 gap-x-8 text-nowrap">
                          <div className="col-span-2 text-[18px] font-mont font-semibold mb-2 pb-2 border-b border-white/50 text-left">
                            {dropdownData[item.name].title}
                          </div>
                          {dropdownData[item.name].items?.map((subItem, i) =>
                            subItem.id ? (
                              <Link
                                key={subItem.id}
                                 href={`/${item.name.toLowerCase()}/${subItem.id}`}
                                className={`p-3 rounded-md font-mont w-full  hover:bg-white/10 cursor-pointer transition text-left`}
                              >
                                <div className="text-base font-mont font-medium">
                                  {subItem.name}
                                </div>
                                {subItem.desc && (
                                  <div className="text-sm text-gray-300">
                                    {subItem.desc}
                                  </div>
                                )}
                              </Link>
                            ) : (
                              <div
                                key={subItem.name}
                                className="p-3 rounded-md hover:bg-white/10 cursor-pointer transition text-left "
                              >
                                <div className="text-base font-mont font-medium">
                                  {subItem.name}
                                </div>
                                {subItem.desc && (
                                  <div className="text-sm text-gray-300">
                                    {subItem.desc}
                                  </div>
                                )}
                              </div>
                            )
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col bg-black/50 px-3 py-6 rounded-r-md flex-1 ">
                        <div className="flex-1 py-3">
                          <div className="relative w-[300px] h-[200px] mx-auto">
                            <Image
                              src="/mini-gpu.webp"
                              alt="BRYCK Platform AI"
                              fill
                              className="object-contain"
                              loading="lazy"
                              quality={75}
                            />
                          </div>
                        </div>
                        <div className="h-[2px] bg-white/50 "></div>
                        <div className="flex-1 p-3 rounded-[10px] py-3">
                          <h5 className="mt-2  font-semibold leading-tight">
                            Tsecond delivers impact with innovation and
                            reliability.
                          </h5>
                          <p className="text-white/50 dark:text-gray-400 text-[12px] mt-3">
                            Tsecond delivers impactful solutions across diverse
                            sectors, including Media &amp; Entertainment,
                            Enterprise, Federal &amp; Defence, Manufacturing,
                            and Aerospace.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center gap-6">
          <div className="relative">
            <button
              onClick={() => setShowLangDesktop(!showLangDesktop)}
              className="flex items-center gap-1 h-[28px] w-[76px] hover:cursor-pointer px-2 text-xs font-medium rounded-full bg-gray-200 text-gray-700 justify-center"
            >
              <div className="relative w-[14px] h-[14px]">
                <Image
                  src={selectedLang.flag}
                  alt="Flag"
                  fill
                  className="object-contain"
                  loading="lazy"
                  quality={75}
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
                        quality={75}
                      />
                    </div>
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <DarkModeToggle />
        </div>

        {/* Mobile Right */}
        <div className="md:hidden flex items-center gap-3 relative ">
          <button
            onClick={() => setShowLangDesktop(!showLangDesktop)}
            className="flex items-center gap-1 h-[28px] w-[76px] hover:cursor-pointer px-2 text-xs font-medium rounded-full bg-gray-200 text-gray-700 justify-center"
          >
                            <div className="relative w-[14px] h-[14px]">
                              <Image
                                src={selectedLang.flag}
                                alt="Flag"
                                fill
                                className="object-contain"
                                loading="lazy"
                                quality={75}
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
                                quality={75}
                              />
                            </div>
                  {lang.name}
                </button>
              ))}
            </div>
          )}
          <DarkModeToggle />
          <button onClick={() => setMobileMenu(true)} className="text-2xl">
            <FiMenu />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="fixed inset-0 left-0 bg-[var(--megamenu-bg)] z-50 md:hidden   ">
          <div className="absolute top-0 left-0 w-screen  h-full bg-[var(--megamenu-bg)] backdrop-blur-lg text-white shadow-lg p-6 flex flex-col  overflow-y-auto">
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
                    className={`py-2 text-lg ${
                      item.disabled && "pointer-events-none"
                    }`}
                  >
                    {item.name}
                  </Link>
                  {item.name === "Products" ? (
                    <div className="">
                      {dropdownData[item.name]?.categories?.map((category) => (
                        <div className="mt-3">
                          <Link
                             href={`/products/${category.id}`}
                            key={category.category}
                            onClick={() => setMobileMenu(false)}
                            className="py-2 text-sm border-b border-white/20"
                          >
                            {category.category}
                          </Link>
                          <div className="pl-4 py-2 flex flex-col gap-2 backdrop-blur-md bg-black/50 rounded-[10px] mt-2">
                            {category.items.map((item) => (
                              <Link
                                 href={`/products/${category.id}?tab=${item.id}`}
                                className="py-2 text-sm border-b border-white/20"
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    dropdownData[item.name]?.items && (
                      <div className="pl-4 py-2 flex flex-col gap-2 backdrop-blur-md bg-black/50 rounded-[10px] mt-2">
                        {dropdownData[item.name]?.items.map((subItem) =>
                          subItem.id ? (
                            <Link
                              key={subItem.id}
                               href={`/${item.name.toLowerCase()}/${subItem.id}`}
                              onClick={() => setMobileMenu(false)}
                              className="py-2 text-sm border-b border-white/20"
                            >
                              {subItem.name}
                            </Link>
                          ) : (
                            <div
                              key={subItem.name}
                              className="py-2 text-sm border-b border-white/20"
                            >
                              <div className="font-medium">{subItem.name}</div>
                              {subItem.desc && (
                                <div className="text-xs text-gray-300">
                                  {subItem.desc}
                                </div>
                              )}
                            </div>
                          )
                        )}
                      </div>
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
