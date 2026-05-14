"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMediumM,
  FaFacebookSquare,
  FaInstagramSquare,
} from "react-icons/fa";
import "react-phone-input-2/lib/style.css";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Select from "react-select";
import toast from "react-hot-toast";
import {
  buildApiUrl,
  getInternalSecret,
  RECAPTCHA_SITE_KEY,
} from "utils/runtimeEnv";
import PhoneInput from "react-phone-input-2";
import useSafeGoogleReCaptcha from "utils/useSafeGoogleReCaptcha";
import { defenceText } from "utils/localize";
import { FaLinkedin, FaSquareXTwitter } from "react-icons/fa6";

export default function Footer() {
  const router = useRouter();
  const [theme, setTheme] = useState("light");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { executeRecaptcha } = useSafeGoogleReCaptcha();
  const [countryCode, setCountryCode] = useState("US");

  // Add this useEffect after existing useEffects
  useEffect(() => {
    const storedCountryCode = localStorage.getItem("selectedCountry");
    // console.log("Footer - Stored country code:", storedCountryCode);
    if (storedCountryCode === "IN") {
      setCountryCode("IN");
    } else {
      setCountryCode("US");
    }
  }, []);

  useEffect(() => {
    if (window.location.hash === "#footer") {
      setTimeout(() => {
        const footer = document.getElementById("footer");
        if (footer) {
          footer.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, [router]);

  useEffect(() => {
    const updateTheme = () => {
      const currentTheme = localStorage.getItem("theme") || "light";
      setTheme(currentTheme);
    };

    updateTheme();
    window.addEventListener("themeChange", updateTheme);
    return () => window.removeEventListener("themeChange", updateTheme);
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "",
    message: "",
  });
  const productOptions = [
    // EDGE AI Category
    { value: "BRYCK Mini", label: "BRYCK Mini" },
    { value: "BRYCK AI Mini", label: "BRYCK AI Mini" },

    // EDGE STORAGE Category
    { value: "BRYCK Turbo HPC", label: "BRYCK Turbo HPC" },
    { value: "BRYCK-FXR", label: "BRYCK-FXR" },

    // EDGE STORAGE Category
    { value: "BRYCK", label: "BRYCK" },
    { value: "BRYCK CUBE", label: "BRYCK CUBE" },

    // DATA CENTER Category
    { value: "BRYCK Block (U.2)", label: "BRYCK Block" },
    { value: "BRYCK-FX", label: "BRYCK-FX" },

    // DATA MOVEMENT Category
    { value: "BRONTO STOR", label: "BRONTO STOR" },

    // DATA MOVEMENT Category
    { value: "DATA DART", label: "DATA DART" },
  ];

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: "rgba(255,255,255,0.1)",
      border: "none",
      boxShadow: state.isFocused ? "0 0 0 2px #ec4899" : "none",
      borderRadius: "0.375rem",
      padding: "6px",
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: "#1f1f1f",
      borderRadius: "0.375rem",
      overflow: "hidden",
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? "rgba(236,72,153,0.2)" : "#1f1f1f",
      color: "white",
      cursor: "pointer",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "white",
    }),
    placeholder: (provided) => ({
      ...provided,
      color: "rgba(255,255,255,0.6)",
    }),
  };

  const handleProductChange = (selectedOption) => {
    setFormData({ ...formData, product: selectedOption?.value || "" });
  };

  const [errors, setErrors] = useState({});

  const validateForm = (name, value) => {
    let error = "";

    switch (name) {
      case "name":
        if (!value.trim()) error = "Name is required";
        else if (value.length > 25) error = "Name cannot exceed 25 characters";
        break;

      case "company":
        if (value.length > 15) error = "Max 15 characters";
        break;

      case "email":
        if (!value.trim()) error = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Enter a valid email address";
        break;

      case "phone":
        const digits = value.replace(/\D/g, "");
        if (!digits) error = "Phone number is required";
        else if (digits.length > 13)
          error = "Phone can't be more than 13 digits with country code";
        break;

      case "message":
        if (value.length > 200) error = "Message cannot exceed 200 characters";
        break;

      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "name" || name === "company" || name === "product of") {
      const filtered = value.replace(/[^a-zA-Z\s'-]/g, "");
      setFormData((prev) => ({ ...prev, [name]: filtered }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    validateForm(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.company.trim())
      newErrors.company = "Company name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.product.trim())
      newErrors.product = "Product name is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      toast.error("Please fill all required fields before submitting.");
      setIsSubmitted(false);
      return;
    }

    const loadingToast = toast.loading("Submitting...");

    try {
      // Check if executeRecaptcha is available
      if (!executeRecaptcha) {
        toast.error("reCAPTCHA not loaded. Please try again.", {
          id: loadingToast,
        });
        setIsSubmitted(false);
        return;
      }

      // Use executeRecaptcha from the hook instead of window.grecaptcha
      const token = await executeRecaptcha("submit");

      // Map frontend keys to backend API keys
      const apiFieldMap = {
        name: "full_name",
        company: "company_name",
        email: "email",
        phone: "phone",
        product: "product_name",
        message: "message",
      };

      const payload = {};
      Object.keys(formData).forEach((key) => {
        const apiKey = apiFieldMap[key] || key;
        payload[apiKey] = formData[key];
      });

      payload["g-recaptcha-response"] = token;

      const headers = {
        "Content-Type": "application/json",
      };

      const internalSecret = getInternalSecret();
      if (internalSecret) {
        headers["X-Internal-Secret"] = internalSecret;
      }

      const res = await fetch(buildApiUrl("/api/contact"), {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorMessage = await res.text();
        toast.error(errorMessage || "Submission failed. Please try again.", {
          id: loadingToast,
        });
        setIsSubmitted(false);
        return;
      }

      toast.success("Form submitted successfully!", { id: loadingToast });

      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        product: "",
        message: "",
      });
      setErrors({});
      setIsSubmitted(false);
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong. Please try again later.", {
        id: loadingToast,
      });
      setIsSubmitted(false);
    }
  };

  return (
    <footer
      className="relative bg-black bg-cover text-white container-padding py-12 overflow-hidden"
      style={{ backgroundImage: "url('/landingOPT/tsecond-lines1.webp')" }}
      id="footer"
    >
      <div className="gap-12 flex flex-col-reverse lg:flex-row z-10 justify-between">
        {/* LEFT CONTENT */}
        <div className="z-10 3xl:flex-1 max-w-[1200px]">
          <div className="md:mb-6 mb-4">
            <img
              loading="lazy"
              src="/publicOPT/tsecond-logo.webp"
              alt="Tsecond Logo"
              className="object-contain w-[180px] xl:w-[200px] 3xl:w-[230px]"
            />
          </div>

          <div className="ml-2">
            <p className="!text-gray-300 md:mb-10 mb-6 leading-relaxed fl4">
              Tsecond is a {defenceText()}-tech company specializing in
              mission-critical, low-SWaP Edge AI and storage infrastructure for
              tactical operations. Its hyperconverged BRYCK platform integrates
              AI inferencing, petabyte-scale storage and high-performance
              compute into a rugged system engineered for air-gapped and DDIL
              environments. Built with proprietary thermal and hardware
              architectures, BRYCK enables secure, autonomous data processing on
              the move even in power and comms-denied conditions.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:mb-10 mb-14">
              <div>
                <Link href={"/products"}>
                  <h3 className="mb-3 fl3 !text-white">Products</h3>
                </Link>
                <ul className="!text-gray-400 space-y-2 fl4">
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/products/edge-ai"}>EdgeAI</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/products/edge-hpc"}>Edge HPC</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/products/edge-storage"}>Edge Storage</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/products/software"}> Software</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/products/data-center"}>Data Center</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <a
                      href="https://datadart.services/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Data Movement
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-3 fl3 !text-white">Industries</h3>
                <ul className="!text-gray-400 space-y-2 fl4">
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/industries/federal-defence"}>
                      Federal & {defenceText({ capitalize: true })}
                    </Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/industries/aerospace"}>Aerospace</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/industries/manufacturing"}>
                      Manufacturing
                    </Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/industries/media-entertainment"}>M&E</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/industries/energy"}>Energy</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/industries/enterprise"}>Enterprise</Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-3 fl3 !text-white">Resources</h3>
                <ul className="!text-gray-400 space-y-2 fl4">
                  {countryCode == "IN" && (
                    <li className="hover:text-white cursor-pointer">
                      <Link href={"/downloadresources"}>Download Resources</Link>
                    </li>
                  )}
                  {countryCode !== "IN" && (
                    <li className="hover:text-white cursor-pointer">
                      <Link href={"/procure"}>How to Procure</Link>
                    </li>
                  )}
                  {/* <li className="hover:text-white cursor-pointer">
                    <Link href={"/contact"}>Help Center</Link>
                  </li> */}
                  <li
                    className="hover:text-white cursor-pointer"
                    onClick={() =>
                      window.open("/Tsecond-Privacy-Policy.pdf", "_blank")
                    }
                  >
                    Privacy Policy
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/terms"}>Terms of Use</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/legal"}>Legal</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/careers"}>Careers</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/sitemap"}>Sitemap</Link>
                  </li>
                </ul>
              </div>

              <div className="">
                <h3 className="mb-3 fl3 !text-white">Partnerships</h3>
                <ul className="!text-gray-400 space-y-2 fl4">
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/solutions/partners"}>NVIDIA</Link>
                  </li>
                  {countryCode !== "IN" && (
                    <li className="hover:text-white cursor-pointer">
                      <Link href={"/partners/devcom"}>US Army</Link>
                    </li>
                  )}
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/partners/bigbear-ai"}>BigBear.ai</Link>
                  </li>

                  {/* <li className="hover:text-white cursor-pointer">
                    <Link href={"/resources/case-studies"}>Case Studies</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/resources/faq"}>FAQs</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/resources/whitepapers"}>Blog</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/resources/faq"}>News</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link href={"/resources/faq"}>Careers</Link>
                  </li> */}
                </ul>
              </div>
            </div>
          </div>

          {/* <div className="ml-4 text-gray-500 text-sm grid md:grid-cols-2 grid-cols-1 gap-2 w-full">
            <div>
              <span className="font-bold font-mont text-white w-full">
                USA <br />
              </span>{" "}
              1735 North First Street, Suite 110, San Jose, CA – 95112 <br />{" "}
              <span className="flex gap-2 items-center">
                <FiPhone /> +1 3413459208
              </span>
            </div>
            <div className="flex-1">
              <span className="font-bold font-mont text-white w-full">
                INDIA <br />{" "}
              </span>{" "}
               Sattva Knowledge Court, 3rd Floor, 20, 21, Brookefield,
              Bengaluru, KA - 560048 <br />{" "}
              <span className="flex gap-2 items-center">
                <FiPhone />
                +91 8698229010
              </span>
            </div>
          </div> */}
          <div className="absolute bottom-4 md:bottom-10">
            <div className="flex gap-1 text-[18px] 3xl:text-[22px] md:mb-2">
              <a
                href="https://www.facebook.com/tsecond.inc/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="size-[38px] 3xl:size-[50px] grid place-content-center hover:bg-gray-900 transition-all duration-300 ease-in-out"
              >
                <FaFacebookSquare />
              </a>

              <a
                href="https://www.instagram.com/tsecond.inc/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="size-[38px] 3xl:size-[50px] grid place-content-center hover:bg-gray-900 transition-all duration-300 ease-in-out"
              >
                <FaInstagramSquare />
              </a>

              <a
                href="https://x.com/tsecondinc"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="size-[38px] 3xl:size-[50px] grid place-content-center hover:bg-gray-900 transition-all duration-300 ease-in-out"
              >
                <FaSquareXTwitter />
              </a>

              <a
                href="https://www.linkedin.com/company/tsecondinc/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="size-[38px] 3xl:size-[50px] bg-black grid place-content-center hover:bg-gray-900 transition-all duration-300 ease-in-out"
              >
                <FaLinkedin />
              </a>
            </div>

            <p className="text-gray-500 text-sm ml-2">
              © {new Date().getFullYear()} Tsecond Inc. All Rights Reserved.
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="max-w-[550px] md:min-w-[450px] flex justify-center items-start relative mx-auto mt-8">
          <div className="w-full">
            <h1
              className="absolute -top-8 sm:-top-10 left-1/2 transform -translate-x-1/2 
                         text-4xl sm:text-6xl tracking-wide
                         text-white/70 select-none z-0 whitespace-nowrap font-mont-bold"
            >
              CONTACT US
            </h1>

            <div className="bg-gray-700/20 backdrop-blur-[6px] border border-white/20 shadow-xl rounded-[10px] p-6 sm:p-8 z-10">
              <h3 className="fl2 !text-white text-center mb-6">
                Stay Ahead at the Edge
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm lg:text-base font-medium mb-1">
                    Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full rounded-md bg-white/10 text-white placeholder-gray-400 
      px-3 py-2 lg:py-3 outline-none focus:ring-2 ${
        errors.name ? "focus:ring-red-500" : "focus:ring-pink-500"
      }`}
                    placeholder="Enter Name"
                  />
                  {isSubmitted && errors.phone && (
                    <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm lg:text-base font-medium mb-1">
                      Company Name
                    </label>
                    <input
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      className={`w-full rounded-md bg-white/10 text-white placeholder-gray-400 px-3 py-2 lg:py-3 outline-none focus:ring-2 ${
                        errors.company
                          ? "focus:ring-red-500"
                          : "focus:ring-pink-500"
                      }`}
                      placeholder="Company Name"
                    />
                    {isSubmitted && errors.phone && (
                      <p className="text-red-400 text-sm mt-1">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm lg:text-base font-medium mb-1">
                      Email Address
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full rounded-md bg-white/10 text-white placeholder-gray-400 px-3 py-2 lg:py-3 outline-none focus:ring-2 ${
                        errors.email
                          ? "focus:ring-red-500"
                          : "focus:ring-pink-500"
                      }`}
                      placeholder="Enter Email"
                    />
                    {isSubmitted && errors.phone && (
                      <p className="text-red-400 text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone & Product */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm lg:text-base font-medium mb-1">
                      Phone Number
                    </label>
                    <div className="relative z-30 ">
                      <PhoneInput
                        country={(
                          localStorage.getItem("selectedCountry") || "IN"
                        ).toLowerCase()}
                        value={formData.phone}
                        onChange={(phone) => {
                          const formatted = phone.startsWith("+")
                            ? phone
                            : `+${phone}`;
                          setFormData({ ...formData, phone: formatted });
                          if (isSubmitted) {
                            const error = validateField("phone", formatted);
                            setErrors({ ...errors, phone: error });
                          }
                        }}
                        inputStyle={{
                          width: "100%",
                          backgroundColor: "rgba(255,255,255,0.1)",
                          color: "white",
                          border: "0px solid rgba(255,255,255,0.15)",
                          borderRadius: "0.5rem",
                          paddingLeft: "3.2rem",
                          height: "2.9rem",
                          fontSize: "0.95rem",
                        }}
                        buttonStyle={{
                          backgroundColor: "transparent",
                          border: "none",
                          position: "absolute",
                          left: "0.6rem",
                          top: "50%",
                          transform: "translateY(-50%)",
                          padding: "0",
                        }}
                        dropdownStyle={{
                          backgroundColor: "#111",
                          color: "#fff",
                          borderRadius: "0.5rem",
                          border: "1px solid rgba(255,255,255,0.2)",
                        }}
                        containerStyle={{
                          width: "100%",
                          position: "relative",
                        }}
                      />
                    </div>
                    {isSubmitted && errors.phone && (
                      <p className="text-red-400 text-sm mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* <div>
                    <label className="block text-sm lg:text-base font-medium mb-1">
                      Phone Number
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full rounded-md bg-white/10 text-white placeholder-gray-400 px-3 py-2 lg:py-3 outline-none focus:ring-2 ${errors.phone ? "focus:ring-red-500" : "focus:ring-pink-500"
                        }`}
                      placeholder="+XXXX XXXX XXXX"
                    />
                    {errors.phone && (
                      <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div> */}

                  <div>
                    <label className="block text-sm lg:text-base font-medium mb-1">
                      Product of Interest
                    </label>
                    <Select
                      options={productOptions}
                      value={
                        productOptions.find(
                          (opt) => opt.value === formData.product,
                        ) || null
                      }
                      onChange={handleProductChange}
                      styles={customStyles}
                      placeholder="Select"
                      classNamePrefix="react-select"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm lg:text-base 3xl:text-lg font-medium mb-1">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full h-24 3xl:h-[125px] rounded-md bg-white/10 text-white placeholder-gray-400 
                               px-3 py-2 lg:py-3 3xl:py-4 outline-none focus:ring-2 focus:ring-pink-500 text-sm lg:text-base 3xl:text-lg"
                    placeholder="Additional details"
                  />
                </div>

                <div className="flex flex-col items-center gap-3 pt-4">
                  <button type="submit" className="gradient-bg-btn">
                    Submit Now
                  </button>

                  <p className="!text-gray-400 fl4 text-center px-4 mt-2 md:mt-4">
                    This site is protected by reCAPTCHA and the Google{" "}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-400 hover:text-pink-300 underline"
                    >
                      Privacy Policy
                    </a>{" "}
                    and{" "}
                    <a
                      href="https://policies.google.com/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-400 hover:text-pink-300 underline"
                    >
                      Terms of Service
                    </a>{" "}
                    apply.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
