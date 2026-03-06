import Breadcrumb from "@components/global/Breadcrumb";
import Image from "next/image";

function SolutionHeroV2({
  title,
  subtitle,
  imageSrc,
  features,
  showBreadcrumb = false,
  breadObj,
}) {
  return (
    <div className="relative w-full h-[600px] lg:h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>

      {showBreadcrumb && (
        <div className="absolute md:top-10 top-3 left-1/2 -translate-x-1/2 z-30">
          <Breadcrumb breadObj={breadObj} />
        </div>
      )}

      {/* Content Container */}
      <div className="relative z-20 h-full px-6 md:px-16">
        {/* Desktop - Title & Subtitle (Bottom Left) */}
        <div className="hidden xl:block absolute left-16 bottom-16 max-w-3xl">
          <h1 className="fl1 !text-white mb-4 capitalize">{title}</h1>
          <p className="fl3 !text-white/90 max-w-3xl">{subtitle}</p>
        </div>

        {/* Desktop - Glass Box (Top Right) */}
        <div className="hidden xl:block absolute right-16 top-20 w-auto max-w-md">
          <div
            className="p-6 md:p-8 rounded-[6px] border border-white/30 bg-white/10 backdrop-blur-md shadow-2xl"
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
            }}
          >
            <div className="space-y-5">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-4  ${
                    index !== features.length - 1
                      ? "border-b border-white/20 pb-5"
                      : " "
                  }`}
                >
                  {/* Filled Radio Button Circle with Ring */}
                  <div className="relative w-6 h-6 flex-shrink-0">
                    {/* Outer ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-white"></div>
                    {/* Inner filled circle */}
                    <div className="absolute inset-[5px] rounded-full bg-white"></div>
                  </div>

                  {/* Feature Text */}
                  <span className="!text-white fl4 tracking-wide uppercase">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile - Title and Glass Box (Bottom Center) */}
        <div className="xl:hidden absolute bottom-8 left-1/2 -translate-x-1/2 w-full px-6 ">
          {/* Mobile - Title Above Box */}
          <div className="text-center mb-6 max-w-md md:max-w-full mx-auto">
            <h1 className="fl1 !text-white mb-2 capitalize">{title}</h1>
            <p className="fl3 !text-white/90">{subtitle}</p>
          </div>

          {/*  Box */}
          <div
            className="p-6 rounded-[6px] border border-white/30 bg-white/10 backdrop-blur-md shadow-2xl max-w-md mx-auto"
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
            }}
          >
            <div className="space-y-5">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-4  ${
                    index !== features.length - 1
                      ? "border-b border-white/20 pb-5"
                      : ""
                  }`}
                >
                  {/* Filled Radio Button Circle with Ring */}
                  <div className="relative w-6 h-6 flex-shrink-0">
                    {/* Outer ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-white"></div>
                    {/* Inner filled circle */}
                    <div className="absolute inset-[5px] rounded-full bg-white"></div>
                  </div>

                  {/* Feature Text */}
                  <span className="!text-white fl4 tracking-wide uppercase">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SolutionHeroV2;
