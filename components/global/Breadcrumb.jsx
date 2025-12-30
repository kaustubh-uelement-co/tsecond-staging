"use client";
import Link from "next/link";
import { homeIcon } from "../../app/utils/constants.jsx";
import { IoChevronForward } from "react-icons/io5";

const Breadcrumb = ({ breadObj }) => {
  const nonClickableItems = ["industries", "Solutions"];
  const entries = Object.entries(breadObj);

  return (
    <div
      style={{ boxShadow: "var(--shadow-neomorphism--white-bg)" }}
      className="md:flex gap-[6px] w-fit px-5 py-2 rounded-full mx-auto bg-[var(--white-black)] hidden"
    >
      {entries.map(([key, value], ind) => {
        const isLast = ind === entries.length - 1;
        const isNonClickableName = nonClickableItems.includes(key);
        const isClickable = !isLast && !isNonClickableName;

        return (
          <div key={ind}>
            {isClickable ? (
              <Link
                href={value}
                className="flex items-center gap-1 text-gray-500 cursor-pointer transition-all duration-300 text-[14px] capitalize leading-[1.2]"
              >
                {ind !== 0 && <IoChevronForward className="text-10" />}
                <span className={`${isLast ? "font-medium !text-[var(--black-white)]" : "hover:text-[var(--gray-white)]"}`}>
                  {key === "home" ? homeIcon : key}
                </span>
              </Link>
            ) : (
              <div className="flex items-center gap-1 dark:text-[#bfbfbf] text-[#1a1a1a] text-[14px] capitalize leading-[1.2]">
                {ind !== 0 && <IoChevronForward className="text-10" />}
                <span className="font-medium !text-[var(--black-white)]">
                  {key === "home" ? homeIcon : key}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Breadcrumb;
