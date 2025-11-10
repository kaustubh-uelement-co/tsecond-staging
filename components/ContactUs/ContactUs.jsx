"use client";
import { useState } from "react";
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

  const locationsData = [
    {
      city: "San Jose, USA",
      address: "Suite# 110, 1735, N 1st St, San Jose, CA - 95112 (USA)",
      map: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3170.901588996827!2d-121.9179914!3d37.3685054!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fcb52df48cb45%3A0x646f16a6e6a90b88!2sTsecond%20Inc.!5e0!3m2!1sen!2sin!4v1758184772930!5m2!1sen!2sin",
      mapLink:
        "https://www.google.com/maps/place/Tsecond+Inc/@37.3685054,-121.9179914,17z",
      phone: "+1 6123 4567",
      email: "info@tsecond.ai",
    },
    {
      city: "Bangalore, India",
      address:
        "Tsecond · 3rd Floor, B, Wing 20, Salarpuria Sattva Knowledge Court, 21, 7th Cross Rd, Green Domain Layout, EPIP Zone, Brookefield, Bengaluru, Karnataka - 560048 (India)",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9617024876807!2d77.70724007793858!3d12.974301354701662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae11a0b649f9c7%3A0xba96fc48b712399f!2sTsecond!5e0!3m2!1sen!2sin!4v1758184911369!5m2!1sen!2sin",
      mapLink:
        "https://www.google.com/maps/place/Tsecond/@12.9743013,77.7072400,17z",
      phone: "+91 11-2345-6789",
      email: "info@tsecond.ai",
    },
  ];

  const faqData = {
    General: [
      {
        question: "How to create an account?",
        answer:
          "To create an account, find the 'Sign up' or 'Create account' button, fill out the registration form with your details, verify your email, and log in.",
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
          "Yes, we provide user guides, tutorials, and demo videos to help you get started quickly.",
      },
    ],
  };

  const breadObj = {
    home: "/",
    Contact: "/contact",
  };

  return (
    <div className="bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300 ">
      <div className="pt-10 mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div>
      <main className="">
        <div className=" w-full flex flex-col items-center justify-center g-[var(--white-black)] pb-10 md:pb-16 3xl:pb-20  container-padding">
          <div className="title-content-gap">
            <h2 className="text-center title !font-mont-bold font-bold mb-2 md:!text-[38px] !text-[28px]">
              Connect with Us
            </h2>
            <h2
              className="text-center title !font-mont-bold font-bold  md:!text-[31px] !text-[26px]"
              style={{
                background: "linear-gradient(90deg, #7214FF, #14B7FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Ready to accelerate your journey into hyperconverged, intelligent
              data ecosystems?
            </h2>
          </div>
        </div>

        <div className="w-full pb-10 md:pb-16 3xl:pb-20 pt-5 md:pt-10 3xl:pt-12 container-padding bg-[#EEE] dark:bg-black ">
          <div className="text-center title-content-gap">
            <div className="flex items-center flex-col justify-center mb-2">
              <h2 className="title">Our Locations</h2>
            </div>
          </div>

          {/* Enhanced Location Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8 ">
            {locationsData.map((loc, i) => (
              <div
                key={i}
                style={{ boxShadow: "var(--shadow-neomorphism--white-bg)" }}
                className="group hover:scale-[1.02] bg-[var(--background)] transition-all duration-500 overflow-hidden rounded-[10px]"
              >
                {/* Card Header */}
                <div className="relative p-6 pb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-[10px] flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--foreground)] mb-1">
                        {loc.city}
                      </h3>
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
                  ></iframe>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  {/* Contact Info */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 group/item">
                      <div className="w-8 h-8 bg-black dark:bg-green-900/30 flex-shrink-0 rounded-[10px] flex items-center justify-center group-hover/item:scale-105 transition-transform">
                        <MapPin size={16} className="text-white" />
                      </div>
                      <a
                        // href={`tel:${loc.phone}`}
                        className="text-sm font-medium text-[var(--foreground)] hover:text-purple-600 transition-colors"
                      >
                        {loc.address}
                      </a>
                    </div>

                    <div className="flex items-center gap-3 group/item">
                      <div className="w-8 h-8 bg-black dark:bg-blue-900/30 rounded-[10px] flex items-center justify-center group-hover/item:scale-110 transition-transform">
                        <Mail size={16} className="text-white" />
                      </div>
                      <a
                        href={`mailto:${loc.email}`}
                        className="text-sm font-medium text-[var(--foreground)] hover:text-purple-600 transition-colors truncate"
                      >
                        {loc.email}
                      </a>
                    </div>
                  </div>

                  {/* Action Buttons */}
                </div>

                {/* Hover Effect Overlay */}
                {/* <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div> */}
              </div>
            ))}
          </div>
        </div>

        <section
          className="relative h-[400px] sm:h-[600px] flex items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: `url('/contactOPT/tsecond-office-1.webp')` }}
        >
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10 text-center container-padding"></div>
        </section>
      </main>
    </div>
  );
}
