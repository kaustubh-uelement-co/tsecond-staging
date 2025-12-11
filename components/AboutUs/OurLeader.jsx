import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaUser, FaLinkedin, FaEnvelope } from "react-icons/fa";

const leadershipTeam_IN = [
   {
    name: "Sahil Chawla",
    designation: "Co-Founder and CEO",
    departments: ["Leadership", "Engineering"],
    avatar: "/aboutimages/optimise/tsec-team-1-sahil.webp",
    linkedin: "https://www.linkedin.com/in/sahilchawla14/",
  },
  {
    name: "Manavalan Krishnan",
    designation: "Co-Founder and CTO",
    departments: ["Leadership", "R&D"],
    avatar: "/aboutimages/optimise/tsec-team-2-mana.webp",
    linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  },
  {
    name: "Ramesh Singh",
    designation: "Co-Founder and Board member",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/rameshsingh.webp",
    linkedin: "https://www.linkedin.com/in/ramesh-singh-158321/",
  },
  {
    name: "Jay Chopde",
    designation: "Chief Growth Officer and Board member",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/tsec-team-3-jay.webp",
    linkedin: "https://www.linkedin.com/in/jaychopde/",
  },
  {
    name: "Rajesh Mehta",
    designation: " Chairman & Director (India)",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/rajesh.webp",
    linkedin: "https://www.linkedin.com/in/rajesh-mehta-3950aa32/",
  },
  {
    name: "Pranav Joshi",
    designation: "Head of Finance & Business Strategy",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/pranavjoshi.webp",
    linkedin: "https://www.linkedin.com/in/capranavjoshi/",
  },
  {
    name: "Shahid Ansari",
    designation: "Chief Business Analyst",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/shahid-ansari.webp",
    linkedin: "https://linkedin.com/in/shahid-ansari-010a48a8",
  },
  {
    name: "Nikita Pal",
    designation: "VP (Sales Operations)",
    departments: ["Leadership"],
    avatar: "/aboutimages/optimise/shadowman.jpeg",
    linkedin: "linkedin.com/in/palnikita",
  },
    {
    name: "Ishan Kakar",
    designation: "Senior Manager (Government Programs)",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/ish.webp",
    linkedin: "https://www.linkedin.com/in/ishaan-kakar/",
  },
];

const businessTeam_IN = [
  {
    name: "Manavalan Krishnan",
    designation: "Co-Founder and CTO",
    departments: ["Leadership", "R&D"],
    avatar: "/aboutimages/optimise/tsec-team-2-mana.webp",
    linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  },
  {
    name: "Tomy Cheru",
    designation: "VP (Solutions Engineering)",
    departments: ["Business", "Marketing"],
    avatar: "/aboutimages/optimise/tomy.webp",
    linkedin: "https://www.linkedin.com/in/tomyac/?originalSubdomain=in",
  },
  {
    name: "Varada Kari",
    designation: "VP (Software Engineering)",
    departments: ["Business", "Operations"],
    avatar: "/aboutimages/optimise/varada.webp",
    linkedin: "https://www.linkedin.com/in/varada-r-kari-41829517/",
  },
  {
    name: "Niranjan Patre",
    designation: "VP (Cloud Software Engineering)",
    departments: ["Business", "Product"],
    avatar: "/aboutimages/optimise/niranjan.webp",
    linkedin: "https://www.linkedin.com/in/niranjanpneelakanta/",
  },
  {
    name: "Mohan Raj",
    designation: "Senior Principal Hardware Architect",
    departments: ["Business", "Support"],
    avatar: "/aboutimages/optimise/mohanraj.webp",
    linkedin: "https://www.linkedin.com/in/mohan-r-841aa4a/",
  },
];

