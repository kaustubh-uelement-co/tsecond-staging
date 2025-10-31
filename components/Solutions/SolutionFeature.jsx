function SolutionFeature({ title, isActive = false }) {
  return (
    <div
      className="
        flex items-center max-w-[400px] md:max-w-unset
        rounded-full 
        py-3 px-4 sm:py-4 sm:px-6 
        border border-white/70 
        text-white 
        mb-4 sm:mb-8
      "
    >
      <div className="flex items-center">
        {/* Circle indicator */}
        <div
          className={`w-4 h-4 sm:w-6 sm:h-6 rounded-full mr-3 sm:mr-4 border border-white flex-shrink-0 ${
            isActive ? "bg-white" : "bg-transparent"
          }`}
        ></div>

        {/* Feature text */}
        <span className="uppercase text-[12px] sm:text-[16px] font-medium tracking-wide">
          {title}
        </span>
      </div>
    </div>
  );
}

export default SolutionFeature;
