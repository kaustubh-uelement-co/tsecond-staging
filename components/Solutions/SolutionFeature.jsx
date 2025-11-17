function SolutionFeature({ title, isActive = false }) {
  return (
    <div
      className="
        flex items-center max-w-[400px] md:max-w-unset
        rounded-full 
        py-3 px-4 sm:py-4 sm:px-6 
        text-white 
        mb-4 sm:mb-8
      "
    >
      <div className="flex items-center gap-4">
        {/* Circle indicator */}
        <div
          className={`w-4 h-4 sm:w-6 sm:h-6 rounded-full border border-white flex-shrink-0 flex justify-center items-center`}
        >
          <div className="w-2 h-2 sm:w-4 sm:h-4 rounded-full bg-white border border-white "></div>
        </div>

        {/* Feature text */}
        <span className="uppercase text-[12px] sm:text-[16px] font-medium tracking-wide">
          {title}
        </span>
      </div>
    </div>
  );
}

export default SolutionFeature;
