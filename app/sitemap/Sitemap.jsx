import Breadcrumb from "@components/global/Breadcrumb";

export const Sitemap = () => {
  const mainNav = [
    "Landing Page",
    "Objective",
    "Use Cases",
    "Hardware Showcase",
    "Software Showcase",
    "Case Studies",
    "Partnerships",
    "Testimonials",
  ];

  const products = {
    "Edge AI": [
      "AI Drive",
      "BRYCK AI CUBE",
      "BRYCK AI Mini",
      "BRYCK AI Mini GPU",
      "BRYCK AI",
    ],
    "Edge Storage": ["BRYCK Block", "BRYCK CUBE", "BRYCK Mini", "BRYCK"],
    Drive: ["BRYCK Block", "AI Drive"],
    "Data Center": ["AI Rack", "BRONTO STOR", "T2-FX", "T2-FXR", "T2-HX"],
    "Data Movement": ["DATA DART"],
  };

  const industries = [
    "Federal & Defence",
    "Aerospace",
    "Enterprise",
    "Manufacturing",
    "Media & Entertainment",
    "Energy",
  ];

  const solutions = [
    {
      title: "Distributed Command & Control",
      subtitle: "More Use-cases",
    },
    { title: "Guidance & Navigation", subtitle: "Tsecond-NVIDIA Solutions" },
    { title: "Safeguarding National Security Data" },
    { title: "Critical Infrastructure Protection" },
    { title: "Telemetry Intelligence" },
    { title: "Object Detection" },
  ];

  const supportLegal = [
    "About Us",
    "Contact",
    "Careers",
    "Blogs",
    "Help Center",
    "Privacy Policy",
    "Terms of Use",
    "Legal",
  ];

  const breadObj = {
    home: "/",
    Sitemap: "/privacy",
  };

  return (
    <div className="w-full bg-white">
      <div className="pt-10 md:mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div>
      <div className="mx-auto container-padding">
        <h1 className="fl1 mb-12 text-center">Sitemap</h1>

        <section className="mb-16">
          <h2 className="fl2 text-purple-600 mb-6 pb-4 border-b border-gray-300 gradient-text">
            Home
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {mainNav.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="text-black">●</span>
                <span className="fl4">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section className="mb-16">
          <h2 className="fl2 text-purple-600 mb-8 pb-4 border-b border-gray-300 gradient-text">
            Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10">
            {Object.entries(products).map(([category, items]) => (
              <div key={category}>
                <h3 className="fl3 font-semibold mb-4">{category}</h3>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-black ">●</span>
                      <span className="fl4">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Industries Section */}
        <section className="mb-16">
          <h2 className="fl2 text-purple-600 mb-6 pb-4 border-b border-gray-300 gradient-text">
            Industries
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {industries.map((industry) => (
              <div key={industry} className="flex items-center gap-2">
                <span className="text-black">●</span>
                <span className="fl4">{industry}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Solutions Section */}
        <section className="mb-16">
          <h2 className="fl2 text-purple-600 mb-8 pb-4 border-b border-gray-300 gradient-text">
            Solutions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
            {solutions.map((solution, idx) => (
              <div key={idx}>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-black">●</span>
                    <span className="fl4">{solution.title}</span>
                  </li>
                  {solution.subtitle && (
                    <li className="flex items-start gap-2">
                      <span className="text-black">●</span>
                      <span className="fl4">{solution.subtitle}</span>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="md:mb-26 mb-10">
          <h2 className="fl2 text-purple-600 mb-6 pb-4 border-b border-gray-300 gradient-text">
            Resources
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {supportLegal.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="text-black">●</span>
                <span className="fl4">{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
