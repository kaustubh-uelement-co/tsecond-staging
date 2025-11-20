"use client";
import Link from "next/link";
import { homeIcon } from "../../app/utils/constants.jsx";
import { IoChevronForward } from "react-icons/io5";

const Breadcrumb = ({ breadObj }) => {
  const nonClickableItems = ["products", "industries","Solutions"];

  return (
    <div
      style={{ boxShadow: "var(--shadow-neomorphism--white-bg)" }}
      className="flex gap-[6px] w-fit px-5 py-2 rounded-full mx-auto bg-[var(--white-black)]"
    >
      {Object.entries(breadObj).map(([key, value], ind) => (
        <div key={ind}>
          {/* Check if this item should be clickable */}
          {!nonClickableItems.includes(key) ? (
            // Clickable Link
            <Link
              href={value}
              className="flex items-center gap-1 text-gray-500 cursor-pointer transition-all ease-in-out duration-300 text-[14px] capitalize leading-[1.2]"
            >
              {key == "home" && (
                <span className="hover:text-[var(--black-white)]">
                  {homeIcon}
                </span>
              )}
              <p className="flex gap-1">
                {ind !== 0 && (
                  <span className="text-10">{<IoChevronForward />}</span>
                )}
                <span
                  className={`${ind == Object.entries(breadObj).length - 1 &&
                    "font-medium !text-[var(--black-white)]"
                    } hover:text-[var(--gray-white)]`}
                >
                  {key !== "home" && key}
                </span>
              </p>
            </Link>
          ) : (
            // Non-clickable span
            <div className="flex items-center gap-1 dark:text-[#bfbfbf] text-[#1a1a1a] text-[14px] capitalize leading-[1.2]">
              {key == "home" && (
                <span>{homeIcon}</span>
              )}
              <p className="flex gap-1">
                {ind !== 0 && (
                  <span className="text-10">{<IoChevronForward />}</span>
                )}
                <span
                  className={`${ind == Object.entries(breadObj).length - 1 &&
                    "font-medium !text-[var(--black-white)]"
                    }`}
                >
                  {key !== "home" && key}
                </span>
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Breadcrumb;