const salesTeam_IN = [
   {
    name: "Raj Iyer, Ph.D.",
    designation: "President (Public Sector USA)",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/tsec-team-4-raj.webp",
    linkedin: "https://www.linkedin.com/in/drrajiyer/",
  },
  {
    name: "John Williams",
    designation: "Director (Government Programs USA)",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/tsec-team-5-john.webp",
    linkedin: "https://www.linkedin.com/in/john-williams-09a3461/",
  },
 {
    name: "Jordon Bushong",
    designation: "VP (Business Development)",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/jordan.webp",
    linkedin: "https://www.linkedin.com/in/jordan-bushong-b0204590",
  },
  {
    name: "Jimmy Fusil",
    designation: "Strategic Media Consultant",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/jimmy.webp",
    linkedin: "https://www.linkedin.com/in/jimmyfusil",
  },
  {
    name: "Phil Oatley",
    designation: "Strategic Media Consultant",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/phil.webp",
    linkedin: "https://uk.linkedin.com/in/philoatley",
  },
  {
    name: "John Wrobel",
    designation: "CRO (Menlo Security)",
    departments: ["Sales", "Revenue"],
    avatar: "/aboutimages/optimise/john.webp",
    linkedin: "https://www.linkedin.com/in/john-wrobel-6825248/",
  },
  {
    name: "Vince Pizzica",
    designation: "C-Suite Executive and Board Advisor",
    departments: ["Sales", "Enterprise"],
    avatar: "/aboutimages/optimise/vince.webp",
    linkedin: "https://www.linkedin.com/in/vince-pizzica-746874/",
  },
  {
    name: "Claude Gagnon",
    designation: "Advisor and Strategic Consultant (M&E)",
    departments: ["Sales", "Regional"],
    avatar: "/aboutimages/optimise/claude.webp",
    linkedin: "https://www.linkedin.com/in/claude-gagnon-29b6542b/",
  },
  {
    name: "Jagdish Amin",
    designation: "Global Alliances and Partnerships Executive",
    departments: ["Sales", "Operations"],
    avatar: "/aboutimages/optimise/jagdish.webp",
    linkedin: "https://www.linkedin.com/in/jagdish-amin-68a74212/",
  },
  {
    name: "Jai Shankar",
    designation: "Advisory, Advisory Cloud",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/jai shankar.webp",
    linkedin: "https://www.linkedin.com/in/jai-shankar-4b7a235/",
  },
  {
    name: "Aditi Charnoubi",
    designation: "US GTM Advisor",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/aditi.webp",
    linkedin: "https://www.linkedin.com/in/aditicharnoubi/",
  },
  {
    name: "Manpreet Ahluwalia",
    designation: "Advisor",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/manpreet.webp",
    linkedin: "https://www.linkedin.com/in/manpreet-ahluwalia-a9a21452",
  },
];

// USA
const leadershipTeam_US = [
   {
    name: "Sahil Chawla",
    designation: "Co-Founder and CEO",
    departments: ["Leadership", "Engineering"],
    avatar: "/aboutimages/optimise/tsec-team-1-sahil.webp",
    linkedin: "https://www.linkedin.com/in/sahilchawla14/",
  },
  {
    name: "Manavalan Krishnan",
    designation: "Co-Founder and CTO",
    departments: ["Leadership", "R&D"],
    avatar: "/aboutimages/optimise/tsec-team-2-mana.webp",
    linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  },
  {
    name: "Ramesh Singh",
    designation: "Co-Founder and Board member",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/rameshsingh.webp",
    linkedin: "https://www.linkedin.com/in/ramesh-singh-158321/",
  },
  {
    name: "Jay Chopde",
    designation: "Chief Growth Officer and Board member",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/tsec-team-3-jay.webp",
    linkedin: "https://www.linkedin.com/in/jaychopde/",
  },
  {
    name: "Raj Iyer, Ph.D.",
    designation: "President (Public Sector USA)",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/tsec-team-4-raj.webp",
    linkedin: "https://www.linkedin.com/in/drrajiyer/",
  },
  {
    name: "John Williams",
    designation: "Director (Government Programs USA)",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/tsec-team-5-john.webp",
    linkedin: "https://www.linkedin.com/in/john-williams-09a3461/",
  },
  {
    name: "Pranav Joshi",
    designation: "Head of Finance & Business Strategy",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/pranavjoshi.webp",
    linkedin: "https://www.linkedin.com/in/capranavjoshi/",
  },
  {
    name: "Shahid Ansari",
    designation: "Chief Business Analyst",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/shahid-ansari.webp",
    linkedin: "https://linkedin.com/in/shahid-ansari-010a48a8",
  },
  {
    name: "Nikita Pal",
    designation: "VP (Sales Operations)",
    departments: ["Leadership"],
    avatar: "/aboutimages/optimise/shadowman.jpeg",
    linkedin: "linkedin.com/in/palnikita",
  },
  {
    name: "Jordon Bushong",
    designation: "VP (Business Development)",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/jordan.webp",
    linkedin: "https://www.linkedin.com/in/jordan-bushong-b0204590",
  },
  {
    name: "Jimmy Fusil",
    designation: "Strategic Media Consultant",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/jimmy.webp",
    linkedin: "https://www.linkedin.com/in/jimmyfusil",
  },
  {
    name: "Phil Oatley",
    designation: "Strategic Media Consultant",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/phil.webp",
    linkedin: "https://uk.linkedin.com/in/philoatley",
  },
];

