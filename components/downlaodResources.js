"use client";

import React, { useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Phone,
  User,
  ArrowLeft,
  Search,
  Download,
  ShieldCheck,
  Monitor,
  FileText,
  Cpu,
  ChevronDown,
  BadgeCheck,
  CalendarDays,
  HardDrive,
  CircleHelp,
} from "lucide-react";
import toast from "react-hot-toast";

const mockUsers = [
  {
    email: "support@acme.com",
    password: "Demo@123",
    name: "Ravi Kumar",
    company: "Acme Networks",
    phone: "+91 98765 43210",
    entitlement: "Enterprise Support",
    purchasedProducts: [
      {
        id: "prod-1",
        name: "Tsecond EdgeVault X410",
        category: "NVMe Storage Appliance",
        serial: "TS-X410-88421",
        status: "Active",
        warranty: "Covered until Dec 2027",
        lastChecked: "2026-06-18",
        osOptions: ["Ubuntu 22.04", "RHEL 9", "Windows Server 2022"],
        resources: [
          {
            id: "res-1",
            title: "EdgeVault NVMe Driver Package",
            version: "3.2.1",
            releaseDate: "2026-05-12",
            size: "148 MB",
            os: "Ubuntu 22.04",
            type: "Driver",
            importance: "Recommended",
            notes:
              "Includes storage controller stability fixes and queue-depth improvements.",
          },
          {
            id: "res-2",
            title: "Platform Firmware Bundle",
            version: "1.9.0",
            releaseDate: "2026-04-01",
            size: "72 MB",
            os: "RHEL 9",
            type: "Firmware",
            importance: "Critical",
            notes:
              "Recommended before applying the latest diagnostics package.",
          },
          {
            id: "res-3",
            title: "Hardware Installation Guide",
            version: "Rev 6",
            releaseDate: "2026-02-11",
            size: "6 MB",
            os: "All",
            type: "Documentation",
            importance: "Reference",
            notes:
              "Rack, cable, and thermal guidance for first-time deployments.",
          },
          {
            id: "res-4",
            title: "Diagnostics Utility",
            version: "2.4.8",
            releaseDate: "2026-05-26",
            size: "41 MB",
            os: "Windows Server 2022",
            type: "Diagnostics",
            importance: "Optional",
            notes:
              "Exports controller logs and support bundles for field troubleshooting.",
          },
        ],
      },
      {
        id: "prod-2",
        name: "Tsecond Bryck HBA 400",
        category: "PCIe Accelerator Card",
        serial: "TS-HBA-400-1288",
        status: "Active",
        warranty: "Covered until Aug 2028",
        lastChecked: "2026-06-20",
        osOptions: ["Ubuntu 22.04", "RHEL 9", "VMware ESXi 8"],
        resources: [
          {
            id: "res-5",
            title: "Host Bus Adapter Driver",
            version: "5.0.4",
            releaseDate: "2026-05-08",
            size: "96 MB",
            os: "VMware ESXi 8",
            type: "Driver",
            importance: "Critical",
            notes:
              "Required for latest queue-balancing and PCIe error reporting fixes.",
          },
          {
            id: "res-6",
            title: "Firmware Recovery Image",
            version: "2.1.3",
            releaseDate: "2026-03-28",
            size: "58 MB",
            os: "All",
            type: "Firmware",
            importance: "Recommended",
            notes:
              "Use during recovery workflows or controlled upgrade windows.",
          },
          {
            id: "res-7",
            title: "Command Line Toolkit",
            version: "1.7.2",
            releaseDate: "2026-01-14",
            size: "22 MB",
            os: "Ubuntu 22.04",
            type: "Utilities",
            importance: "Optional",
            notes:
              "CLI tooling for adapter health, inventory, and scripted updates.",
          },
        ],
      },
    ],
  },
];

