"use client";

import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("tsecond-cookie-consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("tsecond-cookie-consent", "accepted");
    setShowBanner(false);
    // Here you can add analytics tracking
    // Example: window.gtag?.config({ 'allow_google_signals': true });
  };

  const handleReject = () => {
    localStorage.setItem("tsecond-cookie-consent", "rejected");
    setShowBanner(false);
    // Here you can disable non-essential analytics
    // Example: window.gtag?.config({ 'allow_google_signals': false });
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 rounded-[8px] bg-[#232323] text-white p-3 md:p-4 z-50">
      <div className="mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-3 md:gap-4">
        {/* Message */}
        <p className="flex-1 text-sm md:text-base leading-relaxed text-center md:text-left">
          We use cookies to improve your experience and analyze site traffic.
          <a href="/privacy" className="underline ml-1 hover:text-gray-300">
            Learn more
          </a>
        </p>

        {/* Buttons */}
        <div className="flex gap-2 md:gap-3 w-full md:w-auto items-center justify-center">
          <button
            onClick={handleReject}
            className="px-4 md:px-7 py-2 bg-[#EEE] rounded-[6px] text-[#232323] font-medium text-[14px] md:text-[18px]"
          >
            Reject All
          </button>
          <button
            onClick={handleAccept}
            className="gradient-bg-btn"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}