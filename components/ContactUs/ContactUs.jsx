"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, LocateIcon } from "lucide-react";
import Breadcrumb from "@components/global/Breadcrumb";
export default function ContactUs() {
  const [activeTab, setActiveTab] = useState("");
  const [faqSearch, setFaqSearch] = useState("");
  const [activeFAQTab, setActiveFAQTab] = useState("General");
  const [openFAQIndex, setOpenFAQIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  const [countryCode, setCountryCode] = useState("US");

  // Get country code from localStorage
  useEffect(() => {
    const storedCountryCode = localStorage.getItem("selectedCountry");
    // console.log("AboutUs - Stored country code:", storedCountryCode);
    if (storedCountryCode === "IN") {
      setCountryCode("IN");
    } else {
      setCountryCode("US");
    }
  }, []);

  const locationsData = [
    {
      country: "US",
      city: "San Jose, USA",
      address: "Suite# 110, 1735, N 1st St, San Jose, CA - 95112 (USA)",
      map: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3170.901588996827!2d-121.9179914!3d37.3685054!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fcb52df48cb45%3A0x646f16a6e6a90b88!2sTsecond%20Inc.!5e0!3m2!1sen!2sin!4v1758184772930!5m2!1sen!2sin",
      mapLink:
        "https://www.google.com/maps/place/Tsecond+Inc./@37.3685054,-121.9154165,17z/data=!3m2!4b1!5s0x808fcb8dd6c83583:0x37d0e684ca875cf4!4m6!3m5!1s0x808fcb52df48cb45:0x646f16a6e6a90b88!8m2!3d37.3685054!4d-121.9154165!16s%2Fg%2F11hxk9s6x6?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D",
      phone: "+1 6123 4567",
      email: "info@tsecond.ai",
    },
    {
      country: "IN",
      city: "Bangalore, India",
      address:
        "Salarpuria Sattva Knowledge Court 3rd Floor, B Wing, 7th Cross Rd, Green Domain Layout, EPIP Zone, Brookefield, Bengaluru, Karnataka - 560048 (IN)",
      // "Tsecond · 3rd Floor, B, Wing 20, Salarpuria Sattva Knowledge Court, 21, 7th Cross Rd, Green Domain Layout, EPIP Zone, Brookefield, Bengaluru, Karnataka - 560048 (India)",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9617024876807!2d77.70724007793858!3d12.974301354701662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae11a0b649f9c7%3A0xba96fc48b712399f!2sTsecond!5e0!3m2!1sen!2sin!4v1758184911369!5m2!1sen!2sin",
      mapLink:
        "https://www.google.com/maps/place/Tsecond/@12.9743066,77.7072455,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae11a0b649f9c7:0xba96fc48b712399f!8m2!3d12.9743014!4d77.712111!16s%2Fg%2F11vr570bln?entry=tts&g_ep=EgoyMDI1MTIwOS4wIPu8ASoASAFQAw%3D%3D&skid=6e2108bd-29e3-4bb4-8193-bccf0d6c33a8",
      phone: "+91 11-2345-6789",
      email: "info@tsecond.ai",
    },
  ];

  // Filter locations by country
  const filteredLocations = useMemo(() => {
    return locationsData.filter((loc) => loc.country === countryCode);
  }, [countryCode]);

  const faqData = {
    General: [
      {
        question: "How to create an account?",
        answer:
          "To create an account, find the 'Sign up' or 'Create account' button, fill out the registration form with your details, verify your email and log in.",
      },
      {
        question: "Have any trust issue?",
        answer:
          "We ensure secure authentication and data privacy for all users.",
      },
      {
        question: "How can I reset my password?",
        answer:
          "Click on 'Forgot password?' at the login page and follow the instructions sent to your email.",
      },
      {
        question: "What is the payment process?",
        answer:
          "Payments can be made via credit card, PayPal, or bank transfer depending on your region.",
      },
      {
        question: "Can I update my profile details later?",
        answer:
          "Yes, you can update your profile details like name, email, or password anytime from your account settings.",
      },
    ],

    Support: [
      {
        question: "How do I contact support?",
        answer:
          "You can reach our support team via email at support@example.com or through live chat on our website.",
      },
      {
        question: "What is the response time?",
        answer: "We usually respond within 24 hours during business days.",
      },
      {
        question: "Do you offer live chat support?",
        answer:
          "Yes, live chat is available from 9 AM to 8 PM IST on weekdays.",
      },
      {
        question: "Can I request a callback?",
        answer:
          "Yes, you can schedule a callback through the 'Contact Support' page.",
      },
      {
        question: "Is support available on weekends?",
        answer:
          "Email support is available 24/7, but phone and chat support may be limited on weekends.",
      },
    ],

    Others: [
      {
        question: "Do you offer discounts?",
        answer: "Yes, we provide seasonal discounts and offers for students.",
      },
      {
        question: "Can I cancel my subscription?",
        answer:
          "Yes, subscriptions can be canceled anytime from your account settings.",
      },
      {
        question: "Do you have a mobile app?",
        answer:
          "Yes, our mobile app is available on both iOS and Android for easy access.",
      },
      {
        question: "What happens if I miss a payment?",
        answer:
          "If a payment is missed, your account will remain active for a grace period of 7 days before suspension.",
      },
      {
        question: "Do you provide training or tutorials?",
        answer:
          "Yes, we provide user guides, tutorials and demo videos to help you get started quickly.",
      },
    ],
  };

  const breadObj = {
    home: "/",
    Contact: "/contact",
  };

  return (
    <div className="bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300 ">
      <div className="md:pt-10 md:mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div>
      <main className="">
        <div className="w-full flex flex-col items-center justify-center bg-[var(--white-black)] pb-4 md:pb-10 3xl:pb-12 pt-8 md:pt-4 container-padding">
          <div className="title-content-gap flex flex-col items-center">
            <h2 className="text-center fl1 mb-2">Connect with Us</h2>
            <h2 className="text-center fl3 max-w-5xl">
              {" "}
              {/* Added max-w for long text */}
              Ready to accelerate your journey into hyperconverged, intelligent
              data ecosystems?
            </h2>
            {/* Centered button - only for non-IN */}
            {countryCode !== "IN" && (
              <div className="flex justify-center mt-6 w-full">
                <Link href={"/procure"} className="py-4 2xl:py-1">
                  <button className="gradient-bg-btn">How to Procure</button>
                </Link>
              </div>
            )}
          </div>
        </div>

        <section>
          <div className="w-full pb-10 md:pb-16 3xl:pb-20 pt-6 md:pt-10 container-padding bg-[#EEE] dark:bg-black">
            <div className="text-center title-content-gap">
              <div className="flex items-center flex-col justify-center mb-2">
                <h2 className="fl1">Our Locations</h2>
              </div>
            </div>

            {/* Location Cards */}
            <div className="flex flex-col items-center justify-center gap-8 lg:gap-12 pb-8">
              {filteredLocations.map((loc, i) => (
                <div
                  key={i}
                  className="w-full max-w-7xl" // Max width for centering + consistency
                >
                  <div className="group hover:scale-[1.02] bg-[var(--background)] transition-all duration-500 overflow-hidden rounded-[10px] shadow-global">
                    {/* Card Header */}
                    <div className="relative p-6 pb-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-[10px] flex items-center justify-center flex-shrink-0">
                          <MapPin size={20} className="text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="fl3 mb-1">{loc.city}</h3>
                        </div>
                      </div>
                    </div>

                    {/* Map Section */}
                    <div
                      className="relative mx-6 mb-4 rounded-[10px] overflow-hidden group-hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => window.open(loc.mapLink, "_blank")}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <iframe
                        src={loc.map}
                        className="w-full h-40 sm:h-48 transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                        loading="lazy"
                        allowFullScreen
                        title={`Map of ${loc.city}`}
                      />
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                      {/* Contact Info */}
                      <div className="space-y-3 mb-6">
                        {/* Address */}
                        <div className="flex items-center gap-3 group/item h-16 sm:h-20">
                          <div className="w-8 h-8 bg-black dark:bg-green-900/30 flex-shrink-0 rounded-[10px] flex items-center justify-center group-hover/item:scale-105 transition-transform">
                            <MapPin size={16} className="text-white" />
                          </div>
                          <a
                            href={loc.mapLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fl5 hover:text-purple-600 transition-colors line-clamp-3"
                          >
                            {loc.address}
                          </a>
                        </div>

                        {/* Email */}
                        <div className="flex items-center gap-3 group/item">
                          <div className="w-8 h-8 bg-black dark:bg-blue-900/30 rounded-[10px] flex items-center justify-center group-hover/item:scale-110 transition-transform">
                            <Mail size={16} className="text-white" />
                          </div>
                          <a
                            href={`mailto:${loc.email}`}
                            className="fl5 hover:text-purple-600 transition-colors truncate"
                          >
                            {loc.email}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative w-full">
          <img
            src="/products/subpage/block-u.2-device-ad.webp"
            alt="Product banner"
            className="w-full h-auto object-contain"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </section>
      </main>
    </div>
  );
}