const page = () => {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeUser, setActiveUser] = useState(null);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedOs, setSelectedOs] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [loginData, setLoginData] = useState({
    email: "support@acme.com",
    password: "Demo@123",
  });

  const [registerData, setRegisterData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    password: "",
  });

  const [forgotData, setForgotData] = useState({
    email: "",
  });

  const [errors, setErrors] = useState({});

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone) => {
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 13;
  };

  const passwordRules = useMemo(
    () => ({
      minLength: registerData.password.length >= 8,
      hasUpper: /[A-Z]/.test(registerData.password),
      hasLower: /[a-z]/.test(registerData.password),
      hasNumber: /\d/.test(registerData.password),
    }),
    [registerData.password],
  );

  const selectedProduct = useMemo(() => {
    if (!activeUser?.purchasedProducts?.length) return null;
    return (
      activeUser.purchasedProducts.find(
        (item) => item.id === selectedProductId,
      ) || activeUser.purchasedProducts[0]
    );
  }, [activeUser, selectedProductId]);

  const filteredResources = useMemo(() => {
    if (!selectedProduct) return [];
    return selectedProduct.resources.filter((item) => {
      const matchesOs =
        selectedOs === "All" || item.os === selectedOs || item.os === "All";
      const matchesType = selectedType === "All" || item.type === selectedType;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.version.toLowerCase().includes(query) ||
        item.notes.toLowerCase().includes(query);
      return matchesOs && matchesType && matchesSearch;
    });
  }, [selectedProduct, selectedOs, selectedType, searchQuery]);

  const availableTypes = useMemo(() => {
    if (!selectedProduct) return [];
    return [...new Set(selectedProduct.resources.map((item) => item.type))];
  }, [selectedProduct]);

  const handleMockLogin = (user) => {
    setActiveUser(user);
    setSelectedProductId(user.purchasedProducts?.[0]?.id || null);
    setSelectedOs("All");
    setSelectedType("All");
    setSearchQuery("");
    setIsAuthenticated(true);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!loginData.email.trim()) newErrors.loginEmail = "Email is required";
    else if (!validateEmail(loginData.email))
      newErrors.loginEmail = "Enter a valid email";

    if (!loginData.password.trim())
      newErrors.loginPassword = "Password is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const matchedUser = mockUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );

    if (!matchedUser) {
      setErrors({
        loginPassword:
          "Invalid credentials. Use the demo credentials shown below.",
      });
      return;
    }

    toast.success("Logged in to the support portal.");
    handleMockLogin(matchedUser);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!registerData.fullName.trim())
      newErrors.registerFullName = "Full name is required";
    if (!registerData.email.trim())
      newErrors.registerEmail = "Email is required";
    else if (!validateEmail(registerData.email))
      newErrors.registerEmail = "Enter a valid email";
    if (!registerData.phone.trim())
      newErrors.registerPhone = "Phone number is required";
    else if (!validatePhone(registerData.phone))
      newErrors.registerPhone = "Enter a valid phone number";
    if (!registerData.company.trim())
      newErrors.registerCompany = "Company name is required";
    if (!registerData.password.trim())
      newErrors.registerPassword = "Password is required";
    else if (
      !passwordRules.minLength ||
      !passwordRules.hasUpper ||
      !passwordRules.hasLower ||
      !passwordRules.hasNumber
    ) {
      newErrors.registerPassword = "Password does not meet requirements";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    toast(
      "Registration UI is ready. Backend integration can be connected later.",
      { icon: "🚧" },
    );
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!forgotData.email.trim()) newErrors.forgotEmail = "Email is required";
    else if (!validateEmail(forgotData.email))
      newErrors.forgotEmail = "Enter a valid email";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    toast("Password reset flow is pending backend integration.", {
      icon: "🚧",
    });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveUser(null);
    setSelectedProductId(null);
    setSelectedOs("All");
    setSelectedType("All");
    setSearchQuery("");
    setErrors({});
    setMode("login");
    toast.success("Logged out successfully.");
  };

  const header = (() => {
    if (mode === "login") {
      return {
        title: "Welcome back",
        subtitle:
          "Sign in to access your purchased products, downloads, and support resources.",
      };
    }
    if (mode === "register") {
      return {
        title: "Create account",
        subtitle:
          "Register to request access to product-specific drivers and documentation.",
      };
    }
    return {
      title: "Forgot password",
      subtitle: "Enter your email to begin password recovery.",
    };
  })();

  const getTypeIcon = (type) => {
    if (type === "Driver") return <Cpu size={16} />;
    if (type === "Firmware") return <HardDrive size={16} />;
    if (type === "Documentation") return <FileText size={16} />;
    return <CircleHelp size={16} />;
  };

  const getPriorityClasses = (importance) => {
    if (importance === "Critical")
      return "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-300";
    if (importance === "Recommended")
      return "bg-teal-100 text-teal-700 dark:bg-teal-900/20 dark:text-teal-300";
    if (importance === "Reference")
      return "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300";
    return "bg-gray-100 text-gray-600 dark:bg-white/5 dark:text-gray-300";
  };

  if (isAuthenticated && activeUser) {
    return (
      <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <section
          className="relative overflow-hidden"
          style={{
            backgroundColor: "#050816",
            backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative z-10 container-padding pt-7 md:pt-10 pb-14 md:pb-16">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-[760px]">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 fl4 !text-white/85 backdrop-blur-md">
                  <ShieldCheck size={16} />
                  Authenticated product support
                </div>
                <h1 className="fl1 !text-white max-w-[20ch]">
                  Drivers, firmware, and support downloads for your purchased
                  products
                </h1>
                <p className="fl4 !text-white/80 mt-4 max-w-[70ch]">
                  Access product-specific drivers, release notes, documentation,
                  and diagnostics from one secure portal.
                </p>
              </div>

              <div className="rounded-[16px] border border-white/10 bg-white/10 p-4 backdrop-blur-md md:min-w-[320px]">
                <p className="fl5 !text-white/70">Signed in as</p>
                <h2 className="fl3 !text-white mt-1">{activeUser.name}</h2>
                <p className="fl4 !text-white/80 mt-1">{activeUser.company}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="fl5 !text-white/65">Support plan</p>
                    <p className="fl4 !text-white">{activeUser.entitlement}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-[10px] border border-white/15 px-4 py-2 fl4 !text-white transition hover:bg-white/10"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-20 -mt-8 md:-mt-10 pb-14 md:pb-20">
          <div className="container-padding">
            <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
              <aside className="rounded-[16px] border border-black/10 bg-white p-5 shadow-[0_14px_40px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-[#171717] md:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="fl5 text-gray-500 dark:text-gray-400">
                      Purchased products
                    </p>
                    <h2 className="fl2 text-[var(--black-white)] mt-1">
                      My devices
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#f3f3f3] px-3 py-1 text-xs text-gray-600 dark:bg-white/5 dark:text-gray-300">
                    {activeUser.purchasedProducts.length} items
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {activeUser.purchasedProducts.map((product) => {
                    const active = selectedProduct?.id === product.id;
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          setSelectedProductId(product.id);
                          setSelectedOs("All");
                          setSelectedType("All");
                          setSearchQuery("");
                        }}
                        className={`w-full rounded-[14px] border p-4 text-left transition ${
                          active
                            ? "border-teal-500 bg-teal-50 shadow-sm dark:border-teal-400 dark:bg-teal-500/10"
                            : "border-black/10 bg-[#fafafa] hover:bg-[#f5f5f5] dark:border-white/10 dark:bg-[#202020] dark:hover:bg-[#242424]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="fl4 text-[var(--black-white)]">
                              {product.name}
                            </p>
                            <p className="fl5 mt-1 text-gray-500 dark:text-gray-400">
                              {product.category}
                            </p>
                          </div>
                          <Monitor
                            size={18}
                            className={
                              active
                                ? "text-teal-600 dark:text-teal-300"
                                : "text-gray-400"
                            }
                          />
                        </div>
                        <div className="mt-4 grid gap-2 text-xs text-gray-600 dark:text-gray-300">
                          <div className="flex items-center justify-between gap-3">
                            <span>Serial</span>
                            <span className="font-medium">
                              {product.serial}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span>Status</span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-green-700 dark:bg-green-900/20 dark:text-green-300">
                              <BadgeCheck size={12} />
                              {product.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span>Warranty</span>
                            <span className="font-medium">
                              {product.warranty}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-[14px] border border-black/10 bg-[#fafafa] p-4 dark:border-white/10 dark:bg-[#202020]">
                  <p className="fl4 text-[var(--black-white)]">
                    Demo credentials
                  </p>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Email: support@acme.com
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Password: Demo@123
                  </p>
                </div>
              </aside>

              <section className="rounded-[16px] border border-black/10 bg-white p-5 shadow-[0_14px_40px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-[#171717] md:p-6">
                {selectedProduct && (
                  <>
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <p className="fl5 text-gray-500 dark:text-gray-400">
                          Selected product
                        </p>
                        <h2 className="fl2 text-[var(--black-white)] mt-1">
                          {selectedProduct.name}
                        </h2>
                        <p className="fl4 mt-2 text-gray-500 dark:text-gray-400 max-w-[70ch]">
                          Browse drivers, firmware, diagnostics, and technical
                          documents curated for this product and your entitled
                          support plan.
                        </p>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[440px]">
                        <div className="rounded-[14px] border border-black/10 bg-[#fafafa] p-4 dark:border-white/10 dark:bg-[#202020]">
                          <p className="fl5 text-gray-500 dark:text-gray-400">
                            Support status
                          </p>
                          <p className="fl4 mt-2 text-[var(--black-white)]">
                            {selectedProduct.status}
                          </p>
                        </div>
                        <div className="rounded-[14px] border border-black/10 bg-[#fafafa] p-4 dark:border-white/10 dark:bg-[#202020]">
                          <p className="fl5 text-gray-500 dark:text-gray-400">
                            Resources
                          </p>
                          <p className="fl4 mt-2 text-[var(--black-white)]">
                            {selectedProduct.resources.length} available
                          </p>
                        </div>
                        <div className="rounded-[14px] border border-black/10 bg-[#fafafa] p-4 dark:border-white/10 dark:bg-[#202020]">
                          <p className="fl5 text-gray-500 dark:text-gray-400">
                            Last reviewed
                          </p>
                          <p className="fl4 mt-2 text-[var(--black-white)]">
                            {selectedProduct.lastChecked}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_220px_220px]">
                      <div className="flex items-center rounded-[12px] border border-black/10 bg-[#fafafa] px-3 dark:border-white/10 dark:bg-[#202020]">
                        <Search size={18} className="text-gray-400" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search drivers, versions, or release notes"
                          className="w-full bg-transparent px-3 py-3 outline-none"
                        />
                      </div>

                      <div className="relative">
                        <select
                          value={selectedOs}
                          onChange={(e) => setSelectedOs(e.target.value)}
                          className="w-full appearance-none rounded-[12px] border border-black/10 bg-[#fafafa] px-4 py-3 pr-10 outline-none dark:border-white/10 dark:bg-[#202020]"
                        >
                          <option value="All">All operating systems</option>
                          {selectedProduct.osOptions.map((os) => (
                            <option key={os} value={os}>
                              {os}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={18}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                      </div>

                      <div className="relative">
                        <select
                          value={selectedType}
                          onChange={(e) => setSelectedType(e.target.value)}
                          className="w-full appearance-none rounded-[12px] border border-black/10 bg-[#fafafa] px-4 py-3 pr-10 outline-none dark:border-white/10 dark:bg-[#202020]"
                        >
                          <option value="All">All resource types</option>
                          {availableTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={18}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                      </div>
                    </div>

                    <div className="mt-6 rounded-[14px] border border-black/10 overflow-hidden dark:border-white/10">
                      <div className="hidden md:grid grid-cols-[minmax(0,1.6fr)_140px_120px_140px_140px] gap-4 bg-[#f5f5f5] px-5 py-4 text-sm font-medium text-gray-600 dark:bg-[#202020] dark:text-gray-300">
                        <div>Package</div>
                        <div>Type</div>
                        <div>Version</div>
                        <div>OS</div>
                        <div>Download</div>
                      </div>

                      <div className="divide-y divide-black/10 dark:divide-white/10">
                        {filteredResources.length > 0 ? (
                          filteredResources.map((item) => (
                            <div
                              key={item.id}
                              className="grid gap-4 px-5 py-5 md:grid-cols-[minmax(0,1.6fr)_140px_120px_140px_140px] md:items-start"
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <h3 className="fl4 text-[var(--black-white)]">
                                    {item.title}
                                  </h3>
                                  <span
                                    className={`rounded-full px-2 py-1 text-[11px] ${getPriorityClasses(item.importance)}`}
                                  >
                                    {item.importance}
                                  </span>
                                </div>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-[70ch]">
                                  {item.notes}
                                </p>
                                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                                  <span className="inline-flex items-center gap-1">
                                    <CalendarDays size={13} />{" "}
                                    {item.releaseDate}
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <HardDrive size={13} /> {item.size}
                                  </span>
                                </div>
                              </div>

                              <div>
                                <span className="inline-flex items-center gap-2 rounded-full bg-[#f3f3f3] px-3 py-2 text-sm text-gray-700 dark:bg-white/5 dark:text-gray-300">
                                  {getTypeIcon(item.type)}
                                  {item.type}
                                </span>
                              </div>

                              <div className="text-sm text-gray-700 dark:text-gray-300">
                                {item.version}
                              </div>
                              <div className="text-sm text-gray-700 dark:text-gray-300">
                                {item.os}
                              </div>
                              <div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    toast.success(
                                      `${item.title} download started.`,
                                    )
                                  }
                                  className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--purple)] px-4 py-3 text-sm text-white transition hover:opacity-90 md:w-auto"
                                >
                                  <Download size={16} />
                                  Download
                                </button>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="px-5 py-14 text-center">
                            <h3 className="fl3 text-[var(--black-white)]">
                              No matching resources found
                            </h3>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                              Try changing the operating system, resource type,
                              or search terms.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </section>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section
        className="relative overflow-hidden"
        style={{
          backgroundColor: "#050816",
          backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 container-padding pt-6 md:pt-8 pb-18 md:pb-24">
          <div className="mx-auto mt-12 md:mt-18 max-w-[920px] text-center">
            <div className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 fl4 !text-white/85 backdrop-blur-md">
              Secure drivers and downloads portal
            </div>
            <h1 className="fl1 !text-white mx-auto max-w-[24ch]">
              Access product-specific drivers, firmware, and support files
            </h1>
            <p className="fl4 !text-white/80 mt-5 mx-auto max-w-[760px]">
              Sign in to view purchased products, filter resources by operating
              system, and download the latest validated packages.
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-20 -mt-10 md:-mt-14 pb-14 md:pb-20">
        <div className="container-padding">
          <div className="mx-auto w-full max-w-[720px] rounded-[16px] border border-black/10 bg-white p-5 shadow-[0_14px_40px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-[#171717] sm:p-7 md:p-8">
            <div className="mb-8">
              {mode !== "login" && (
                <button
                  type="button"
                  onClick={() => {
                    setErrors({});
                    setMode("login");
                  }}
                  className="mb-4 inline-flex items-center gap-2 fl4 text-gray-500 transition hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"
                >
                  <ArrowLeft size={16} />
                  Back to login
                </button>
              )}

              <h2 className="fl2 text-[var(--black-white)]">{header.title}</h2>
              <p className="fl4 mt-2 text-gray-500 dark:text-gray-400">
                {header.subtitle}
              </p>
            </div>

            {mode !== "forgot" && (
              <div className="mb-8 grid grid-cols-2 rounded-[12px] bg-[#f3f3f3] p-1 dark:bg-[#232323]">
                <button
                  type="button"
                  onClick={() => {
                    setErrors({});
                    setMode("login");
                  }}
                  className={`rounded-[10px] px-4 py-3 fl4 transition ${
                    mode === "login"
                      ? "bg-white text-black shadow-sm dark:bg-[#111] dark:text-white"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setErrors({});
                    setMode("register");
                  }}
                  className={`rounded-[10px] px-4 py-3 fl4 transition ${
                    mode === "register"
                      ? "bg-white text-black shadow-sm dark:bg-[#111] dark:text-white"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  Register
                </button>
              </div>
            )}

            {mode === "login" && (
              <form onSubmit={handleLoginSubmit} className="space-y-5">
                <div className="rounded-[12px] border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800 dark:border-teal-500/20 dark:bg-teal-500/10 dark:text-teal-200">
                  Demo access: support@acme.com / Demo@123
                </div>

                <div>
                  <label className="mb-2 block fl4">Email</label>
                  <div className="flex items-center rounded-[10px] border border-black/10 bg-[#fafafa] px-3 dark:border-white/10 dark:bg-[#202020]">
                    <Mail size={18} className="text-gray-400" />
                    <input
                      type="email"
                      value={loginData.email}
                      onChange={(e) =>
                        setLoginData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="Enter your email"
                      className="w-full bg-transparent px-3 py-3 outline-none"
                    />
                  </div>
                  {errors.loginEmail && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.loginEmail}
                    </p>
                  )}
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="block fl4">Password</label>
                    <button
                      type="button"
                      onClick={() => {
                        setErrors({});
                        setMode("forgot");
                      }}
                      className="fl4 text-purple-600 transition hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="flex items-center rounded-[10px] border border-black/10 bg-[#fafafa] px-3 dark:border-white/10 dark:bg-[#202020]">
                    <Lock size={18} className="text-gray-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={loginData.password}
                      onChange={(e) =>
                        setLoginData((prev) => ({
                          ...prev,
                          password: e.target.value,
                        }))
                      }
                      placeholder="Enter your password"
                      className="w-full bg-transparent px-3 py-3 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="text-gray-400 transition hover:text-gray-600 dark:hover:text-white"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.loginPassword && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.loginPassword}
                    </p>
                  )}
                </div>

                <button type="submit" className="gradient-bg-btn w-full">
                  Sign in to portal
                </button>

                <p className="fl4 text-center text-gray-500 dark:text-gray-400">
                  Don’t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setMode("register");
                    }}
                    className="text-purple-600 hover:underline"
                  >
                    Create one
                  </button>
                </p>
              </form>
            )}

            {mode === "register" && (
              <form onSubmit={handleRegisterSubmit} className="space-y-5">
                <div>
                  <label className="mb-2 block fl4">Full name</label>
                  <div className="flex items-center rounded-[10px] border border-black/10 bg-[#fafafa] px-3 dark:border-white/10 dark:bg-[#202020]">
                    <User size={18} className="text-gray-400" />
                    <input
                      type="text"
                      value={registerData.fullName}
                      onChange={(e) =>
                        setRegisterData((prev) => ({
                          ...prev,
                          fullName: e.target.value,
                        }))
                      }
                      placeholder="Enter full name"
                      className="w-full bg-transparent px-3 py-3 outline-none"
                    />
                  </div>
                  {errors.registerFullName && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.registerFullName}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block fl4">Email</label>
                    <div className="flex items-center rounded-[10px] border border-black/10 bg-[#fafafa] px-3 dark:border-white/10 dark:bg-[#202020]">
                      <Mail size={18} className="text-gray-400" />
                      <input
                        type="email"
                        value={registerData.email}
                        onChange={(e) =>
                          setRegisterData((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="Enter email"
                        className="w-full bg-transparent px-3 py-3 outline-none"
                      />
                    </div>
                    {errors.registerEmail && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.registerEmail}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block fl4">Phone number</label>
                    <div className="flex items-center rounded-[10px] border border-black/10 bg-[#fafafa] px-3 dark:border-white/10 dark:bg-[#202020]">
                      <Phone size={18} className="text-gray-400" />
                      <input
                        type="tel"
                        value={registerData.phone}
                        onChange={(e) =>
                          setRegisterData((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="Enter phone number"
                        className="w-full bg-transparent px-3 py-3 outline-none"
                      />
                    </div>
                    {errors.registerPhone && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.registerPhone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block fl4">Company name</label>
                  <div className="flex items-center rounded-[10px] border border-black/10 bg-[#fafafa] px-3 dark:border-white/10 dark:bg-[#202020]">
                    <User size={18} className="text-gray-400" />
                    <input
                      type="text"
                      value={registerData.company}
                      onChange={(e) =>
                        setRegisterData((prev) => ({
                          ...prev,
                          company: e.target.value,
                        }))
                      }
                      placeholder="Enter company name"
                      className="w-full bg-transparent px-3 py-3 outline-none"
                    />
                  </div>
                  {errors.registerCompany && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.registerCompany}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block fl4">Password</label>
                  <div className="flex items-center rounded-[10px] border border-black/10 bg-[#fafafa] px-3 dark:border-white/10 dark:bg-[#202020]">
                    <Lock size={18} className="text-gray-400" />
                    <input
                      type={showRegisterPassword ? "text" : "password"}
                      value={registerData.password}
                      onChange={(e) =>
                        setRegisterData((prev) => ({
                          ...prev,
                          password: e.target.value,
                        }))
                      }
                      placeholder="Create password"
                      className="w-full bg-transparent px-3 py-3 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegisterPassword((prev) => !prev)}
                      className="text-gray-400 transition hover:text-gray-600 dark:hover:text-white"
                    >
                      {showRegisterPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                  {errors.registerPassword && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.registerPassword}
                    </p>
                  )}

                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div
                      className={`rounded-md px-3 py-2 ${passwordRules.minLength ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400" : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"}`}
                    >
                      8+ characters
                    </div>
                    <div
                      className={`rounded-md px-3 py-2 ${passwordRules.hasUpper ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400" : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"}`}
                    >
                      1 uppercase
                    </div>
                    <div
                      className={`rounded-md px-3 py-2 ${passwordRules.hasLower ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400" : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"}`}
                    >
                      1 lowercase
                    </div>
                    <div
                      className={`rounded-md px-3 py-2 ${passwordRules.hasNumber ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400" : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"}`}
                    >
                      1 number
                    </div>
                  </div>
                </div>

                <button type="submit" className="gradient-bg-btn w-full">
                  Create account
                </button>
              </form>
            )}

            {mode === "forgot" && (
              <form onSubmit={handleForgotSubmit} className="space-y-5">
                <div>
                  <label className="mb-2 block fl4">Registered email</label>
                  <div className="flex items-center rounded-[10px] border border-black/10 bg-[#fafafa] px-3 dark:border-white/10 dark:bg-[#202020]">
                    <Mail size={18} className="text-gray-400" />
                    <input
                      type="email"
                      value={forgotData.email}
                      onChange={(e) => setForgotData({ email: e.target.value })}
                      placeholder="Enter your email"
                      className="w-full bg-transparent px-3 py-3 outline-none"
                    />
                  </div>
                  {errors.forgotEmail && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.forgotEmail}
                    </p>
                  )}
                </div>

                <button type="submit" className="gradient-bg-btn w-full">
                  Reset password
                </button>

                <p className="fl4 text-center text-gray-500 dark:text-gray-400">
                  Remembered your password?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setMode("login");
                    }}
                    className="text-purple-600 hover:underline"
                  >
                    Go to login
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
