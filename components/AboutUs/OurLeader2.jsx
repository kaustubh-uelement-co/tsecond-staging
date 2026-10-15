import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaUser, FaLinkedin, FaEnvelope } from "react-icons/fa";
import LeadershipModal from "./LeadershipModal";
import { useCountry } from "utils/CountryContext";

// IN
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
  // {
  //   name: "Ramesh Singh",
  //   designation: "Co-Founder and Board member",
  //   departments: ["Leadership", "Business"],
  //   avatar: "/aboutimages/optimise/rameshsingh.webp",
  //   linkedin: "https://www.linkedin.com/in/ramesh-singh-158321/",
  // },
  // {
  //   name: "Jay Chopde",
  //   designation: "Chief Growth Officer and Board member",
  //   departments: ["Leadership", "Business"],
  //   avatar: "/aboutimages/optimise/tsec-team-3-jay.webp",
  //   linkedin: "https://www.linkedin.com/in/jaychopde/",
  // },
  {
    name: "Rajesh Mehta",
    designation: " Chairman & Director (India)",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/rajesh.webp",
    linkedin: "https://www.linkedin.com/in/rajesh-mehta-3950aa32/",
  },
  {
    name: "Ramesh Singh",
    designation: "Co-Founder and Board member",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/rameshsingh.webp",
    linkedin: "https://www.linkedin.com/in/ramesh-singh-158321/",
  },
  {
    name: "Pranav Joshi",
    designation: "Head of Finance & Business Strategy",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/pranavjoshi.webp",
    linkedin: "https://www.linkedin.com/in/capranavjoshi/",
  },
  {
    name: "Bharat Mishra",
    designation: "VP (Operation)",
    departments: ["Business", "Support"],
    avatar: "/aboutimages/optimise/bharatmishra.jpg",
    linkedin: "https://www.linkedin.com/in/bharat-mishra-80b70577/",
  },
  {
    name: "Rishav Bhushan",
    designation: "APJ and Country Head, India",
    departments: ["Leadership", "Business"],
    avatar: "/aboutimages/optimise/rishav-bhushan.jpg",
    linkedin: "https://www.linkedin.com/in/rishav-bhushan-7465379",
  },
  {
    name: "Deep Roy",
    designation: "Sr. Director, Presales, APJ",
    departments: ["Leadership", "Sales"],
    avatar: "/aboutimages/optimise/deep-roy.jpg",
    linkedin: "https://www.linkedin.com/in/roydeep",
  },
  {
    name: "Ishan Kakar",
    designation: "Senior Manager (Govt Programs)",
    departments: ["Sales", "Development"],
    avatar: "/aboutimages/optimise/ish.webp",
    linkedin: "https://www.linkedin.com/in/ishaan-kakar/",
  },
];

const businessTeam_IN = [
  // {
  //   name: "Manavalan Krishnan",
  //   designation: "Co-Founder and CTO",
  //   departments: ["Leadership", "R&D"],
  //   avatar: "/aboutimages/optimise/tsec-team-2-mana.webp",
  //   linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  // },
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
    designation: "VP (Hardware Engineering)",
    departments: ["Business", "Support"],
    avatar: "/aboutimages/optimise/mohanraj.webp",
    linkedin: "https://www.linkedin.com/in/mohan-r-841aa4a/",
  },
];

