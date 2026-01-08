"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { FaLinkedin } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

export default function LeadershipModal({ isOpen, onClose, teams }) {
  const [activeTab, setActiveTab] = useState("Leadership");

  // Prevent body scroll when modal is open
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
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const activeTeam = teams.find((team) => team.title === activeTab);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-[var(--background)] rounded-[8px] w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col py-4 md:py-8 px-4 md:px-6 lg:px-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between ">
          <div>
            <Image
              src="/publicOPT/tsecond-logo.webp"
              alt="Logo"
              width={100}
              height={40}
              className="object-contain block dark:hidden w-20 md:w-[130px] h-auto"
              loading="lazy"
              quality={75}
            />
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 md:w-10 md:h-10 rounded-full hover:bg-[var(--card)] flex items-center justify-center transition-colors"
          >
            <IoMdClose className="text-[24px]" />
          </button>
        </div>

        <div className="text-center flex flex-col gap-1 md:gap-2">
          <h2 className="fl1">Leadership</h2>
          <p className="fl3-1">The minds behind our mission</p>
        </div>

        {/* Tabs */}
        <div className="mb-4 md:mb-6">
          <div className="flex justify-around md:justify-between gap-2 md:gap-4">
            {teams.map((team) => (
              <button
                key={team.title}
                onClick={() => setActiveTab(team.title)}
                className={`py-2 mb-2 fl2-1 relative whitespace-nowrap px-2 ${
                  activeTab === team.title
                    ? "text-[var(--foreground)]"
                    : "text-[var(--muted)]"
                }`}
              >
                {team.title}
                {activeTab === team.title && (
                  <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-purple-500 to-blue-500 " />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Modal Content - Scrollable */}
        <div className="flex-1 overflow-y-auto -mx-4 md:-mx-6 lg:-mx-8 px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {activeTeam?.members.map((member, idx) => (
              <div
                key={idx}
                className="bg-[#f3f3f3] !rounded-[8px] p-3 md:p-4 transition-all duration-300 max-w-[320px] w-full mx-auto"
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

                {/* Member Info */}
                <div className="flex items-center justify-between gap-2 rounded-[8px] p-2 md:p-3 bg-white">
                  <div className="flex-1 min-w-0">
                    <h4 className="fl3 mb-1 truncate">{member.name}</h4>
                    <p className="fl4 text-[var(--muted)] line-clamp-2">
                      {member.designation}
                    </p>
                  </div>

                  {/* LinkedIn Button - Styled like reference image */}
                  <div className="flex items-center justify-center">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleLinkedInClick(e, member.linkedin)}
                      className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center hover:shadow-lg transition-all shrink-0 border border-gray-200 shadow-sm"
                    >
                      <FaLinkedin className="text-[#0A66C2] text-[20px] md:text-[24px]" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
