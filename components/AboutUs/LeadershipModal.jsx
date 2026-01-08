"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { FaLinkedin, FaTimes } from "react-icons/fa";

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm "
      onClick={handleBackdropClick}
    >
      <div className="bg-[var(--background)] rounded-[8px] w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col container-padding py-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between">
          <div className="">
            <Image
              src="/publicOPT/tsecond-logo.webp"
              alt="Logo"
              width={130}
              height={50}
              className="object-contain block dark:hidden"
              loading="lazy"
              quality={75}
            />
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-[var(--card)] flex items-center justify-center"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        <div className="text-center flex flex-col gap-2">
          <h2 className="fl1">Leadership</h2>
          <p className="fl3-1">The minds behind our mission</p>
        </div>

        {/* Tabs */}
        <div className="px-6">
          <div className="flex justify-between">
            {teams.map((team) => (
              <button
                key={team.title}
                onClick={() => setActiveTab(team.title)}
                className={`py-2 mb-2 fl2-1 relative ${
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

        {/* Modal Content - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTeam?.members.map((member, idx) => (
              <div
                key={idx}
                className="bg-[#f3f3f3] !rounded-[8px] p-4 hover:scale-[1.02] transition-all duration-300 w-[320px] mx-auto"
              >
                {/* Square Image */}
                <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-[8px]">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    className="object-cover"
                    loading="lazy"
                    quality={75}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Member Info */}
                <div className="flex items-start justify-between gap-2 rounded-[8px] p-2 bg-white">
                  <div className="flex-1 min-w-0 ">
                    <h4 className="fl3 mb-1">{member.name}</h4>
                    <p className="fl4 text-[var(--muted)]">
                      {member.designation}
                    </p>
                  </div>

                  {/* LinkedIn Button */}
                  <div className="">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleLinkedInClick(e, member.linkedin)}
                      className="w-10 h-10 bg-[#007AB9] rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors shrink-0"
                    >
                      <FaLinkedin className="text-white text-[18px]" />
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