const salesTeam_IN = [
  // {
  //   name: "Raj Iyer, Ph.D.",
  //   designation: "President (Public Sector USA)",
  //   departments: ["Leadership", "Business"],
  //   avatar: "/aboutimages/optimise/tsec-team-4-raj.webp",
  //   linkedin: "https://www.linkedin.com/in/drrajiyer/",
  // },
  // {
  //   name: "John Williams",
  //   designation: "Director (Government Programs USA)",
  //   departments: ["Leadership", "Sales"],
  //   avatar: "/aboutimages/optimise/tsec-team-5-john.webp",
  //   linkedin: "https://www.linkedin.com/in/john-williams-09a3461/",
  // },
  // {
  //   name: "Jordon Bushong",
  //   designation: "VP (Business Development)",
  //   departments: ["Business and Management"],
  //   avatar: "/aboutimages/optimise/jordan.webp",
  //   linkedin: "https://www.linkedin.com/in/jordan-bushong-b0204590",
  // },
  // {
  //   name: "Jimmy Fusil",
  //   designation: "Strategic Media Consultant",
  //   departments: ["Business and Management"],
  //   avatar: "/aboutimages/optimise/jimmy.webp",
  //   linkedin: "https://www.linkedin.com/in/jimmyfusil",
  // },
  // {
  //   name: "Phil Oatley",
  //   designation: "Strategic Media Consultant",
  //   departments: ["Business and Management"],
  //   avatar: "/aboutimages/optimise/phil.webp",
  //   linkedin: "https://uk.linkedin.com/in/philoatley",
  // },
  // {
  //   name: "John Wrobel",
  //   designation: "CRO (Menlo Security)",
  //   departments: ["Sales", "Revenue"],
  //   avatar: "/aboutimages/optimise/john.webp",
  //   linkedin: "https://www.linkedin.com/in/john-wrobel-6825248/",
  // },
  // {
  //   name: "Vince Pizzica",
  //   designation: "C-Suite Executive and Board Advisor",
  //   departments: ["Sales", "Enterprise"],
  //   avatar: "/aboutimages/optimise/vince.webp",
  //   linkedin: "https://www.linkedin.com/in/vince-pizzica-746874/",
  // },
  // {
  //   name: "Claude Gagnon",
  //   designation: "Advisor and Strategic Consultant (M&E)",
  //   departments: ["Sales", "Regional"],
  //   avatar: "/aboutimages/optimise/claude.webp",
  //   linkedin: "https://www.linkedin.com/in/claude-gagnon-29b6542b/",
  // },
  // {
  //   name: "Jagdish Amin",
  //   designation: "Global Alliances and Partnerships Executive",
  //   departments: ["Sales", "Operations"],
  //   avatar: "/aboutimages/optimise/jagdish.webp",
  //   linkedin: "https://www.linkedin.com/in/jagdish-amin-68a74212/",
  // },
  // {
  //   name: "Jai Shankar",
  //   designation: "Advisory, Advisory Cloud",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/optimise/jai shankar.webp",
  //   linkedin: "https://www.linkedin.com/in/jai-shankar-4b7a235/",
  // },
  // {
  //   name: "Aditi Charnoubi",
  //   designation: "US GTM Advisor",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/optimise/aditi.webp",
  //   linkedin: "https://www.linkedin.com/in/aditicharnoubi/",
  // },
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
    designation: "Chief Growth Officer and Board Member",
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
  // {
  //   name: "Pranav Joshi",
  //   designation: "Head of Finance & Business Strategy",
  //   departments: ["Leadership", "Sales"],
  //   avatar: "/aboutimages/optimise/pranavjoshi.webp",
  //   linkedin: "https://www.linkedin.com/in/capranavjoshi/",
  // },
  // {
  //   name: "Shahid Ansari",
  //   designation: "Chief Business Analyst",
  //   departments: ["Business and Management"],
  //   avatar: "/aboutimages/optimise/shahid-ansari.webp",
  //   linkedin: "https://linkedin.com/in/shahid-ansari-010a48a8",
  // },
  // {
  //   name: "Nikita Pal",
  //   designation: "VP (Sales Operations)",
  //   departments: ["Leadership"],
  //   avatar: "/aboutimages/optimise/shadowman.jpeg",
  //   linkedin: "linkedin.com/in/palnikita",
  // },
  {
    name: "Jordon Bushong",
    designation: "VP (Business Development)",
    departments: ["Leadership", "Business and Management"],
    avatar: "/aboutimages/optimise/jordan.webp",
    linkedin: "https://www.linkedin.com/in/jordan-bushong-b0204590",
  },
  {
    name: "Nicole Sikorski",
    designation: "Federal Marketing Executive",
    departments: ["Leadership", "Business and Management"],
    avatar: "/aboutimages/optimise/nicole.webp",
    linkedin: "https://www.linkedin.com/in/nicole-sikorski-57906aa0",
  },
  // {
  //   name: "Jimmy Fusil",
  //   designation: "Strategic Media Consultant",
  //   departments: ["Business and Management"],
  //   avatar: "/aboutimages/optimise/jimmy.webp",
  //   linkedin: "https://www.linkedin.com/in/jimmyfusil",
  // },
  // {
  //   name: "Phil Oatley",
  //   designation: "Strategic Media Consultant",
  //   departments: ["Business and Management"],
  //   avatar: "/aboutimages/optimise/phil.webp",
  //   linkedin: "https://uk.linkedin.com/in/philoatley",
  // },
];