const businessTeam_US = [
  {
    name: "Manavalan Krishnan",
    designation: "Co-Founder and CTO",
    departments: ["Leadership", "R&D"],
    avatar: "/aboutimages/optimise/tsec-team-2-mana.webp",
    linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  },
  {
    name: "Tomy Cheru",
    designation: "VP (Solutions Engineering)",
    departments: ["Business", "Marketing"],
    avatar: "/aboutimages/optimise/tomy.webp",
    linkedin: "https://www.linkedin.com/in/tomyac/?originalSubdomain=in",
  },
  {
    name: "Varada Kari",
    designation: "VP (Software Engineering)",
    departments: ["Business", "Operations"],
    avatar: "/aboutimages/optimise/varada.webp",
    linkedin: "https://www.linkedin.com/in/varada-r-kari-41829517/",
  },
  {
    name: "Niranjan Patre",
    designation: "VP (Cloud Software Engineering)",
    departments: ["Business", "Product"],
    avatar: "/aboutimages/optimise/niranjan.webp",
    linkedin: "https://www.linkedin.com/in/niranjanpneelakanta/",
  },
  {
    name: "Mohan Raj",
    designation: "Senior Principal Hardware Architect",
    departments: ["Business", "Support"],
    avatar: "/aboutimages/optimise/mohanraj.webp",
    linkedin: "https://www.linkedin.com/in/mohan-r-841aa4a/",
  },
];

const salesTeam_US = [
   {
    name: "Rajesh Mehta",
    designation: " Chairman & Director (India)",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/rajesh.webp",
    linkedin: "https://www.linkedin.com/in/rajesh-mehta-3950aa32/",
  },
    {
    name: "Ishan Kakar",
    designation: "Senior Manager (Government Programs)",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/ish.webp",
    linkedin: "https://www.linkedin.com/in/ishaan-kakar/",
  },
  {
    name: "John Wrobel",
    designation: "CRO (Menlo Security)",
    departments: ["Sales", "Revenue"],
    avatar: "/aboutimages/optimise/john.webp",
    linkedin: "https://www.linkedin.com/in/john-wrobel-6825248/",
  },
  {
    name: "Vince Pizzica",
    designation: "C-Suite Executive and Board Advisor",
    departments: ["Sales", "Enterprise"],
    avatar: "/aboutimages/optimise/vince.webp",
    linkedin: "https://www.linkedin.com/in/vince-pizzica-746874/",
  },
  {
    name: "Claude Gagnon",
    designation: "Advisor and Strategic Consultant (M&E)",
    departments: ["Sales", "Regional"],
    avatar: "/aboutimages/optimise/claude.webp",
    linkedin: "https://www.linkedin.com/in/claude-gagnon-29b6542b/",
  },
  {
    name: "Jagdish Amin",
    designation: "Global Alliances and Partnerships Executive",
    departments: ["Sales", "Operations"],
    avatar: "/aboutimages/optimise/jagdish.webp",
    linkedin: "https://www.linkedin.com/in/jagdish-amin-68a74212/",
  },
  {
    name: "Jai Shankar",
    designation: "Advisory, Advisory Cloud",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/jai shankar.webp",
    linkedin: "https://www.linkedin.com/in/jai-shankar-4b7a235/",
  },

  {
    name: "Aditi Charnoubi",
    designation: "US GTM Advisor",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/aditi.webp",
    linkedin: "https://www.linkedin.com/in/aditicharnoubi/",
  },
  {
    name: "Manpreet Ahluwalia",
    designation: "Advisor",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/manpreet.webp",
    linkedin: "https://www.linkedin.com/in/manpreet-ahluwalia-a9a21452",
  },
];

