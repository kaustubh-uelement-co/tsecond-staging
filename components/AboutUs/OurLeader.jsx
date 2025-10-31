import React from "react";
import { FaUser, FaLinkedin, FaEnvelope } from "react-icons/fa";

const leadershipTeam = [
  {
    name: "Sahil Chawla",
    designation: "Co-Founder and CEO",
    departments: ["Leadership", "Engineering"],
    avatar: "/aboutimages/tsec-team-1-sahil.png",
    linkedin: "https://www.linkedin.com/in/sahilchawla14/",
  },
  {
    name: "Manavalan Krishnan",
    designation: "Co-Founder and CTO",
    departments: ["Leadership", "R&D"],
    avatar: "/aboutimages/tsec-team-2-mana.png",
    linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  },
  {
    name: "Ramesh Singh",
    designation: "Co-Founder and Board member",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/rameshsingh.png",
    linkedin: "https://www.linkedin.com/in/ramesh-singh-158321/",
  },
  {
    name: "Jay Chopde",
    designation: "Chief Growth Officer and Board member",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/tsec-team-3-jay.png",
    linkedin: "https://www.linkedin.com/in/jaychopde/",
  },
  {
    name: "Raj Iyer, Ph.D.",
    designation: "President (Public Sector USA)",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/tsec-team-4-raj.jpg",
    linkedin: "https://www.linkedin.com/in/drrajiyer/",
  },
  {
    name: "Rajesh Mehta",
    designation: " Chairman & Director (India)",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/rajesh.png",
    linkedin: "https://www.linkedin.com/in/rajesh-mehta-3950aa32/",
  },
  {
    name: "John Williams",
    designation: "Director (Government Programs USA)",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/tsec-team-5-john.png",
    linkedin: "https://www.linkedin.com/in/john-williams-09a3461/",
  },
  {
    name: "Pranav Joshi",
    designation: "Head of Finance & Business Strategy",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/pranavjoshi.png",
    linkedin: "https://www.linkedin.com/in/capranavjoshi/",
  },
  {
    name: "Shahid Ansari",
    designation: "Chief Business Analyst",
    departments: ["Business and Management"],
    avatar: "/aboutimages/shahid-ansari.jpeg",
    linkedin: "https://linkedin.com/in/shahid-ansari-010a48a8",
  },
  {
    name: "Nikita Pal",
    designation: "VP (Sales Operations)",
    departments: ["Leadership"],
    avatar: "/aboutimages/shadowman.jpeg",
    linkedin: "linkedin.com/in/palnikita",
  },
  {
    name: "Jordon Bushong",
    designation: "VP (Business Development)",
    departments: ["Business and Management"],
    avatar: "/aboutimages/jordan.jpeg",
    linkedin: "https://www.linkedin.com/in/jordan-bushong-b0204590",
  },
  {
    name: "Jimmy Fusil",
    designation: "Strategic Media Consultant",
    departments: ["Business and Management"],
    avatar: "/aboutimages/jimmy.jpeg",
    linkedin: "https://www.linkedin.com/in/jimmyfusil",
  },
  {
    name: "Phil Oatley",
    designation: "Strategic Media Consultant",
    departments: ["Business and Management"],
    avatar: "/aboutimages/phil.jpeg",
    linkedin: "https://uk.linkedin.com/in/philoatley",
  },
  {
    name: "Ishan Kakar",
    designation: "Senior Manager (Government Programs)",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/ish.jpeg",
    linkedin: "https://www.linkedin.com/in/ishaan-kakar/",
  },
];

const businessTeam = [
  {
    name: "Manavalan Krishnan",
    designation: "Co-Founder and CTO",
    departments: ["Leadership", "R&D"],
    avatar: "/aboutimages/tsec-team-2-mana.png",
    linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  },
  {
    name: "Tomy Cheru",
    designation: "VP (Solutions Engineering)",
    departments: ["Business", "Marketing"],
    avatar: "/aboutimages/tomy.png",
    linkedin: "https://www.linkedin.com/in/tomyac/?originalSubdomain=in",
  },
  {
    name: "Varada Kari",
    designation: "VP (Software Engineering)",
    departments: ["Business", "Operations"],
    avatar: "/aboutimages/varada.png",
    linkedin: "https://www.linkedin.com/in/varada-r-kari-41829517/",
  },
  {
    name: "Niranjan Patre",
    designation: "VP (Cloud Software Engineering)",
    departments: ["Business", "Product"],
    avatar: "/aboutimages/niranjan.png",
    linkedin: "https://www.linkedin.com/in/niranjanpneelakanta/",
  },
  {
    name: "Mohan Raj",
    designation: "Senior Principal Hardware Architect",
    departments: ["Business", "Support"],
    avatar: "/aboutimages/mohanraj.jpg",
    linkedin: "https://www.linkedin.com/in/mohan-r-841aa4a/",
  },
];

