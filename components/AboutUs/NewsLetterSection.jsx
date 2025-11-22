import React, { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import Image from "next/image";
import { buildApiUrl } from "utils/runtimeEnv";

export default function NewsletterSection() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(buildApiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed");
      alert("Form submitted successfully");
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong. Try again.");
    }
  };

  return (
    <footer className="relative bg-black text-white px-4 sm:px-6 py-12 sm:py-16 overflow-hidden">
      <div className="grid gap-12 md:grid-cols-2 relative z-10">
        {/* LEFT CONTENT */}
        <div className="p-2 sm:p-6">
          <div className="mb-6">
            <div className="relative w-[140px] h-[45px]">
              <Image
                src="/publicOPT/tsecond-logo.webp"
                alt="Tsecond Logo"
                width={140}
                height={45}
                className="object-contain"
                loading="lazy"
                quality={75}
              />
            </div>
          </div>

          <p className="text-gray-300 mb-6 max-w-2xl leading-relaxed text-sm sm:text-base">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex eos
            dolor vitae. Voluptas quis porro eius veniam, reiciendis ad
            provident, nulla voluptate consequatur magni eos!
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mb-10">
            <div>
              <h3 className="font-semibold mb-3 text-sm sm:text-base">
                Product
              </h3>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li className="hover:text-white cursor-pointer">About Us</li>
                <li className="hover:text-white cursor-pointer">Magazines</li>
                <li className="hover:text-white cursor-pointer">
                  Audio Stories
                </li>
                <li className="hover:text-white cursor-pointer">Blog</li>
                <li className="hover:text-white cursor-pointer">Content</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3 text-sm sm:text-base">
                Support
              </h3>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li className="hover:text-white cursor-pointer">Help Center</li>
                <li className="hover:text-white cursor-pointer">
                  Privacy Policy
                </li>
                <li className="hover:text-white cursor-pointer">
                  Terms & Service
                </li>
                <li className="hover:text-white cursor-pointer">Safety</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-semibold mb-3 text-sm sm:text-base">
                Resources
              </h3>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li className="hover:text-white cursor-pointer">
                  Case Studies
                </li>
                <li className="hover:text-white cursor-pointer">Guides</li>
                <li className="hover:text-white cursor-pointer">Press</li>
                <li className="hover:text-white cursor-pointer">Careers</li>
              </ul>
            </div>
          </div>

          <div className="flex gap-4 sm:gap-6 text-lg sm:text-xl mb-6">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedinIn />
          </div>

          <p className="text-gray-500 text-xs sm:text-sm">
            © {new Date().getFullYear()} T|second. All rights reserved.
          </p>
        </div>

        {/* RIGHT FORM */}
        <div className="flex justify-center items-start relative">
          <div className="relative w-full max-w-md">
            <div
              className="absolute inset-0 rounded-xl"
              style={{
                backgroundImage: "url('/publicOPT/footer-bg.webp')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "top right",
                transform: "scaleX(-1)",
                opacity: 0.3,
              }}
            ></div>

            <h1
              className="absolute -top-8 sm:-top-10 left-1/2 transform -translate-x-1/2 
                         text-4xl sm:text-6xl tracking-wide font-extrabold 
                         text-white/40 select-none z-0 whitespace-nowrap font-[Montserrat]"
            >
              CONTACT US
            </h1>

            <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl p-6 sm:p-8 z-10">
              <h3 className="text-xl sm:text-2xl font-semibold text-center mb-6">
                Stay Ahead at the Edge
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-md bg-white/10 text-white placeholder-gray-400 
                               px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 text-sm"
                    placeholder="Enter name"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full rounded-md bg-white/10 text-white placeholder-gray-400 
                                 px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 text-sm"
                      placeholder="Company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-md bg-white/10 text-white placeholder-gray-400 
                                 px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 text-sm"
                      placeholder="Enter email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-md bg-white/10 text-white placeholder-gray-400 
                                 px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 text-sm"
                      placeholder="XXX XXX XXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Product of Interest
                    </label>
                    <input
                      type="text"
                      value={formData.product}
                      onChange={(e) =>
                        setFormData({ ...formData, product: e.target.value })
                      }
                      className="w-full rounded-md bg-white/10 text-white placeholder-gray-400 
                                 px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 text-sm"
                      placeholder="Add product name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full h-24 rounded-md bg-white/10 text-white placeholder-gray-400 
                               px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 text-sm"
                    placeholder="Additional details"
                  />
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full text-white shadow-lg hover:scale-105 transition 
                               backdrop-blur-md border border-white/20 text-sm sm:text-base"
                    style={{
                      background:
                        "linear-gradient(92.9deg, #AA00F8 -5.94%, #2080F9 102.61%)",
                    }}
                  >
                    Submit Now
                  </button>

                  <button
                    type="button"
                    className="px-6 py-2 rounded-full text-white shadow-lg hover:scale-105 transition 
                               backdrop-blur-md border border-white/20 bg-white/10 text-sm sm:text-base"
                  >
                    Schedule a Demo
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