// UK (GB)
const leadershipTeam_GB = [
   {
    name: "Sahil Chawla",
    designation: "Co-Founder and CEO",
    departments: ["Leadership", "Engineering"],
    avatar: "/aboutimages/optimise/tsec-team-1-sahil.webp",
    linkedin: "https://www.linkedin.com/in/sahilchawla14/",
  },
  {
    name: "Manavalan Krishnan",
    designation: "Co-Founder and CTO",
    departments: ["Leadership", "R&D"],
    avatar: "/aboutimages/optimise/tsec-team-2-mana.webp",
    linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  },
  {
    name: "Ramesh Singh",
    designation: "Co-Founder and Board member",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/rameshsingh.webp",
    linkedin: "https://www.linkedin.com/in/ramesh-singh-158321/",
  },
  {
    name: "Jay Chopde",
    designation: "Chief Growth Officer and Board member",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/tsec-team-3-jay.webp",
    linkedin: "https://www.linkedin.com/in/jaychopde/",
  },
  {
    name: "Raj Iyer, Ph.D.",
    designation: "President (Public Sector USA)",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/tsec-team-4-raj.webp",
    linkedin: "https://www.linkedin.com/in/drrajiyer/",
  },
  {
    name: "John Williams",
    designation: "Director (Government Programs USA)",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/tsec-team-5-john.webp",
    linkedin: "https://www.linkedin.com/in/john-williams-09a3461/",
  },
  {
    name: "Pranav Joshi",
    designation: "Head of Finance & Business Strategy",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/pranavjoshi.webp",
    linkedin: "https://www.linkedin.com/in/capranavjoshi/",
  },
  {
    name: "Shahid Ansari",
    designation: "Chief Business Analyst",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/shahid-ansari.webp",
    linkedin: "https://linkedin.com/in/shahid-ansari-010a48a8",
  },
  {
    name: "Nikita Pal",
    designation: "VP (Sales Operations)",
    departments: ["Leadership"],
    avatar: "/aboutimages/optimise/shadowman.jpeg",
    linkedin: "linkedin.com/in/palnikita",
  },
  {
    name: "Jordon Bushong",
    designation: "VP (Business Development)",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/jordan.webp",
    linkedin: "https://www.linkedin.com/in/jordan-bushong-b0204590",
  },
  {
    name: "Jimmy Fusil",
    designation: "Strategic Media Consultant",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/jimmy.webp",
    linkedin: "https://www.linkedin.com/in/jimmyfusil",
  },
  {
    name: "Phil Oatley",
    designation: "Strategic Media Consultant",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/phil.webp",
    linkedin: "https://uk.linkedin.com/in/philoatley",
  },
];

const businessTeam_GB = [
  {
    name: "Manavalan Krishnan",
    designation: "Co-Founder and CTO",
    departments: ["Leadership", "R&D"],
    avatar: "/aboutimages/optimise/tsec-team-2-mana.webp",
    linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  },
  {
    name: "Tomy Cheru",
    designation: "VP (Solutions Engineering)",
    departments: ["Business", "Marketing"],
    avatar: "/aboutimages/optimise/tomy.webp",
    linkedin: "https://www.linkedin.com/in/tomyac/?originalSubdomain=in",
  },
  {
    name: "Varada Kari",
    designation: "VP (Software Engineering)",
    departments: ["Business", "Operations"],
    avatar: "/aboutimages/optimise/varada.webp",
    linkedin: "https://www.linkedin.com/in/varada-r-kari-41829517/",
  },
  {
    name: "Niranjan Patre",
    designation: "VP (Cloud Software Engineering)",
    departments: ["Business", "Product"],
    avatar: "/aboutimages/optimise/niranjan.webp",
    linkedin: "https://www.linkedin.com/in/niranjanpneelakanta/",
  },
  {
    name: "Mohan Raj",
    designation: "Senior Principal Hardware Architect",
    departments: ["Business", "Support"],
    avatar: "/aboutimages/optimise/mohanraj.webp",
    linkedin: "https://www.linkedin.com/in/mohan-r-841aa4a/",
  },
];