const businessTeam_US = [
  {
    name: "Manavalan Krishnan",
    designation: "Co-Founder and CTO",
    departments: ["Leadership", "R&D"],
    avatar: "/aboutimages/optimise/tsec-team-2-mana.webp",
    linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  },
  // {
  //   name: "Tomy Cheru",
  //   designation: "VP (Solutions Engineering)",
  //   departments: ["Business", "Marketing"],
  //   avatar: "/aboutimages/optimise/tomy.webp",
  //   linkedin: "https://www.linkedin.com/in/tomyac/?originalSubdomain=in",
  // },
  // {
  //   name: "Varada Kari",
  //   designation: "VP (Software Engineering)",
  //   departments: ["Business", "Operations"],
  //   avatar: "/aboutimages/optimise/varada.webp",
  //   linkedin: "https://www.linkedin.com/in/varada-r-kari-41829517/",
  // },
  // {
  //   name: "Niranjan Patre",
  //   designation: "VP (Cloud Software Engineering)",
  //   departments: ["Business", "Product"],
  //   avatar: "/aboutimages/optimise/niranjan.webp",
  //   linkedin: "https://www.linkedin.com/in/niranjanpneelakanta/",
  // },
  // {
  //   name: "Mohan Raj",
  //   designation: "VP (Hardware Engineering)",
  //   departments: ["Business", "Support"],
  //   avatar: "/aboutimages/optimise/mohanraj.webp",
  //   linkedin: "https://www.linkedin.com/in/mohan-r-841aa4a/",
  // },
];

