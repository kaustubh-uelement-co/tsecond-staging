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
    <div className="fixed bottom-4 w-fit left-4 md:left-12 3xl:left-16 right-4 rounded-[6px] glass-box text-white p-3 md:p-4 z-50">
      <div className="mx-auto flex flex-col items-start gap-3 md:gap-4">
        {/* Message */}
        <p className="flex-1 text-sm md:text-base leading-relaxed text-center md:text-left">
          We use cookies to improve your experience and analyze site traffic.
        </p>

        <div className="w-full flex justify-between items-center gap-2">
          <a href="/legal" className="underline ml-1 hover:text-gray-300 text-[12px] md:text-[16px]">
            Know More
          </a>

          <div className="flex space-x-2 items-center">
            <button
              onClick={handleReject}
              className="px-4 md:px-7 py-2 bg-[#EEE] rounded-[6px] text-[#232323] font-medium text-[12px] md:text-[16px]"
            >
              Reject All
            </button>

            <button
              onClick={handleAccept}
              className="gradient-bg-btn md:!text-[16px] !text-[12px]"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
