"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { FaLinkedin } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

export default function LeadershipModal({ isOpen, onClose, teams, country }) {
  const [activeTab, setActiveTab] = useState("Leadership");

  // Prevent body scroll when modal is open

  useEffect(() => {
    if (!isOpen) {
      setActiveTab("Leadership");
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleLinkedInClick = (e, url) => {
    e.preventDefault();
    e.stopPropagation();
    if (!url || url.trim() === "") return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const activeTeam = teams.find((team) => team.title === activeTab);

  const showAllTabs = country === "IN";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-[var(--background)] rounded-[8px] w-full max-w-7xl h-[90vh] flex flex-col py-4 md:py-8 px-4 md:px-6 lg:px-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between shrink-0 pb-4">
          <div>
            <Image
              src="/publicOPT/tsecond-logo.webp"
              alt="Logo"
              width={100}
              height={40}
              className="object-contain block dark:hidden w-20 lg:w-[130px] h-auto"
              loading="lazy"
              quality={75}
            />
          </div>
          {/* Tabs */}
          {showAllTabs && (
            <div className=" shrink-0 hidden md:block">
              <div className="flex justify-around md:justify-start gap-4 md:gap-16">
                {teams.map((team) => (
                  <button
                    key={team.title}
                    onClick={() => setActiveTab(team.title)}
                    className={`py-2 mb-2 font-poppins-medium lg:text-[22px] text-[16px] relative whitespace-nowrap px-2 ${
                      activeTab === team.title
                        ? "text-[var(--foreground)]"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    {team.title}
                    {activeTab === team.title && (
                      <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-purple-500 to-blue-500" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 md:w-10 md:h-10 rounded-full hover:bg-[var(--card)] flex items-center justify-center transition-colors"
          >
            <IoMdClose className="text-[24px]" />
          </button>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="flex flex-col md:flex-row flex-1 gap-6 md:gap-8 min-h-0">
          {/* Left Side - Title (Vertically Centered) */}
          <div className="flex flex-col justify-center gap-1 md:gap-2 shrink-0 w-full md:w-[250px] text-center md:text-left">
            <h2 className="fl1">Leadership</h2>
            <p className="fl3-1">The minds behind our mission</p>
          </div>

          {/* Right Side - Tabs + Cards (Scrollable) */}
          <div className="flex flex-col flex-1 min-h-0 min-w-0">
            {/* Tabs */}
            {showAllTabs && (
              <div className=" shrink-0 block md:hidden pb-4">
                <div className="flex justify-around md:justify-start gap-4 md:gap-16">
                  {teams.map((team) => (
                    <button
                      key={team.title}
                      onClick={() => setActiveTab(team.title)}
                      className={`py-2 mb-2 font-poppins-medium lg:text-[22px] text-[16px] relative whitespace-nowrap px-2 ${
                        activeTab === team.title
                          ? "text-[var(--foreground)]"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      {team.title}
                      {activeTab === team.title && (
                        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-purple-500 to-blue-500" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {/* Cards Grid - Scrollable */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden pr-2 md:pr-4 min-h-0">
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 md:gap-6 pb-4">
                {activeTeam?.members.map((member, idx) => (
                  <div
                    key={idx}
                    className="bg-[#f3f3f3] rounded-[8px] p-3 md:p-4 transition-all duration-300 w-full"
                  >
                    {/* Square Image */}
                    <div className="relative w-full aspect-square mb-3 md:mb-4 overflow-hidden rounded-[8px]">
                      <Image
                        src={member.avatar}
                        alt={member.name}
                        fill
                        className="object-cover"
                        loading="lazy"
                        quality={75}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      />
                    </div>

                    {/* Member Info - FIXED HEIGHT */}
                    <div className="relative rounded-[8px] p-3 md:p-4 bg-white h-[110px] flex flex-col">
                      <div className="flex-1 overflow-hidden">
                        <h4 className="font-poppins md:text-[16px] text-[12px] text-[#232323] mb-1">
                          {member.name}
                        </h4>
                        <p className="font-poppins md:text-[10px] text-[8px] text-[#232323] line-clamp-3 ">
                          {member.designation}
                        </p>
                      </div>

                      {member.linkedin && member.linkedin.trim() !== "" && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => handleLinkedInClick(e, member.linkedin)}
                          className="absolute bottom-3 right-3 md:bottom-4 md:right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:shadow-lg transition-all shrink-0 border border-gray-200 shadow-sm"
                        >
                          <FaLinkedin className="text-[#0A66C2] text-[18px]" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