const salesTeam_US = [
  // {
  //   name: "Rajesh Mehta",
  //   designation: " Chairman & Director (India)",
  //   departments: ["Leadership", "Sales"],
  //   avatar: "/aboutimages/optimise/rajesh.webp",
  //   linkedin: "https://www.linkedin.com/in/rajesh-mehta-3950aa32/",
  // },
  // {
  //   name: "Ishan Kakar",
  //   designation: "Senior Manager (Government Programs)",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/optimise/ish.webp",
  //   linkedin: "https://www.linkedin.com/in/ishaan-kakar/",
  // },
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
  // {
  //   name: "Jagdish Amin",
  //   designation: "Global Alliances and Partnerships Executive",
  //   departments: ["Sales", "Operations"],
  //   avatar: "/aboutimages/optimise/jagdish.webp",
  //   linkedin: "https://www.linkedin.com/in/jagdish-amin-68a74212/",
  // },
  // {
  //   name: "Jai Shankar",
  //   designation: "Advisory, Advisory Cloud",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/optimise/jai shankar.webp",
  //   linkedin: "https://www.linkedin.com/in/jai-shankar-4b7a235/",
  // },

  // {
  //   name: "Aditi Charnoubi",
  //   designation: "US GTM Advisor",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/optimise/aditi.webp",
  //   linkedin: "https://www.linkedin.com/in/aditicharnoubi/",
  // },
  // {
  //   name: "Manpreet Ahluwalia",
  //   designation: "Advisor",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/optimise/manpreet.webp",
  //   linkedin: "https://www.linkedin.com/in/manpreet-ahluwalia-a9a21452",
  // },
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
  // {
  //   name: "Ramesh Singh",
  //   designation: "Co-Founder and Board member",
  //   departments: ["Leadership", "Business"],
  //   avatar: "/aboutimages/optimise/rameshsingh.webp",
  //   linkedin: "https://www.linkedin.com/in/ramesh-singh-158321/",
  // },
  {
    name: "Jay Chopde",
    designation: "Chief Growth Officer and Board Member",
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
  // {
  //   name: "Pranav Joshi",
  //   designation: "Head of Finance & Business Strategy",
  //   departments: ["Leadership", "Sales"],
  //   avatar: "/aboutimages/optimise/pranavjoshi.webp",
  //   linkedin: "https://www.linkedin.com/in/capranavjoshi/",
  // },
  // {
  //   name: "Shahid Ansari",
  //   designation: "Chief Business Analyst",
  //   departments: ["Business and Management"],
  //   avatar: "/aboutimages/optimise/shahid-ansari.webp",
  //   linkedin: "https://linkedin.com/in/shahid-ansari-010a48a8",
  // },
  // {
  //   name: "Nikita Pal",
  //   designation: "VP (Sales Operations)",
  //   departments: ["Leadership"],
  //   avatar: "/aboutimages/optimise/shadowman.jpeg",
  //   linkedin: "linkedin.com/in/palnikita",
  // },
  {
    name: "Jordon Bushong",
    designation: "VP (Business Development)",
    departments: ["Business and Management"],
    avatar: "/aboutimages/optimise/jordan.webp",
    linkedin: "https://www.linkedin.com/in/jordan-bushong-b0204590",
  },
  {
    name: "Nicole Sikorski",
    designation: "Federal Marketing Executive",
    departments: ["Leadership", "Business and Management"],
    avatar: "/aboutimages/optimise/nicole.webp",
    linkedin: "https://www.linkedin.com/in/nicole-sikorski-57906aa0",
  },
  // {
  //   name: "Jimmy Fusil",
  //   designation: "Strategic Media Consultant",
  //   departments: ["Business and Management"],
  //   avatar: "/aboutimages/optimise/jimmy.webp",
  //   linkedin: "https://www.linkedin.com/in/jimmyfusil",
  // },
  // {
  //   name: "Phil Oatley",
  //   designation: "Strategic Media Consultant",
  //   departments: ["Business and Management"],
  //   avatar: "/aboutimages/optimise/phil.webp",
  //   linkedin: "https://uk.linkedin.com/in/philoatley",
  // },
];

const businessTeam_GB = [
  {
    name: "Manavalan Krishnan",
    designation: "Co-Founder and CTO",
    departments: ["Leadership", "R&D"],
    avatar: "/aboutimages/optimise/tsec-team-2-mana.webp",
    linkedin: "https://www.linkedin.com/in/manavalan-krishnan-9a17a26/",
  },
  // {
  //   name: "Tomy Cheru",
  //   designation: "VP (Solutions Engineering)",
  //   departments: ["Business", "Marketing"],
  //   avatar: "/aboutimages/optimise/tomy.webp",
  //   linkedin: "https://www.linkedin.com/in/tomyac/?originalSubdomain=in",
  // },
  // {
  //   name: "Varada Kari",
  //   designation: "VP (Software Engineering)",
  //   departments: ["Business", "Operations"],
  //   avatar: "/aboutimages/optimise/varada.webp",
  //   linkedin: "https://www.linkedin.com/in/varada-r-kari-41829517/",
  // },
  // {
  //   name: "Niranjan Patre",
  //   designation: "VP (Cloud Software Engineering)",
  //   departments: ["Business", "Product"],
  //   avatar: "/aboutimages/optimise/niranjan.webp",
  //   linkedin: "https://www.linkedin.com/in/niranjanpneelakanta/",
  // },
  // {
  //   name: "Mohan Raj",
  //   designation: "VP (Hardware Engineering)",

  //   departments: ["Business", "Support"],
  //   avatar: "/aboutimages/optimise/mohanraj.webp",
  //   linkedin: "https://www.linkedin.com/in/mohan-r-841aa4a/",
  // },
];

const salesTeam_GB = [
  // {
  //   name: "Rajesh Mehta",
  //   designation: " Chairman & Director (India)",
  //   departments: ["Leadership", "Sales"],
  //   avatar: "/aboutimages/optimise/rajesh.webp",
  //   linkedin: "https://www.linkedin.com/in/rajesh-mehta-3950aa32/",
  // },
  // {
  //   name: "Ishan Kakar",
  //   designation: "Senior Manager (Government Programs)",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/optimise/ish.webp",
  //   linkedin: "https://www.linkedin.com/in/ishaan-kakar/",
  // },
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
  // {
  //   name: "Jagdish Amin",
  //   designation: "Global Alliances and Partnerships Executive",
  //   departments: ["Sales", "Operations"],
  //   avatar: "/aboutimages/optimise/jagdish.webp",
  //   linkedin: "https://www.linkedin.com/in/jagdish-amin-68a74212/",
  // },

  // {
  //   name: "Jai Shankar",
  //   designation: "Advisory, Advisory Cloud",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/optimise/jai shankar.webp",
  //   linkedin: "https://www.linkedin.com/in/jai-shankar-4b7a235/",
  // },
  // {
  //   name: "Aditi Charnoubi",
  //   designation: "US GTM Advisor",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/optimise/aditi.webp",
  //   linkedin: "https://www.linkedin.com/in/aditicharnoubi/",
  // },
  // {
  //   name: "Manpreet Ahluwalia",
  //   designation: "Advisor",
  //   departments: ["Sales", "Development"],
  //   avatar: "/aboutimages/optimise/manpreet.webp",
  //   linkedin: "https://www.linkedin.com/in/manpreet-ahluwalia-a9a21452",
  // },
];

export default function OurLeaders() {
  const [teams, setTeams] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { country } = useCountry();

  // Update teams whenever country changes
  useEffect(() => {
    let leadership = leadershipTeam_IN;
    let business = businessTeam_IN;
    let sales = salesTeam_IN;

    if (country === "US") {
      leadership = leadershipTeam_US;
      business = businessTeam_US;
      sales = salesTeam_US;
    }

    if (country === "GB") {
      leadership = leadershipTeam_GB;
      business = businessTeam_GB;
      sales = salesTeam_GB;
    }

    setTeams([
      { title: "Leadership", members: leadership },
      { title: "Technocrats", members: business },
      { title: "Advisors", members: sales },
    ]);
  }, [country]); // Re-run when country changes

  return (
    <div className="w-full ">
      {/* Section Header */}

      <div className="text-center">
        <div className="title-content-gap">
          <h2 className="fl1 mb-2 gradient-text w-fit mx-auto">
            Tsecond Leadership
          </h2>
          <h3>
            <span className="fl2">Driving Innovation. Shaping the Future.</span>
          </h3>
        </div>

        <div className="rounded-[8px] bg-white p-10">
          <p className="fl4 leading-relaxed mx-auto">
            Tsecond’s leadership team combines decades of expertise with a bold
            vision for AI-driven transformation to push boundaries, spark
            collaboration, and deliver resilient solutions at the Edge. Their
            commitment to innovation and excellence drives our mission to
            empower industries worldwide.
          </p>

          <div className="flex w-full justify-center mt-6">
            <button onClick={() => setIsModalOpen(true)} className="card-btn">
              See Our Leadership
            </button>
          </div>
        </div>
      </div>

      {/* Leadership Modal */}
      <LeadershipModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        teams={teams}
        country={country}
      />
    </div>
  );
}