const salesTeam = [
  {
    name: "John Wrobel",
    designation: "CRO (Menlo Security)",
    departments: ["Sales", "Revenue"],
    avatar: "/aboutimages/john.png",
    linkedin: "https://www.linkedin.com/in/john-wrobel-6825248/",
  },
  {
    name: "Vince Pizzica",
    designation: "C-Suite Executive and Board Advisor",
    departments: ["Sales", "Enterprise"],
    avatar: "/aboutimages/vince.png",
    linkedin: "https://www.linkedin.com/in/vince-pizzica-746874/",
  },
  {
    name: "Claude Gagnon",
    designation: "Advisor and Strategic Consultant (M&E)",
    departments: ["Sales", "Regional"],
    avatar: "/aboutimages/claude.png",
    linkedin: "https://www.linkedin.com/in/claude-gagnon-29b6542b/",
  },
  {
    name: "Jagdish Amin",
    designation: "Global Alliances and Partnerships Executive",
    departments: ["Sales", "Operations"],
    avatar: "/aboutimages/jagdish.png",
    linkedin: "https://www.linkedin.com/in/jagdish-amin-68a74212/",
  },
  // {
  //   name: "Ramesh Iyer",
  //   designation: "President and Chief Revenue Officer, HAPPAY",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/ramesh.png",
  //   linkedin: "https://www.linkedin.com/in/ramesh-iyer-128b5a3a/",
  // },
  // {
  //   name: "Rajesh Mehta",
  //   designation: "Director, Tsecond India",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/rajesh.png",
  //   linkedin: "https://www.linkedin.com/in/rajesh-mehta-3950aa32/",
  // },
  // {
  //   name: "Shrikant Pathak",
  //   designation: "Strategy Head, Tata Consultancy Services",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/shrikant.png",
  //   linkedin: "https://www.linkedin.com/in/shrikantpathak/",
  // },
  {
    name: "Jai Shankar",
    designation: "Advisory, Advisory Cloud",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/jai shankar.png",
    linkedin: "https://www.linkedin.com/in/jai-shankar-4b7a235/",
  },
  // {
  //   name: "Nader Soudah",
  //   designation: "Advisor Global Channel / Business Developement",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/nader.png",
  //   linkedin: "https://www.linkedin.com/in/nadersoudah/",
  // },
  {
    name: "Aditi Charnoubi",
    designation: "US GTM Advisor",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/aditi.png",
    linkedin: "https://www.linkedin.com/in/aditicharnoubi/",
  },
  {
    name: "Manpreet Ahluwalia",
    designation: "Business Development Advisor",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/manpreet.jpeg",
    linkedin: "https://www.linkedin.com/in/manpreet-ahluwalia-a9a21452",
  },
];

const teams = [
  { title: "Leadership", members: leadershipTeam },
  { title: "Technocrats", members: businessTeam },
  { title: "Advisors", members: salesTeam },
];

export default function OurLeaders() {
  const handleLinkedInClick = (e, url) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // const handleEmailClick = (e) => {
  //   e.preventDefault();
  //   e.stopPropagation();
  //   console.log("Email clicked");
  // };

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row w-full items-start gap-6 mb-10">
        <div className="flex flex-col lg:w-1/2 w-full">
          <h2 className="title text-xl sm:text-2xl md:text-3xl mb-6">
            Tsecond Leadership
          </h2>
          <h3 className="title mb-4 sm:mb-6 text-lg sm:text-xl md:text-2xl lg:text-3xl leading-snug">
            {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 md:w-[90%] w-full">
              Driving Innovation. Shaping the Future.
            </span>
          </h3>
          <p className="desc text-[var(--muted)] leading-relaxed text-sm sm:text-base md:w-[90%] w-full">
            Tsecond’s leadership team blends decades of industry expertise with
            a bold vision for AI-powered transformation. United by a passion for
            cutting-edge technology and strategic foresight, they lead
            initiatives that push boundaries, ignite collaboration, and deliver
            lasting impact. <br />
            <br />
            With deep roots in engineering, business strategy, and research, our
            leaders set new benchmarks in innovation guiding teams to build
            resilient, scalable solutions that redefine what’s possible at the
            edge. Their commitment to excellence, mentorship, and
            forward-thinking leadership fuels our mission to empower industries
            across the globe.
          </p>
        </div>
        <div className="relative group lg:w-1/2">
          <img
            loading="lazy"
            src="/aboutimages/tsec-team-4.png"
            alt="Leadership Team"
            className="w-full rounded-xl object-cover group-hover:scale-102 transition-transform duration-500"
          />
        </div>
      </div>

      <section className="w-full">
        {/* Grid: 3 columns for Leadership, Business, and Sales */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {teams.map((team, colIdx) => (
            <div key={colIdx} className="space-y-4">
              {/* Column Heading */}
              <h3 className="title text-[var(--foreground)] mb-6 text-left">
                {team.title}
              </h3>

              {/* Team Members */}
              {team.members.map((member, idx) => (
                <div
                  key={idx}
                  className="normal-glass !rounded-[10px] p-3 sm:p-4 group hover:scale-[1.02] transition-all duration-300"
                  style={{ boxShadow: "var(--shadow-neomorphism--white-bg)" }}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    {/* Avatar */}
                    <div className="relative shrink-0">
                      <img
                        loading="lazy"
                        src={member.avatar}
                        alt={member.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>

                    {/* Name & Designation */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-[var(--foreground)] truncate transition-colors text-sm sm:text-base">
                        {member.name}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[var(--gray-white)] font-medium">
                        {member.designation}
                      </p>
                    </div>

                    {/* Department + Socials */}
                    <div className="flex flex-col items-end gap-2">
                      {/* Social Links */}
                      <div className="flex gap-1 duration-300">
                        {/* LinkedIn Button */}
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) =>
                            handleLinkedInClick(e, member.linkedin)
                          }
                          className="w-6 h-6 sm:w-9 sm:h-9 bg-[#007AB9] rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors cursor-pointer z-10"
                        >
                          <FaLinkedin className="text-white  text-[10px] sm:text-[18px]" />
                        </a>

                        {/* Email Button */}
                        {/* <button
                          onClick={handleEmailClick}
                          className="w-5 h-5 sm:w-7 sm:h-7 bg-black rounded-full flex items-center justify-center transition-colors cursor-pointer z-10"
                        >
                          <FaEnvelope className="text-white text-[9px] sm:text-[14px]" />
                        </button> */}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
