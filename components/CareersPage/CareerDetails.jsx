"use client";

import { useEffect, useState, useRef } from "react";
import PhoneInput from "react-phone-input-2";
import Select from "react-select";
import { toast } from "react-hot-toast";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import "react-phone-input-2/lib/style.css";
import {
  FaLocationDot,
  FaUser,
  FaBriefcase,
  FaHouseLaptop,
  FaDollarSign,
  FaSitemap,
} from "react-icons/fa6";
import { jobsData } from "../../data/jobsData";
import {
  buildApiUrl,
  getInternalSecret,
  RECAPTCHA_SITE_KEY,
} from "utils/runtimeEnv";
import useSafeGoogleReCaptcha from "utils/useSafeGoogleReCaptcha";
import Breadcrumb from "@components/global/Breadcrumb";
import {
  trackCareerView,
  trackApplicationStarted,
  trackCareerApply,
} from "utils/campaignTracker";

const CareerDetails = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { executeRecaptcha } = useSafeGoogleReCaptcha();

  const jobId = parseInt(searchParams.get("id"));
  const fromPage = (parseInt(searchParams.get("page")) || 1) - 1;

  const [jobData, setJobData] = useState(null);
  const [theme, setTheme] = useState("light");
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    workPermit: "",
    jobRole: "",
    city: "",
    state: "",
    country: "",
    linkedinProfile: "",
    heardAbout: "",
    message: "",
    cv: null,
  });

  const careerViewSentRef = useRef(null);
  const applicationStartedRef = useRef(false);

  useEffect(() => {
    const job = jobsData.find((j) => j.id === jobId);
    if (job) {
      setJobData(job);
      setFormData((prev) => ({
        ...prev,
        jobRole: job.title,
      }));
    } else {
      router.push(`/careers?page=${fromPage + 1}`);
    }
  }, [jobId, fromPage, router]);

  useEffect(() => {
    if (jobData?.id !== undefined && careerViewSentRef.current !== jobData.id) {
      careerViewSentRef.current = jobData.id;
      trackCareerView(jobData.title);
    }
  }, [jobData?.id, jobData?.title]);

  const handleApplicationStart = () => {
    if (applicationStartedRef.current || !jobData?.title) return;
    applicationStartedRef.current = true;
    trackApplicationStarted(jobData.title);
  };

  useEffect(() => {
    const updateTheme = () => {
      const currentTheme = localStorage.getItem("theme") || "light";
      setTheme(currentTheme);
    };

    updateTheme();
    window.addEventListener("themeChange", updateTheme);
    return () => window.removeEventListener("themeChange", updateTheme);
  }, []);

  if (!jobData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  const heardAboutOptions = [
    { value: "LinkedIn", label: "LinkedIn" },
    { value: "Company Website", label: "Company Website" },
    { value: "Employee Referral", label: "Employee Referral" },
    { value: "Job Portal", label: "Job Portal" },
    { value: "Other", label: "Other" },
  ];

  const workPermitOptions = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ];

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "name":
        if (!value.trim()) error = "Name is required";
        else if (value.trim().length < 2)
          error = "Name must be at least 2 characters";
        break;
      case "email":
        if (!value.trim()) error = "Email is required";
        else if (
          !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/.test(
            value
          )
        )
          error = "Please enter a valid email address";
        break;
      case "linkedinProfile":
        if (
          value &&
          !/^https?:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9-]+$/.test(value)
        )
          error = "Please enter your LinkedIn Profile URL";
        break;
      case "phone":
        if (!value) error = "Phone number is required";
        else if (value.length < 10) error = "Invalid phone number";
        break;
      case "city":
        if (!value.trim()) error = "City is required";
        break;
      case "state":
        if (!value.trim()) error = "State is required";
        break;
      case "country":
        if (!value.trim()) error = "Country is required";
        break;
      case "workPermit":
        if (!value.trim()) error = "Work permit status is required";
        break;
      case "cv":
        if (!value) error = "CV is required";
        else if (value.size > 10 * 1024 * 1024)
          error = "File size must be less than 10MB";
        else if (
          ![
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          ].includes(value.type)
        )
          error = "Only PDF or DOC files are allowed";
        break;
      default:
        break;
    }

    return error;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const requiredFields = [
      "name",
      "email",
      "phone",
      "city",
      "state",
      "country",
      "jobRole",
      "cv",
      "workPermit",
    ];

    const newErrors = {};
    let hasError = false;

    requiredFields.forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        hasError = true;
      }
    });

    setErrors(newErrors);

    if (hasError) {
      // Check for specific field errors to show more specific messages
      if (errors.email) {
        toast.error("Please enter a valid email address", {
          duration: 4000,
          position: "top-right",
        });
      } else if (errors.linkedinProfile) {
        toast.error("Please enter a valid LinkedIn Profile URL", {
          duration: 4000,
          position: "top-right",
        });
      } else if (errors.cv) {
        toast.error(errors.cv, {
          duration: 4000,
          position: "top-right",
        });
      } else {
        toast.error("Please fill all the required fields correctly.", {
          duration: 4000,
          position: "top-right",
        });
      }
      setIsSubmitted(false);
      return;
    }

    const loadingToast = toast.loading("Submitting your application...", {
      position: "top-right",
    });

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

      const apiFieldMap = {
        name: "full_name",
        phone: "phone",
        email: "email",
        workPermit: "has_work_permit",
        jobRole: "job_role",
        city: "city",
        state: "state",
        country: "country",
        linkedinProfile: "linkedin_profile",
        heardAbout: "heard_about",
        message: "message",
        cv: "cv_file",
      };

      const submitData = new FormData();

      if (formData.cv) {
        submitData.append("cv", formData.cv);
      }

      Object.keys(formData).forEach((key) => {
        if (key !== "cv") {
          const apiKey = apiFieldMap[key] || key;
          if (
            formData[key] !== null &&
            formData[key] !== undefined &&
            formData[key] !== ""
          ) {
            submitData.append(apiKey, formData[key]);
          }
        }
      });

      submitData.append("g-recaptcha-response", token);

      const headers = {};

      const internalSecret = getInternalSecret();
      if (internalSecret) {
        headers["X-Internal-Secret"] = internalSecret;
      }

      const response = await fetch(buildApiUrl("/api/job-applications"), {
        method: "POST",
        headers,
        body: submitData,
      });

      if (!response.ok) throw new Error("Server error");

      const result = await response.json();

      toast.success("Application submitted successfully!", {
        id: loadingToast,
        duration: 4000,
      });

      trackCareerApply(jobData?.title || formData.jobRole);

      setFormData({
        name: "",
        phone: "",
        email: "",
        jobRole: jobData.title,
        city: "",
        workPermit: "",
        state: "",
        country: "",
        linkedinProfile: "",
        heardAbout: "",
        message: "",
        cv: null,
      });
      setErrors({});
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Error submitting application. Please try again.", {
        id: loadingToast,
      });
    } finally {
      setIsSubmitted(false);
    }
  };

  const handleChange = (e) => {
    handleApplicationStart();
    const { name, value } = e.target;
    if (
      name === "name" ||
      name === "city" ||
      name === "state" ||
      name === "country"
    ) {
      const filtered = value.replace(/[^a-zA-Z\s'-]/g, "");
      setFormData({ ...formData, [name]: filtered });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    if (isSubmitted) {
      const error = validateField(name, value);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleFileChange = (e) => {
    handleApplicationStart();
    const file = e.target.files[0];

    // Immediately validate file size
    if (file && file.size > 10 * 1024 * 1024) {
      toast.error(
        "File size must be less than 10MB. Please choose a smaller file.",
        {
          duration: 5000,
          position: "top-right",
        }
      );
      e.target.value = ""; // Clear the file input
      setFormData({ ...formData, cv: null });
      setErrors({ ...errors, cv: "File size must be less than 10MB" });
      return;
    }

    setFormData({ ...formData, cv: file });

    // Clear any existing file errors when a new file is selected
    if (errors.cv) {
      setErrors({ ...errors, cv: "" });
    }
  };

  const breadObj = {
    home: "/",
    Careers: "/careers",
    [jobData.title]: `/careers?id=${jobData.title}&page=${fromPage + 1}`,
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* <div className="pt-10 mb-10">
        <Breadcrumb breadObj={breadObj} />
      </div> */}

      <div
        className="w-full relative transition-colors section-block-breadcrumb container-padding !text-white"
        style={{
          backgroundColor: "#050816",
          backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute md:top-10 top-3 left-1/2 -translate-x-1/2 z-20">
          <Breadcrumb breadObj={breadObj} />
        </div>

        <div className="absolute inset-0 bg-black/50"></div>
        <div
          className="relative text-center px-6 md:p-20 p-10 w-fit mx-auto rounded-[6px] border border-white/50"
          style={{
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
          }}
        >
          <h1 className="fl2 !text-white">Your Next Career</h1>
          <h2 className="fl2-1 mb-6 !text-white">
            Where AI Meets Real-World Impact
          </h2>
          <p className="md:w-[60%] w-full mx-auto !text-gray-200 fl3 ">
            At Tsecond, you'll work at the intersection of cutting-edge
            technology & global mission-critical challenges.
          </p>
        </div>
      </div>
      <div className="container-padding section-block-padding bg-[#EEE] dark:bg-[var(--background)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="order-2 lg:order-1 bg-white dark:bg-[#555] rounded-[10px] p-8 shadow-global">
            <h1 className="fl1 mb-6 border-b pb-2 border-[#8a8a8a] dark:border-[#fff] inline-block">
              {jobData.title}
            </h1>

            <div className="flex flex-col gap-4 mb-8">
              {/* Location */}
              <div className="flex items-start gap-3">
                <FaLocationDot className="w-5 h-5 text-gray-700 dark:text-gray-200 flex-shrink-0 mt-0.5" />
                <div className="w-full flex flex-wrap sm:flex-nowrap items-baseline gap-1 sm:gap-2">
                  <span className="fl3-1 font-medium text-gray-500 dark:text-gray-300 min-w-[155px] flex-shrink-0">
                    Location
                  </span>
                  <span className="text-gray-400 hidden sm:inline flex-shrink-0">—</span>
                  <span className="fl3-1 flex-1 break-words">
                    {jobData.location}
                  </span>
                </div>
              </div>

              {/* Reporting To */}
              {jobData.reporting && (
                <div className="flex items-start gap-3">
                  <FaUser className="w-5 h-5 text-gray-700 dark:text-gray-200 flex-shrink-0 mt-0.5" />
                  <div className="w-full flex flex-wrap sm:flex-nowrap items-baseline gap-1 sm:gap-2">
                    <span className="fl3-1 font-medium text-gray-500 dark:text-gray-300 min-w-[155px] flex-shrink-0">
                      Reporting to
                    </span>
                    <span className="text-gray-400 hidden sm:inline flex-shrink-0">—</span>
                    <span className="fl3-1 flex-1 break-words">
                      {jobData.reporting}
                    </span>
                  </div>
                </div>
              )}

              {/* Job Type */}
              <div className="flex items-start gap-3">
                <FaBriefcase className="w-5 h-5 text-gray-700 dark:text-gray-200 flex-shrink-0 mt-0.5" />
                <div className="w-full flex flex-wrap sm:flex-nowrap items-baseline gap-1 sm:gap-2">
                  <span className="fl3-1 font-medium text-gray-500 dark:text-gray-300 min-w-[155px] flex-shrink-0">
                    Job Type
                  </span>
                  <span className="text-gray-400 hidden sm:inline flex-shrink-0">—</span>
                  <span className="fl3-1 flex-1 break-words">
                    {jobData.jobType}
                  </span>
                </div>
              </div>

              {/* Work Arrangement */}
              {jobData.workArrangement && (
                <div className="flex items-start gap-3">
                  <FaHouseLaptop className="w-5 h-5 text-gray-700 dark:text-gray-200 flex-shrink-0 mt-0.5" />
                  <div className="w-full flex flex-wrap sm:flex-nowrap items-baseline gap-1 sm:gap-2">
                    <span className="fl3-1 font-medium text-gray-500 dark:text-gray-300 min-w-[155px] flex-shrink-0">
                      Work Arrangement
                    </span>
                    <span className="text-gray-400 hidden sm:inline flex-shrink-0">—</span>
                    <span className="fl3-1 flex-1 break-words">
                      {jobData.workArrangement}
                    </span>
                  </div>
                </div>
              )}

              {/* Compensation */}
              {jobData.compensation && (
                <div className="flex items-start gap-3">
                  <FaDollarSign className="w-5 h-5 text-gray-700 dark:text-gray-200 flex-shrink-0 mt-0.5" />
                  <div className="w-full flex flex-wrap sm:flex-nowrap items-baseline gap-1 sm:gap-2">
                    <span className="fl3-1 font-medium text-gray-500 dark:text-gray-300 min-w-[155px] flex-shrink-0">
                      Compensation
                    </span>
                    <span className="text-gray-400 hidden sm:inline flex-shrink-0">—</span>
                    <span className="fl3-1 flex-1 break-words">
                      {jobData.compensation}
                    </span>
                  </div>
                </div>
              )}

              {/* Role Structure */}
              {jobData.roleStructure && (
                <div className="flex items-start gap-3">
                  <FaSitemap className="w-5 h-5 text-gray-700 dark:text-gray-200 flex-shrink-0 mt-0.5" />
                  <div className="w-full flex flex-wrap sm:flex-nowrap items-baseline gap-1 sm:gap-2">
                    <span className="fl3-1 font-medium text-gray-500 dark:text-gray-300 min-w-[155px] flex-shrink-0">
                      Role Structure
                    </span>
                    <span className="text-gray-400 hidden sm:inline flex-shrink-0">—</span>
                    <span className="fl3-1 flex-1 break-words">
                      {jobData.roleStructure}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* About Tsecond Section */}
            {jobData?.about && (
              <div className="mb-8">
                <h2 className="fl1 mb-4">About Tsecond</h2>
                <p
                  className="fl4 leading-relaxed opacity-90"
                  dangerouslySetInnerHTML={{ __html: jobData.about }}
                />
              </div>
            )}

            <div className="mb-8">
              <h2 className="fl1 mb-4">Role Overview</h2>
              <p
                className="fl4 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: jobData.summary }}
              />
            </div>

            <div className="mb-8">
              <h2 className="fl1 mb-4">Key Responsibilities</h2>

              <ul className="space-y-3">
                {jobData.responsibilities.map((item, index) => {
                  const hasNestedList = /<ul/i.test(item);

                  return (
                    <li
                      key={index}
                      className={`fl4 leading-relaxed opacity-90 ${
                        hasNestedList ? "list-none pl-0" : "flex gap-3"
                      }`}
                    >
                      {!hasNestedList && (
                        <span className="text-[var(--foreground)] flex-shrink-0">
                          •
                        </span>
                      )}
                      <span dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Required Skills */}
            <div className="mb-8">
              <h2 className="fl1 mb-4">Required Qualifications</h2>
              <ul className="space-y-3">
                {jobData.requiredSkills.map((item, index) => (
                  <li key={index} className="flex gap-3 fl4 leading-relaxed">
                    <span className="text-[var(--foreground)] flex-shrink-0">
                      •
                    </span>
                    <span
                      className="opacity-90"
                      dangerouslySetInnerHTML={{ __html: item }}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {jobData?.preferredSkills && (
              <div className="mb-8">
                <h2 className="fl1 mb-4">Preferred Qualifications</h2>
                <ul className="space-y-3">
                  {jobData.preferredSkills.map((item, index) => (
                    <li key={index} className="flex gap-3 fl4 leading-relaxed">
                      <span className="text-[var(--foreground)] flex-shrink-0">
                        •
                      </span>
                      <span
                        className="opacity-90"
                        dangerouslySetInnerHTML={{ __html: item }}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mb-8">
              <h2 className="fl1 mb-4">Why Join Tsecond?</h2>
              <ul className="space-y-3">
                {jobData.whyJoin.map((item, index) => (
                  <li key={index} className="flex gap-3 fl4 leading-relaxed">
                    <span className="text-[var(--foreground)] flex-shrink-0">
                      •
                    </span>
                    <span
                      className="opacity-90"
                      dangerouslySetInnerHTML={{ __html: item }}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* How to Apply via Email */}
            {jobData?.howToApply && (
              <div className="mb-8 p-5 rounded-lg bg-gray-100 dark:bg-[#444] border border-gray-200 dark:border-gray-600">
                <h3 className="fl2-1 mb-2 font-semibold text-[var(--foreground)]">
                  How to Apply via Email
                </h3>
                <p className="fl4 leading-relaxed opacity-90">
                  {jobData.howToApply}
                </p>
              </div>
            )}

            {/* Equal Opportunity & Compliance Section */}
            {jobData?.compliance && jobData.compliance.length > 0 && (
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
                <h3 className="text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400 mb-3">
                  Equal Opportunity & Compliance
                </h3>
                <div className="space-y-3">
                  {jobData.compliance.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-xs leading-relaxed text-gray-500 dark:text-gray-400"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Section - Application Form */}
          <div className="order-2">
            <div className="bg-white dark:bg-[#555] backdrop-blur-[6px] shadow-global rounded-[10px] p-8 lg:sticky lg:top-24">
              <h3 className="fl1 text-left mb-6">Apply for this Opportunity</h3>

              <form
                onSubmit={handleSubmit}
                onInput={handleApplicationStart}
                onChange={handleApplicationStart}
                className="space-y-4"
              >
                {/* Name */}
                <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                  <div>
                    <label className="block career-lable mb-1.5 fl3-1">
                      Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      className={`form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] ${
                        isSubmitted && errors.name ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="Name"
                    />
                    {isSubmitted && errors.name && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block career-lable mb-1.5 fl3-1">
                      Phone
                    </label>
                    <div className="relative z-30 ">
                      <PhoneInput
                        country={(
                          localStorage.getItem("selectedCountry") || "IN"
                        ).toLowerCase()}
                        value={formData.phone}
                        onChange={(phone) => {
                          handleApplicationStart();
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
                          background: theme === "dark" ? "#232323" : "#EEEEEE",
                          color: theme === "dark" ? "#fff" : "#232223",
                          border:
                            isSubmitted && errors.phone
                              ? "0px solid #ef4444"
                              : "0px solid #d1d5db",
                          borderRadius: "0.5rem",
                          paddingLeft: "3.2rem",
                          height: "2.55rem",
                          fontSize: "0.95rem",
                          transition:
                            "border 0.3s, background 0.3s, color 0.3s",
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
                          backgroundColor:
                            theme === "dark" ? "#232323" : "#fff",
                          color: theme === "dark" ? "#fff" : "#000",
                          borderRadius: "0.5rem",
                          border:
                            theme === "dark"
                              ? "1px solid rgba(255,255,255,0.2)"
                              : "1px solid rgba(0,0,0,0.1)",
                          zIndex: 9999,
                        }}
                        containerStyle={{
                          width: "100%",
                          position: "relative",
                        }}
                      />
                    </div>
                    {isSubmitted && errors.phone && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block career-lable mb-1.5 fl3-1">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] ${
                        isSubmitted && errors.email ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="Email"
                      onBlur={(e) => {
                        const error = validateField("email", e.target.value);
                        if (error) {
                          setErrors({ ...errors, email: error });
                        } else if (errors.email) {
                          // Clear error if fixed
                          const { email, ...rest } = errors;
                          setErrors(rest);
                        }
                      }}
                    />
                    {isSubmitted && errors.email && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block career-lable mb-1.5 fl3-1">
                    Job Role
                  </label>
                  <input
                    name="jobRole"
                    type="text"
                    value={formData.jobRole}
                    onChange={handleChange}
                    className="form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223]"
                    placeholder="Job Role"
                    readOnly
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block career-lable mb-1.5 fl3-1">
                      City
                    </label>
                    <input
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      className={`form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] ${
                        isSubmitted && errors.city ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="City"
                    />
                    {isSubmitted && errors.city && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block career-lable mb-1.5 fl3-1">
                      State
                    </label>
                    <input
                      name="state"
                      type="text"
                      value={formData.state}
                      onChange={handleChange}
                      className={`form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] ${
                        isSubmitted && errors.state ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="State"
                    />
                    {isSubmitted && errors.state && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.state}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block career-lable mb-1.5 fl3-1">
                      Country
                    </label>
                    <input
                      name="country"
                      type="text"
                      value={formData.country}
                      onChange={handleChange}
                      className={`form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] ${
                        isSubmitted && errors.country
                          ? "ring-2 ring-red-500"
                          : ""
                      }`}
                      placeholder="Country"
                    />
                    {isSubmitted && errors.country && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.country}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block career-lable mb-1.5 fl3-1">
                      LinkedIn Profile URL
                    </label>
                    <input
                      name="linkedinProfile"
                      type="url"
                      value={formData.linkedinProfile}
                      onChange={handleChange}
                      className="form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223]"
                      placeholder="https://linkedin.com/in/username"
                      onBlur={(e) => {
                        const error = validateField(
                          "linkedinProfile",
                          e.target.value
                        );
                        if (error) {
                          setErrors({ ...errors, linkedinProfile: error });
                        } else if (errors.linkedinProfile) {
                          // Clear error if fixed
                          const { linkedinProfile, ...rest } = errors;
                          setErrors(rest);
                        }
                      }}
                    />
                  </div>
                </div>

                {/* How did you hear about Tsecond */}
                <div>
                  <label className="block career-lable mb-1.5 fl3-1">
                    How did you hear about Tsecond?
                  </label>
                  <Select
                    name="heardAbout"
                    options={heardAboutOptions}
                    value={heardAboutOptions.find(
                      (opt) => opt.value === formData.heardAbout
                    )}
                    onChange={(option) => {
                      handleApplicationStart();
                      setFormData({
                        ...formData,
                        heardAbout: option ? option.value : "",
                      });
                    }}
                    isClearable
                    classNamePrefix="react-select"
                    placeholder="Select an option"
                    menuPortalTarget={document.body}
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        backgroundColor:
                          theme === "dark" ? "#232323" : "#EEEEEE",
                        color: theme === "dark" ? "#fff" : "#232223",
                        borderColor: state.isFocused
                          ? "#a855f7"
                          : theme === "dark"
                          ? "#444"
                          : "#d1d5db",
                        boxShadow: state.isFocused ? "0 0 0 2px #a855f7" : "",
                        borderRadius: "0.5rem",
                        minHeight: "2.5rem",
                        fontSize: "1rem",
                      }),
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                      menu: (base) => ({
                        ...base,
                        zIndex: 9999,
                        backgroundColor: theme === "dark" ? "#232323" : "#fff",
                      }),
                      option: (base, state) => ({
                        ...base,
                        backgroundColor: state.isFocused
                          ? theme === "dark"
                            ? "#333"
                            : "#f3f4f6"
                          : theme === "dark"
                          ? "#232323"
                          : "#fff",
                        color: theme === "dark" ? "#fff" : "#000",
                        cursor: "pointer",
                      }),
                      singleValue: (base) => ({
                        ...base,
                        color: theme === "dark" ? "#fff" : "#232223",
                      }),
                      placeholder: (base) => ({
                        ...base,
                        color: "#A3A3A3",
                      }),
                      input: (base) => ({
                        ...base,
                        color: theme === "dark" ? "#fff" : "#232223",
                      }),
                    }}
                  />
                </div>

                <div>
                  <label className="block career-lable mb-1.5 fl3-1">
                    Do you have the legal right to work in the country for which
                    you are applying?
                  </label>
                  <Select
                    name="workPermit"
                    options={workPermitOptions}
                    value={workPermitOptions.find(
                      (opt) => opt.value === formData.workPermit
                    )}
                    onChange={(option) => {
                      handleApplicationStart();
                      setFormData({
                        ...formData,
                        workPermit: option ? option.value : "",
                      });
                    }}
                    isClearable
                    classNamePrefix="react-select"
                    placeholder="Select an option"
                    menuPortalTarget={document.body}
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        backgroundColor:
                          theme === "dark" ? "#232323" : "#EEEEEE",
                        color: theme === "dark" ? "#fff" : "#232223",
                        borderColor: state.isFocused
                          ? "#a855f7"
                          : theme === "dark"
                          ? "#444"
                          : "#d1d5db",
                        boxShadow: state.isFocused ? "0 0 0 2px #a855f7" : "",
                        borderRadius: "0.5rem",
                        minHeight: "2.5rem",
                        fontSize: "1rem",
                      }),
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                      menu: (base) => ({
                        ...base,
                        zIndex: 9999,
                        backgroundColor: theme === "dark" ? "#232323" : "#fff",
                      }),
                      option: (base, state) => ({
                        ...base,
                        backgroundColor: state.isFocused
                          ? theme === "dark"
                            ? "#333"
                            : "#f3f4f6"
                          : theme === "dark"
                          ? "#232323"
                          : "#fff",
                        color: theme === "dark" ? "#fff" : "#000",
                        cursor: "pointer",
                      }),
                      singleValue: (base) => ({
                        ...base,
                        color: theme === "dark" ? "#fff" : "#232223",
                      }),
                      placeholder: (base) => ({
                        ...base,
                        color: "#A3A3A3",
                      }),
                      input: (base) => ({
                        ...base,
                        color: theme === "dark" ? "#fff" : "#232223",
                      }),
                    }}
                  />
                  {isSubmitted && errors.workPermit && (
                    <p className="text-red-400 text-base mt-1">
                      {errors.workPermit}
                    </p>
                  )}
                </div>
                {/* Message */}
                <div>
                  <label className="block career-lable mb-1.5 fl3-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="form-input resize-none !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223]"
                    placeholder="Tell us more about yourself..."
                  />
                </div>

                {/* CV Upload */}
                <div className="flex md:flex-row flex-col items-center gap-3">
                  {/* Styled label */}
                  <span className="career-lable fl3-1">Attach File:</span>

                  {/* Custom file input and button */}
                  <label
                    htmlFor="cv-upload"
                    className="bg-[#D9D9D9] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] px-4 py-1.5 border border-[#b7b7b7] text-gray-900 text-base cursor-pointer transition hover:bg-[#cfcfcf] rounded-[10px]"
                  >
                    Choose File
                    <input
                      id="cv-upload"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  {/* Custom text for file feedback */}
                  <span className="career-lable">
                    {formData.cv ? formData.cv.name : "No file Chosen*"}
                  </span>

                  {isSubmitted && errors.cv && (
                    <p className="text-red-500 text-base">{errors.cv}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="flex flex-col items-center gap-3 pt-2 text-center md:mt-8 mt-6">
                  <button type="submit" className="gradient-bg-btn">
                    Submit Application
                  </button>

                  <p className="fl4 text-center px-4 mt-2 md:mt-4">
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
    </div>
  );
};

export default CareerDetails;