const salesTeam_GB = [
  {
    name: "Rajesh Mehta",
    designation: " Chairman & Director (India)",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/rajesh.webp",
    linkedin: "https://www.linkedin.com/in/rajesh-mehta-3950aa32/",
  },
    {
    name: "Ishan Kakar",
    designation: "Senior Manager (Government Programs)",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/ish.webp",
    linkedin: "https://www.linkedin.com/in/ishaan-kakar/",
  },
  {
    name: "John Wrobel",
    designation: "CRO (Menlo Security)",
    departments: ["Sales", "Revenue"],
    avatar: "/aboutimages/optimise/john.webp",
    linkedin: "https://www.linkedin.com/in/john-wrobel-6825248/",
  },
  {
    name: "Vince Pizzica",
    designation: "C-Suite Executive and Board Advisor",
    departments: ["Sales", "Enterprise"],
    avatar: "/aboutimages/optimise/vince.webp",
    linkedin: "https://www.linkedin.com/in/vince-pizzica-746874/",
  },
  {
    name: "Claude Gagnon",
    designation: "Advisor and Strategic Consultant (M&E)",
    departments: ["Sales", "Regional"],
    avatar: "/aboutimages/optimise/claude.webp",
    linkedin: "https://www.linkedin.com/in/claude-gagnon-29b6542b/",
  },
  {
    name: "Jagdish Amin",
    designation: "Global Alliances and Partnerships Executive",
    departments: ["Sales", "Operations"],
    avatar: "/aboutimages/optimise/jagdish.webp",
    linkedin: "https://www.linkedin.com/in/jagdish-amin-68a74212/",
  },
 
  {
    name: "Jai Shankar",
    designation: "Advisory, Advisory Cloud",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/jai shankar.webp",
    linkedin: "https://www.linkedin.com/in/jai-shankar-4b7a235/",
  },
  {
    name: "Aditi Charnoubi",
    designation: "US GTM Advisor",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/aditi.webp",
    linkedin: "https://www.linkedin.com/in/aditicharnoubi/",
  },
  {
    name: "Manpreet Ahluwalia",
    designation: "Advisor",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/manpreet.webp",
    linkedin: "https://www.linkedin.com/in/manpreet-ahluwalia-a9a21452",
  },
];

export default function OurLeaders() {
  const [teams, setTeams] = useState([]);
  const handleLinkedInClick = (e, url) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    const selectedCountry =
      typeof window !== "undefined"
        ? localStorage.getItem("selectedCountry")
        : "IN";

    let leadership = leadershipTeam_IN;
    let business = businessTeam_IN;
    let sales = salesTeam_IN;

    if (selectedCountry === "US") {
      leadership = leadershipTeam_US;
      business = businessTeam_US;
      sales = salesTeam_US;
    }

    if (selectedCountry === "GB") {
      leadership = leadershipTeam_GB;
      business = businessTeam_GB;
      sales = salesTeam_GB;
    }

    // Final structure EXACT like your existing code:
    setTeams([
      { title: "Leadership", members: leadership },
      { title: "Technocrats", members: business },
      { title: "Advisors", members: sales },
    ]);
  }, [localStorage.getItem("selectedCountry")]);

  // const handleEmailClick = (e) => {
  //   e.preventDefault();
  //   e.stopPropagation();
  //   console.log("Email clicked");
  // };

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row w-full 3xl:items-center lg:items-stretch gap-6">
        <div className="flex flex-col justify-between lg:w-1/2 w-full">
        <div className="title-content-gap">
          <h2 className="fl1 mb-2">
            Tsecond Leadership
          </h2>
          <h3 className="">
            {" "}
            <span className="fl2 md:w-[90%] w-full">
              Driving Innovation. Shaping the Future.
            </span>
          </h3>
        </div>
          <p className="fl4 leading-relaxed md:w-[90%] w-full">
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
        <div className="relative group lg:w-1/2 w-full">
          <div className="relative w-full aspect-video overflow-hidden rounded-[10px]">
            <Image
              src="/aboutimages/optimise/tsec-our-leaders-web.webp"
              alt="Tsecond leadership team driving innovation and strategy"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={75}
            />
          </div>
        </div>
      </div>

      <section className="w-full md:mt-20 mt-10">
        {/* Grid: 3 columns for Leadership, Business, and Sales */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {teams.map((team, colIdx) => (
            <div key={colIdx} className="space-y-4">
              {/* Column Heading */}
              <h3 className="fl1 title-content-gap mb-6 text-left">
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
                      <div className="relative w-14 h-14 rounded-full overflow-hidden">
                        <Image
                          src={member.avatar}
                          alt={member.name}
                          fill
                          className="object-cover"
                          loading="lazy"
                          quality={75}
                          sizes="56px"
                        />
                      </div>
                    </div>

                    {/* Name & Designation */}
                    <div className="flex-1 min-w-0">
                      <h4 className="fl3 truncate transition-colors">
                        {member.name}
                      </h4>
                      <p className="fl4">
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
