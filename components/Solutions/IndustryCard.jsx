"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const IndustryCard = ({ title, imageSrc, href }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={href}
      className="block h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-full w-full rounded-[10px] overflow-hidden">
        <Image
          loading="lazy"
          src={imageSrc}
          alt={title}
          className={`object-cover w-full h-full transition-transform duration-500
                     ${isHovered ? "scale-105" : "scale-100"}
                     ${isHovered ? "grayscale-0" : "grayscale"}`}
          fill={true}
          priority={false}
        />

        {/* subtle gradient for text legibility */}
        <div className="absolute inset-0 bg-black/20" />

        {/* title overlay */}
        <h4 className="absolute bottom-3 left-3 right-3 text-white font-bold !font-mont-bold uppercase tracking-wide text-sm">
          {title}
        </h4>
      </div>
    </Link>
  );
};

export default IndustryCard;
