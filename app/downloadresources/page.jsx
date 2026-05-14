"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Mail, Lock, Phone, User, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

const page = () => {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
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

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!loginData.email.trim()) newErrors.loginEmail = "Email is required";
    else if (!validateEmail(loginData.email))
      newErrors.loginEmail = "Enter a valid email";

    if (!loginData.password.trim()) {
      newErrors.loginPassword = "Password is required";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    toast("Login feature is under progress.", { icon: "🚧" });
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

    toast("Registration feature is under progress.", { icon: "🚧" });
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!forgotData.email.trim()) newErrors.forgotEmail = "Email is required";
    else if (!validateEmail(forgotData.email))
      newErrors.forgotEmail = "Enter a valid email";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    toast("Forgot password feature is under progress.", { icon: "🚧" });
  };

  const header = (() => {
    if (mode === "login") {
      return {
        title: "Welcome back",
        subtitle: "Sign in to continue to your account.",
      };
    }
    if (mode === "register") {
      return {
        title: "Create account",
        subtitle: "Register to access the portal.",
      };
    }
    return {
      title: "Forgot password",
      subtitle: "Enter your email to begin password recovery.",
    };
  })();

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero */}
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
          <div className="flex items-center justify-between">
            <Link href="/" className="inline-flex items-center"></Link>

            <Link
              href="/"
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-white transition hover:bg-white/10"
            >
              Back to website
            </Link>
          </div>

          <div className="mx-auto mt-12 md:mt-18 max-w-[920px] text-center">
            <div className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 fl4 !text-white/85 backdrop-blur-md">
              Secure access portal
            </div>

            <h1 className="fl1 !text-white mx-auto max-w-[24ch]">
              Access your workspace with a single secure portal
            </h1>

            <p className="fl4 !text-white/80 mt-5 mx-auto max-w-[760px]">
              Sign in, create your account, or recover access. One secure entry
              point to everything you need.
            </p>
          </div>
        </div>
      </section>

      {/* Form card */}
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
                  Sign in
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
                      className={`rounded-md px-3 py-2 ${
                        passwordRules.minLength
                          ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                          : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"
                      }`}
                    >
                      8+ characters
                    </div>
                    <div
                      className={`rounded-md px-3 py-2 ${
                        passwordRules.hasUpper
                          ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                          : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"
                      }`}
                    >
                      1 uppercase
                    </div>
                    <div
                      className={`rounded-md px-3 py-2 ${
                        passwordRules.hasLower
                          ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                          : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"
                      }`}
                    >
                      1 lowercase
                    </div>
                    <div
                      className={`rounded-md px-3 py-2 ${
                        passwordRules.hasNumber
                          ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                          : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"
                      }`}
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

            {/* <div className="mt-8 border-t border-black/10 pt-5 text-center fl4 text-gray-500 dark:border-white/10 dark:text-gray-400">
              This is a UI-only authentication page for now. Actions show a
              temporary under-progress message until backend APIs are connected.
            </div> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
