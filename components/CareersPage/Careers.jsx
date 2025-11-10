"use client";

import React, { useState, useMemo, useEffect } from "react";
import Select from "react-select";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import ReactPaginate from "react-paginate";
import {
  FaArrowRight,
  FaBriefcase,
  FaLocationDot,
  FaUser,
} from "react-icons/fa6";

const jobsData = [
  {
    title: "Federal Account Executive",
    location: "Washington, D.C. Metro Area (Hybrid)",
    sitting: "office",
    country: "USA",
    experience: "7+ Years",
    jobType: "Full Time",
    reporting: "President – Global Public Sector Markets",

    summary: `As a <strong>Federal Account Executive</strong>, you will play a pivotal role in expanding Tsecond’s presence in the U.S. Federal Government Sector. 
This high-impact, client-facing position is ideal for an experienced professional with strong federal contacts, deep knowledge of public sector procurement, 
and a proven track record of selling advanced technology solutions to government agencies.`,

    responsibilities: [
      "Develop and execute strategic account plans to grow Tsecond’s federal business footprint.",
      "Build and manage relationships with senior decision-makers across U.S. federal agencies (e.g., DoD, DHS, DOE, GSA, etc.).",
      "Drive the entire sales lifecycle: prospecting, opportunity development, RFP/RFQ responses, pricing, negotiation, and closure.",
      "Collaborate with technical pre-sales teams, solution architects, and delivery teams to craft tailored proposals.",
      "Represent Tsecond at industry events, government briefings, and conferences.",
      "Track and report sales performance, pipeline metrics, and forecasting data to senior leadership.",
      "Work closely with marketing to refine positioning, messaging, and campaign targeting specific to the public sector.",
      "Navigate complex government contracting vehicles including GWACs, BPAs, and IDIQs.",
      "Stay up to date on government policy, compliance requirements, and cybersecurity regulations (e.g., FedRAMP, NIST, CMMC).",
    ],

    requiredSkills: [
      "Minimum <strong>7+ years</strong> of experience selling technology solutions to U.S. federal government agencies.",
      "Strong network and demonstrated success working with key decision-makers in federal agencies and SI partners.",
      "Proven expertise in <strong>enterprise software</strong>, <strong>data management</strong>, <strong>cybersecurity</strong>, <strong>cloud</strong>, or <strong>edge computing</strong> solutions.",
      "Experience with government procurement processes and contract vehicles.",
      "Strong presentation, communication, and negotiation skills.",
      "Ability to manage long sales cycles and complex stakeholder environments.",
      "Bachelor’s degree in business, engineering, public policy, or a related field.",
    ],

    preferredSkills: [
      "Master’s degree or MBA preferred.",
      "Experience working with defense and intelligence agencies a plus.",
      "Familiarity with ZOHO CRM platforms.",
      "Security Clearance (Active or previous) is a strong plus.",
    ],

    whyJoin: [
      "Contribute to cutting-edge innovation in <strong>data</strong>, <strong>AI</strong>, and <strong>national security tech</strong>.",
      "Enjoy a fast-paced, entrepreneurial culture with global opportunities for growth.",
      "Competitive compensation, performance bonuses, and career development support.",
    ],
  },
  {
    title: "Federal Marketing Lead",
    location: "Washington, D.C. Metro Area (Hybrid)",
    sitting: "Office",
    country: "USA",
    experience: "7+ years",
    jobType: "Full Time",
    reporting: "President – Global Public Sector Markets",

    summary: `We are seeking a <strong>Federal Marketing Lead</strong> to drive strategic, high-impact marketing initiatives targeted at U.S. federal government clients. This role will focus on brand positioning, demand generation, and thought leadership that resonates with federal agencies, partners, and influencers in the public sector space.
This role is perfect for someone who understands federal government audiences, procurement cycles, policy influences, and the nuances of public sector messaging.`,

    responsibilities: [
      "Develop and execute an integrated federal marketing strategy aligned with sales and business goals.",
      "Build and manage campaigns that target federal government decision-makers across agencies such as DoD, DHS, DOE, and civilian agencies.",
      "Lead content development (white papers, webinars, blogs, case studies) tailored to federal mission requirements and compliance standards.",
      "Coordinate with the sales team to support account-based marketing (ABM) and influence deals through tailored messaging and collateral.",
      "Plan and execute participation in key industry events, federal tech expos, and trade shows.",
      "Establish and grow relationships with federal IT media, analysts, and public sector influencers.",
      "Maintain brand consistency across all federal-facing communications.",
      "Track and report on campaign performance and marketing ROI to leadership.",
      "Manage vendor relationships for PR, digital, and event execution where applicable.",
      "Stay current on public sector trends, policy shifts, and government priorities to ensure message alignment.",
    ],

    requiredSkills: [
      "<strong> 7+ years</strong> of experience in B2G (business-to-government) marketing, preferably in enterprise technology, cybersecurity, or cloud/data platforms.",
      "Strong understanding of U.S. federal procurement lifecycle, decision-making processes, and agency mission priorities.",
      "Proven success in executing content-led campaigns and event strategies targeted at public sector stakeholders.",
      "Excellent written and verbal communication skills with experience creating tailored messaging for CXOs, IT buyers, and influencers.",
      "Experience collaborating with sales, product, and executive leadership teams.",
      "Familiarity with platforms like Salesforce, HubSpot, Marketo, or similar.",
      "Bachelor’s degree in marketing, public policy, communications, or a related field.",
    ],

    preferredSkills: [
      "Master's degree or MBA preferred.",
      "Experience working with defense or intelligence agencies a plus.",
      "Existing relationships with federal marketing associations, media outlets, or analyst firms (e.g., GovExec, FCW, etc.).",
      "Previous experience marketing FedRAMP or NIST-compliant solutions is highly desirable.",
    ],

    whyJoin: [
      "Shape the narrative for cutting-edge technologies in one of the most important sectors—federal government.",
      "Be part of a high-growth, global company with deep technical expertise and startup energy.",
      "Competitive salary, performance bonuses, and long-term growth opportunities.",
    ],
  },
  {
    title: "AI/ML Software Engineer",
    location: "Bangalore, India (Work from Office)",
    sitting: "office",
    country: "India",
    experience: "3–5 Years",
    jobType: "Full Time",
    reporting: "AI Engineering Lead",

    summary: `We are seeking a skilled and motivated <strong>AI/ML Software Engineer</strong> with <strong>3–5+ years</strong> of experience to join our dynamic team in <strong>Bangalore</strong>. 
This role requires strong expertise in <strong>Computer Vision (CV)</strong>, <strong>Natural Language Processing (NLP)</strong>, 
<strong>Optical Character Recognition (OCR)</strong>, <strong>Large Language Models (LLMs)</strong>,and
system-level programming across both <strong>hardware and software platforms</strong>.
You will work on real-world data, deploying AI models to edge environments, and integrating them with 
high-performance systems such as storage, servers, and embedded platforms.<br/>
<br/>This is a <strong>full-time, work-from-office</strong> opportunity.`,

    responsibilities: [
      "Design, build, and deploy ML pipelines for <strong>CV, OCR, NLP<strong/>, and <strong>LLM-based<strong/> applications.",
      "Optimize AI models for deployment on resource-constrained hardware and edge devices.",
      "Develop and integrate system-level software using <strong>Python<strong/> or <strong>C++<strong/>.",
      "Collaborate with system architects to optimize performance across OS, drivers, and storage platforms.",
      "Interface with hardware, storage, and server infrastructure to create tightly coupled AI systems.",
      "Conduct performance benchmarking and real-time optimization for AI-based workflows.",
      "Contribute to software architecture, unit testing, and code reviews in an agile environment.",
      "Collaborate with cross-functional teams across India and US-based leadership.",
    ],

    requiredSkills: [
      "<strong>3–5 years</strong> of hands-on experience in AI/ML engineering.",
      "Proficiency in <strong>Python</strong>, <strong>C++</strong>, and ML libraries like <strong>TensorFlow</strong>, <strong>PyTorch</strong>, and <strong>OpenCV</strong>.",
      "Strong background in <strong>computer vision</strong>, <strong>image processing</strong>, <strong>OCR</strong>, <strong>NLP</strong>, and <strong>LLM/SLM systems</strong>.",
      "Familiarity with <strong>edge inference</strong>, <strong>model compression</strong>, and <strong>hardware-aware optimization</strong>.",
      "Model lifecycle – calibration, finetuning, serving etc.",
      "Understanding of OS-level programming (<strong>Linux</strong>) and interaction with low-level system components.",
      "Ability to work in a fast-paced, product-driven R&D environment.",
      "Bachelor's degree in Computer Science, Electrical Engineering, or a related field.",
    ],

    preferredSkills: [
      "Exposure to <strong>GPU/TPU optimization</strong>, <strong>CUDA</strong>, or <strong>parallel computing</strong>.",
      "Experience working with <strong>custom hardware</strong>, <strong>storage platforms</strong>, or <strong>embedded systems</strong>.",
      "Familiarity with <strong>data acquisition</strong> and <strong>transfer protocols</strong> for high-throughput systems.",
      "Master's degree or higher is a plus.",
    ],

    whyJoin: [
      "Work on cutting-edge <strong>AI systems</strong> at the <strong>intersection of software, data, and hardware<strong/>.",
      "Join a globally distributed but tightly integrated team of engineers and technologists.",
      "Contribute to <strong>deep-tech solutions</strong> that solve real-world, high-impact problems.",
      "Be part of a fast-scaling product company backed by strong leadership and R&D culture.",
      "Competitive salary, skill-based growth path, and long-term leadership opportunities.",
    ],
  },
  {
    title: "Executive Assistant to CEO",
    location: "Bangalore, India (Work From Office)",
    sitting: "office",
    country: "India",
    experience: "3–6 Years",
    jobType: "Full-Time",
    reporting: "CEO",

    summary: `

We are seeking a highly organized and proactive <strong>Executive Assistant</strong> to support <strong>CEO, Tsecond</strong>. This role will be based out of our <strong>Bangalore office (work from office)</strong> and will combine <strong>executive assistance, project coordination, and internal communication responsibilities</strong>.
<br/><br/>
The ideal candidate should have strong organizational skills, attention to detail, and the ability to manage multiple priorities while maintaining confidentiality and professionalism.`,

    responsibilities: [
      `<strong>Executive Support</strong>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li>Manage the CEO's calendar, schedule, and travel logistics.</li>
          <li>Prepare reports, presentations, and briefs for leadership meetings.</li>
          <li>Handle day-to-day administrative support including documentation and correspondence.</li>
          <li>Ensure timely follow-ups on action items and deliverables.</li>
        </ul>`,
      `<strong>Project Coordination</strong>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li>Assist in monitoring and coordinating ongoing projects across teams.</li>
          <li>Track milestones, deliverables, and deadlines to ensure timely execution.</li>
          <li>Prepare project updates and summaries for leadership review.</li>
          <li>Act as the bridge between the CEO and internal/external stakeholders for project-related communication.</li>
        </ul>`,
      `<strong>Team Communication & Collaboration</strong>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li>Draft and circulate internal communications on behalf of the CEO.</li>
          <li>Organize team meetings, prepare agendas, and document minutes.</li>
          <li>Facilitate smooth information flow between leadership and team members.</li>
          <li>Support cross-functional coordination between India and US teams.</li>
        </ul>`,
      `<strong>Stakeholder & External Relations</strong>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li>Liaise with external stakeholders, clients, and partners on behalf of the CEO.</li>
          <li>Organize and coordinate external meetings, briefings, and presentations.</li>
          <li>Assist in preparing talking points and background material for conferences or client interactions.</li>
        </ul>`,
      `<strong>Operational & Administrative Support</strong>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li>Oversee office-level coordination for CEO-related activities.</li>
          <li>Support recruitment processes by coordinating with HR on leadership hiring.</li>
          <li>Assist in preparing budgets, expense tracking, and approvals for CEO office.</li>
          <li>Support event planning for leadership offsites, board meetings, and key corporate events.</li>
        </ul>`,
    ],

    requiredSkills: [
      "<strong>Experience:</strong> 3–6 years as an Executive Assistant, Project Coordinator, or similar role.",
      "Strong organizational and time-management skills with the ability to multitask effectively.",
      "Excellent written and verbal communication skills.",
      "Proficiency in <strong>MS Office Suite, Google Workspace, and communication/collaboration tools (Slack, Zoom, etc.)</strong>.",
      "Ability to handle confidential information with discretion.",
      "Prior experience working with technology or startup companies is a plus.",
    ],

    whyJoin: [
      "Work directly with the <strong>CEO of a global tech company</strong>.",
      "Gain exposure to <strong>strategic projects, leadership decision-making, and global operations</strong>.",
      "Collaborative work culture with opportunities for career growth.",
      "Competitive compensation and benefits package.",
    ],
  },
  {
    title: "Finance Executive",
    location: "Bangalore, India (Work From Office)",
    sitting: "office",
    country: "India",
    experience: "3–5 years",
    jobType: "Full-Time",
    reporting: "Chief Financial Officer (CFO)",

    summary: `
We are seeking a detail-oriented and proactive <strong>Finance Executive</strong> to manage day-to-day financial operations while also contributing to <strong>strategic financial planning and investor reporting</strong>. The ideal candidate will have experience working in <strong>startups that have raised external funding</strong> and should be capable of handling <strong>funding utilization, compliance, and financial modeling</strong> to support business growth.`,

    responsibilities: [
      `<strong>Finance Operations</strong>
    <ul class="list-disc pl-5 mt-2 space-y-1">
    <li>Manage daily accounting, bookkeeping, accounts payable/receivable, and reconciliations.</li>
    <li>Ensure compliance with statutory regulations (GST, TDS, Income Tax, ROC filings).</li>
    <li>Coordinate with auditors, tax advisors, and external consultants.</li>
    <li>Prepare payroll, vendor payments, and expense management.</li>
    <li>Maintain accurate financial records and support management reporting.</li>
    </ul>`,
      `<strong>Financial Planning & Analysis</strong>
    <ul class="list-disc pl-5 mt-2 space-y-1">
    <li>Prepare monthly MIS, dashboards, and financial reports for leadership review.</li>
    <li>Develop budgets, forecasts, and variance analysis to support decision-making.</li>
    <li>Monitor cash flows and working capital requirements.</li>
    <li>Support cost optimization and resource allocation decisions.</li>
    </ul>`,
      `<strong>Startup-Focused Support</strong>
    <ul class="list-disc pl-5 mt-2 space-y-1">
    <li>Assist in preparing <strong>financial models, pitch decks, and investor presentations</strong>.</li>
    <li>Maintain investor reporting packs and assist during <strong>due diligence processes</strong>.</li>
    <li>Implement financial processes and controls suited to a <strong>scaling startup environment</strong>.</li>
    <li>Track and report <strong>fund utilization and burn rate</strong> to management and investors.</li>
    </ul>`,
    ],

    requiredSkills: [
      "<strong>Education:</strong> Chartered Accountant (CA), MBA (Finance), or equivalent qualification.",
      "<strong>Experience: 3–5 years</strong> of finance experience, preferably in <strong>startups or high-growth tech companies</strong>.",
      "Proven experience in <strong>fundraising support, investor reporting, and financial modeling</strong>.",
      "Strong knowledge of <strong>Indian compliance and global reporting standards</strong>.",
      "Hands-on expertise with <strong>accounting software, ERP systems, and Excel financial modeling</strong>.",
      "Excellent analytical, communication, and stakeholder management skills.",
      "Ability to work independently, handle multiple priorities, and act as a <strong>strategic partner to leadership</strong>.",
    ],

    whyJoin: [
      "Be part of the <strong>financial backbone</strong> of a global technology company.",
      "Work directly with <strong>leadership and investors</strong> on high-impact initiatives.",
      "Gain exposure to both <strong>operational finance</strong> and <strong>strategic financial planning</strong>.",
      "Collaborative work culture with <strong>career growth opportunities</strong>.",
    ],
  },
  {
    title: "Mechanical Design Engineer – Enclosure Systems",
    location: "Bangalore, India",
    sitting: "office",
    country: "India",
    experience: "8+ Years",
    jobType: "Full-Time",
    reporting: "Engineering Leadership Team",

    summary: `We are looking for a highly skilled <strong>Mechanical Design Engineer</strong> with strong experience in <strong>electronic enclosure design and small form factor (SFF) systems</strong>. The ideal candidate will be responsible for developing enclosure solutions for Tsecond's hardware products, collaborating closely with electrical and manufacturing teams to create world-class, production-ready designs.`,

    responsibilities: [
      `<strong>Mechanical Design & Development</strong>
      <ul class="list-disc pl-5 mt-2 space-y-1">
      <li>Lead the <strong>mechanical design and development</strong> of enclosure systems for electronic devices.</li>
      <li>Work collaboratively with the <strong>electrical design team</strong> to align mechanical and electrical requirements.</li>
      <li>Ideate, design, and execute <strong>small form factor (SFF)</strong> enclosure systems and packaging solutions.</li>
      <li>Develop detailed <strong>3D models, 2D drawings, and manufacturing artifacts</strong> including DXF, EMN/EMP files, and assembly drawings.</li>
      </ul>`,
      `<strong>Design Analysis & Optimization</strong>
      <ul class="list-disc pl-5 mt-2 space-y-1">
      <li>Perform <strong>DFT (Design for Testing) and DFM (Design for Manufacturing)</strong> analysis for optimized production readiness.</li>
      <li>Conduct <strong>thermal and CFD simulations</strong> to ensure optimal heat dissipation and airflow performance.</li>
      <li>Carry out <strong>interference and tolerance analysis</strong> for enclosure sub-assemblies.</li>
      <li>Plan, test, and refine designs through <strong>CAD, CAM, and simulation tools</strong>.</li>
      </ul>`,
      `<strong>Manufacturing & Quality Assurance</strong>
      <ul class="list-disc pl-5 mt-2 space-y-1">
      <li>Maintain compliance with <strong>engineering standards and best practices</strong> in design and documentation.</li>
      <li>Support <strong>fabrication, prototyping, and local vendor coordination</strong> during the manufacturing stage.</li>
      <li>Ensure all design deliverables meet Tsecond's performance, safety, and quality standards.</li>
      </ul>`,
    ],

    requiredSkills: [
      "Proven expertise in <strong>mechanical enclosure and small form factor design</strong> for electronic systems.",
      "Strong knowledge of <strong>sheet metal fabrication, machined enclosures, fixture assemblies, and thermal management systems</strong>.",
      "Hands-on experience with <strong>SolidWorks or equivalent 3D CAD tools</strong> for modeling, assembly, and simulation.",
      "Working knowledge of <strong>thermal and CFD analysis tools</strong>.",
      "Excellent understanding of <strong>mechanical engineering principles, materials selection, and industry drawing standards</strong>.",
      "Strong analytical skills with the ability to test and validate design hypotheses through simulation.",
      "Self-driven and proactive in design ideation and problem-solving.",
    ],

    preferredSkills: [
      "Bachelor's or Master's degree in <strong>Mechanical Engineering, Industrial Design,</strong> or a related field.",
      "8+ years of hands-on experience in <strong>mechanical design and enclosure system engineering</strong>.",
      "Experience working with <strong>conduction and forced-air cooling systems</strong>.",
      "Prior experience in <strong>electronic device packaging and product development environments</strong>.",
    ],

    whyJoin: [
      "At Tsecond, you'll be part of a multidisciplinary team building advanced <strong>AI, storage, and edge computing</strong> technologies used by some of the world's most demanding industries. We value <strong>innovation, ownership, and precision engineering</strong>, giving you the space to create designs that define the future of data infrastructure.",
    ],
  },
  {
    title: "PCB Design Engineer",
    location: "Bangalore, India",
    sitting: "office",
    country: "India",
    experience: "8+ Years",
    jobType: "Full-Time",
    reporting: "Hardware Design Lead",

    summary: `We are seeking an experienced <strong>PCB Design Engineer</strong> to join our hardware engineering team. The ideal candidate will be responsible for translating complex electrical schematics into optimized PCB layouts for high-speed, high-density electronic systems. You will collaborate closely with electrical, mechanical, and manufacturing teams to develop reliable and manufacturable printed circuit boards for Tsecond's cutting-edge data and AI hardware products.`,

    responsibilities: [
      "Design and develop <strong>multi-layer, high-speed PCBs</strong> for storage, server, and AI systems.",
      "Work closely with electrical and mechanical engineers to ensure <strong>design-for-manufacturing (DFM) and design-for-test (DFT)</strong> compliance.",
      "Generate and validate <strong>schematics, footprints, and PCB libraries</strong> according to design standards.",
      "Perform <strong>signal integrity (SI) and power integrity (PI)</strong> analysis to ensure performance and reliability.",
      "Optimize PCB layouts for <strong>thermal, EMI/EMC, and mechanical constraints</strong>.",
      "Create and manage <strong>design documentation</strong>, including Gerber files, assembly drawings, and fabrication notes.",
      "Conduct <strong>design reviews</strong> with cross-functional teams and implement feedback for continuous improvement.",
      "Collaborate with manufacturing and suppliers for <strong>prototype builds and fabrication support</strong>.",
      "Stay updated on new PCB materials, design techniques, and industry standards.",
    ],

    requiredSkills: [
      "Proven experience in <strong>PCB design and layout</strong> for complex electronic systems (preferably in data storage, embedded, or AI hardware).",
      "Hands-on expertise with <strong>Altium Designer, Cadence Allegro/OrCAD,</strong> or similar EDA tools.",
      "Strong understanding of <strong>high-speed design principles, impedance control, and signal routing</strong>.",
      "Knowledge of <strong>thermal management, grounding, and shielding techniques</strong> for EMI/EMC compliance.",
      "Familiarity with <strong>HDI, flex, and rigid-flex</strong> board design.",
      "Proficient in creating <strong>fabrication (FAB) and assembly (ASM)</strong> documentation.",
      "Experience with <strong>schematic capture, component library management, and BOM control</strong>.",
      "Excellent understanding of <strong>PCB manufacturing processes</strong> and materials.",
      "Strong analytical and troubleshooting skills.",
    ],

    preferredSkills: [
      "Bachelor's or Master's degree in <strong>Electronics Engineering, Electrical Engineering,</strong> or a related field.",
      "5+ years of hands-on experience in <strong>PCB design and layout</strong>.",
      "Exposure to <strong>server, data center, or embedded hardware product development</strong>.",
      "Experience in <strong>simulation and analysis tools</strong> (e.g., <strong>HyperLynx, Ansys Slwave</strong>, etc.) is a plus.",
      "Understanding of <strong>IPC standards</strong> (<strong>IPC-2221, IPC-7351, IPC-6012</strong>).",
    ],

    whyJoin: [
      "At Tsecond, you will work on next-generation <strong>AI and edge computing hardware</strong> designed for the most demanding environments. You'll collaborate with world-class engineers in a fast-paced, innovation-driven culture that values <strong>creativity, precision, and excellence</strong>.",
      "We offer a platform where your designs directly impact how data is stored, processed, and utilized across industries.",
    ],
  },
  {
    title: "Python Developer – Automation & Tooling",
    location: "Bangalore, India (Work from Office)",
    sitting: "office",
    country: "India",
    experience: "3+ Years",
    jobType: "Full-Time",
    reporting: "Lead – Software Automation",

    summary: `We are looking for an <strong>Automation-focused Python Developer</strong> to design and implement software automation solutions for hardware validation, system testing, diagnostics, and CI/CD processes.`,

    responsibilities: [
      "Develop Python-based automation scripts, test frameworks, and toolkits.",
      "Automate data pipelines, system diagnostics, storage validation, and test setups.",
      "Collaborate with QA and hardware teams to simulate real-world scenarios.",
      "Build command-line tools and dashboards for system health monitoring.",
      "Optimize and maintain Jenkins/GitLab CI/CD integrations.",
    ],

    requiredSkills: [
      "3+ years of Python development experience in <strong>automation or DevOps</strong>.",
      "Hands-on experience with <strong>Pytest</strong>, scripting, and API integration.",
      "Solid understanding of <strong>Linux shell</strong>, cron jobs, and monitoring tools.",
      "Familiarity with <strong>Jenkins, GitLab</strong>, or other CI/CD platforms.",
      "Exposure to working with storage, server, or hardware systems.",
    ],

    preferredSkills: [
      "Experience in test automation for <strong>embedded</strong> or edge platforms.",
      "Understanding of system logs, metrics, and performance tuning.",
      "Exposure to <strong>YAML</strong>, <strong>Docker</strong>, or infrastructure-as-code tools.",
    ],

    whyJoin: [
      "Build real-world automation for deep-tech hardware and AI platforms.",
      "Be a key contributor in the product QA + release lifecycle.",
      "Join a fast-growing company with strong technical leadership.",
    ],
  },
  {
    title: "Sales Enablement Lead",
    location: "Bangalore, India (Work from Office)",
    sitting: "Office",
    country: "India",
    experience: "3–5 Years",
    jobType: "Full Time",
    reporting: "Sales Director",

    summary: `We are looking for an experienced <strong>Sales Enablement Lead</strong> who will play a key role in empowering our sales teams to succeed in storage and Government sectors. This role involves creating effective enablement strategies, training programs, and sales tools while working closely with sales, marketing, and product teams to ensure consistent messaging and successful customer engagement.`,

    responsibilities: [
      `<strong>Sales Enablement Strategy</strong>
      <ul class="list-disc pl-5 mt-2 space-y-1">
        <li>Build and execute enablement programs tailored to the storage and defence/Government customer base.</li>
        <li>Develop playbooks, frameworks, and structured approaches for enterprise and defence/Government solution selling.</li>
      </ul>`,
      `<strong>Content & Collateral</strong>
      <ul class="list-disc pl-5 mt-2 space-y-1">
        <li>Create impactful sales collateral: presentations, proposals, case studies, and battle cards.</li>
        <li>Ensure all content reflects Tsecond’s positioning and meets Government sector compliance requirements.</li>
      </ul>`,
      `<strong>Training & Development</strong>
      <ul class="list-disc pl-5 mt-2 space-y-1">
        <li>Lead onboarding, training, and certification programs for sales teams.</li>
        <li>Conduct regular workshops to enhance solution selling skills and product knowledge.</li>
      </ul>`,
      `<strong>Sales Tools & Systems</strong>
      <ul class="list-disc pl-5 mt-2 space-y-1">
        <li>Manage CRM dashboards, reporting frameworks, and sales analytics.</li>
        <li>Implement best practices for using tools that drive sales productivity.</li>
      </ul>`,
      `<strong>Cross-Functional Collaboration</strong>
      <ul class="list-disc pl-5 mt-2 space-y-1">
        <li>Work with Product and Marketing to translate complex technical features into customer-focused value propositions.</li>
        <li>Collaborate with Engineering and Pre-Sales to address customer-specific Government/enterprise requirements.</li>
      </ul>`,
    ],

    requiredSkills: [
      "Experience: <strong>3–5 years</strong> in Sales Enablement, Pre-Sales, or Solution Sales within <strong>Storage</strong>, <strong>Data Infrastructure</strong>, <strong>Big Data/AI</strong>, or <strong>Defence/Government IT</strong> sectors.",
      "Strong knowledge of <strong>storage systems</strong>, <strong>enterprise servers</strong>, and <strong>Government procurement</strong> processes.",
      "Proven track record in developing sales enablement programs and driving adoption.",
      "Excellent communication, presentation, and storytelling skills at CXO level.",
      "Experience with CRM tools, analytics platforms, and enablement frameworks.",
    ],

    whyJoin: [
      "Be part of a fast-growing global organization at the forefront of <strong>storage</strong> and <strong>defence</strong> solutions.",
      "Opportunity to work with cutting-edge technologies in <strong>AI</strong>, <strong>big data</strong>, and <strong>mission-critical infrastructure</strong>.",
      "Exposure to global clients and Government organizations.",
      "Strong culture of innovation, collaboration, and growth across the Tsecond Group (<strong>India</strong>, <strong>US</strong>, and global).",
    ],
  },
  {
    title: "Solution Engineer – Pre-Sales (Server/Storage & AI Solutions)",
    location: "Bangalore, India (Work from Office + Frequent Travel)",
    sitting: "office",
    country: "India",
    experience: "10+ Years",
    jobType: "Full-Time",
    reporting: "Director – Strategic Solutions Engineering",

    summary: `We are seeking a dynamic and technically strong <strong>Solution Engineer (Pre-Sales)</strong> who can act as a bridge between our product, engineering, and customer teams. This role is critical to articulating the technical value of our solutions—including <strong>servers, storage platforms, operating systems, and AI/Big Data workflows</strong>—to prospective customers. 
    <br/><br/>
    This role involves <strong>extensive travel across India</strong> and occasionally to international locations, supporting product demos, proof-of-concepts, and solution architecture.`,

    responsibilities: [
      "Collaborate with the sales team to understand client needs and craft tailored technical solutions.",
      "Deliver product presentations, whiteboarding sessions, and live demonstrations to enterprise and government clients.",
      "Conduct <strong>pre-sales architecture design</strong> for <strong>server/storage systems</strong>, <strong>AI/ML pipelines</strong>, and <strong>edge deployments</strong>.",
      "Lead proof-of-concept deployments and technical workshops at customer sites.",
      "Provide technical responses to RFPs, RFIs, and security/compliance documentation.",
      "Assist customers with integration planning, including OS, containerization, and workload compatibility.",
      "Maintain feedback loops with product and engineering teams for customer needs and solution improvements.",
      "Stay updated on <strong>industry trends</strong>, competitive landscape, and emerging technologies in Big Data and AI infrastructure.",
    ],

    requiredSkills: [
      "10+ years of experience in <strong>pre-sales engineering, solution architecture, or technical consulting</strong>.",
      "Hands-on knowledge of <strong>enterprise servers</strong>, <strong>RAID/NAS/SAN</strong>, or custom storage appliances.",
      "Strong understanding of <strong>AI/ML pipelines</strong>, <strong>Big Data workflows</strong>, and <strong>GPU-based systems</strong>.",
      "Experience working with OS platforms: <strong>Linux, Ubuntu, CentOS, and Windows Server</strong>.",
      "Familiarity with virtualization, containers (<strong>Docker</strong>, <strong>Kubernetes</strong>), and orchestration tools.",
      "Strong communication, client-facing, and presentation skills.",
      "Willingness and ability to travel extensively (up to 40–50%).",
    ],

    preferredSkills: [
      "Prior experience supporting <strong>GovTech</strong>, <strong>defense</strong>, or <strong>enterprise IT infrastructure</strong> clients.",
      "Knowledge of data compliance and security standards (e.g., <strong>NIST</strong>, <strong>ISO</strong>, <strong>FIPS</strong>).",
      "Certifications in cloud platforms (<strong>AWS</strong>, <strong>Azure</strong>), Linux, or enterprise storage.",
      "Experience working in high-growth startups or cross-functional technology teams.",
    ],

    whyJoin: [
      "Be at the forefront of next-gen data and AI infrastructure solutions.",
      "Work directly with strategic customers solving real-world performance challenges.",
      "Travel across regions and represent a globally growing brand.",
      "Competitive salary, performance-based bonuses, and long-term career growth.",
    ],
  },
  {
    title: "Tech Intern – Storage Development",
    location: "Bangalore, India (Work from Office)",
    sitting: "Office",
    country: "India",
    experience: "0–1 Year",
    jobType: "Internship",
    reporting: "Engineering Team Lead",

    summary: `We are seeking a <strong>Storage Development Engineer Intern</strong> for our revolutionary platform <strong>Bryck</strong>. The intern will be responsible for designing, implementing, testing, and deploying software on the Bryck platform. They will also work on performance analysis and troubleshooting, data recovery strategies, and backup measures. A bachelor’s degree in Computer Science, Electronics, or Electrical Engineering is preferred. Experience or knowledge about data storage applications and cloud-based systems is also desirable.`,

    responsibilities: [
      "Understand the overall concept of the company/product, including brand, customer, product goals, and other aspects of service.",
      "Rotate through various divisions of responsibility and provide ideas to grow and improve the business.",
      "Accept designated, business-focused projects to research, propose ideas and solutions, and present final outcomes during the internship.",
      "Provide suggestions to management for improving customer service and internal processes.",
      "Learn and become proficient in internal software systems.",
      "Work collaboratively with QA, Systemic Test Engineering, and other dependent teams to deliver solutions, understand customer use cases, and integrate their feedback.",
      "Work independently with minimal supervision while contributing effectively within team-based environments.",
    ],

    requiredSkills: [
      "Bachelor’s degree in <strong>Computer Science</strong> or a relevant computer science discipline.",
      "Experience with high-level programming languages such as <strong>C</strong>, <strong>C++</strong>, and <strong>Python</strong>.",
      "Strong technical and problem-solving skills.",
      "Experience in <strong>Algorithms</strong> and <strong>Data Structures/File Structures</strong>.",
      "Excellent verbal and written communication skills for articulating and influencing design and solution discussions.",
      "Knowledge of <strong>storage hardware architectures</strong> and <strong>high-level programming languages</strong>.",
      "Familiarity with <strong>distributed system environments</strong>.",
      "Ability to stay up-to-date on new technologies and apply modern solutions.",
    ],

    preferredSkills: [
      "Scripting experience with <strong>Python</strong> or <strong>Bash</strong>.",
      "Experience with <strong>machine learning</strong> or <strong>data mining</strong>.",
      "Understanding of <strong>object-oriented programming</strong> concepts and proficiency in <strong>C/C++</strong>.",
    ],

    whyJoin: [
      "Gain hands-on experience with <strong>AI</strong>, <strong>storage</strong>, and <strong>edge computing</strong> systems.",
      "Learn directly from experienced engineers working on high-performance data platforms.",
      "Opportunity for a pre-placement offer based on performance and contribution.",
    ],
  },
  {
    title: "Sales Manager – Enterprise Sales",
    location: "Bangalore, India (Work From Office + Client Travel)",
    sitting: "office",
    country: "India",
    experience: "6–10 Years",
    jobType: "Full-Time",
    reporting: "Director – Sales, Tsecond India",

    summary: `We are seeking a dynamic <strong>Sales Manager (Enterprise Sales)</strong> to expand Tsecond's footprint in the <strong>enterprise and commercial sector</strong>. This role focuses on driving adoption of <strong>storage, server, and big data/AI infrastructure solutions</strong> across enterprises, with responsibility for <strong>end-to-end sales cycle management</strong>.`,

    responsibilities: [
      "Build and execute sales strategies to win <strong>enterprise storage and infrastructure deals</strong>.",
      "Develop relationships with CXOs, IT Heads, and Infrastructure leaders across industries.",
      "Identify and convert opportunities in <strong>data centers, BFSI, healthcare, manufacturing, and technology enterprises</strong>.",
      "Collaborate with solution engineers to design and present customer-centric proposals.",
      "Drive revenue targets through effective <strong>pipeline management and account expansion</strong>.",
      "Establish and grow <strong>channel partnerships and alliances</strong> to accelerate sales reach.",
      "Provide leadership with regular reports on pipeline, forecasts, and competitive activity.",
    ],

    requiredSkills: [
      "<strong>6–10 years of enterprise IT infrastructure or storage/server sales experience</strong>.",
      "Proven track record of meeting/exceeding revenue targets.",
      "Strong knowledge of <strong>storage (SAN, NAS, NVMe), server infrastructure, and enterprise IT ecosystems</strong>.",
      "Excellent client engagement, relationship management, and negotiation skills.",
      "Bachelor's degree in Engineering, IT, or Business; <strong>MBA preferred</strong>.",
    ],

    whyJoin: [
      "Be part of a <strong>fast-scaling technology company</strong> revolutionizing <strong>enterprise storage and AI infrastructure</strong>.",
      "Opportunity to sell <strong>high-value, differentiated solutions</strong> to top-tier enterprises.",
      "Exposure to <strong>global clients and advanced technologies</strong>.",
      "Strong career growth path with performance-linked rewards.",
    ],
  },
  {
    title: "Sales Manager – Government & Defence Sales",
    location: "Bangalore, India (Work From Office + Frequent Travel)",
    sitting: "office",
    country: "India",
    experience: "6–12 Years",
    jobType: "Full-Time",
    reporting: "Director – Sales, Tsecond India",

    summary: `We are looking for an experienced <strong>Sales Manager (Government & Defence)</strong> to lead Tsecond's business development efforts across <strong>defence, aerospace, and public sector customers</strong>. This role requires strong knowledge of <strong>government procurement cycles</strong>, proven ability to navigate <strong>MoD, DRDO, ISRO, PSUs, and system integrators</strong>, and a track record of closing large, complex deals in regulated environments.`,

    responsibilities: [
      "Drive business growth in <strong>defence and public sector verticals</strong> for Tsecond's data and AI infrastructure solutions.",
      "Develop relationships with key stakeholders in <strong>Ministry of Defence, DRDO, ISRO, PSUs, and system integrators</strong>.",
      "Lead responses to <strong>RFPs/RFIs, government tenders, and compliance documentation</strong>.",
      "Partner with pre-sales teams to build customized defence-compliant solutions.",
      "Monitor <strong>government procurement cycles and defence budgets</strong> to align business strategy.",
      "Represent Tsecond at <strong>defence expos, government forums, and industry conferences</strong>.",
      "Deliver sales forecasts, pipeline updates, and competitive insights to leadership.",
    ],

    requiredSkills: [
      "<strong>6–12 years</strong> of experience in <strong>defence/government technology sales</strong>.",
      "Deep understanding of <strong>defence procurement and compliance frameworks</strong>.",
      "Proven record of closing <strong>large-ticket defence/government IT infrastructure deals</strong>.",
      "Strong industry network with defence and PSU decision-makers.",
      "Excellent communication, negotiation, and presentation skills.",
      "Bachelor's degree in Engineering/Technology or Business; <strong>MBA preferred</strong>.",
    ],

    whyJoin: [
      "Work on <strong>cutting-edge storage and AI solutions</strong> trusted by global defence and government organizations.",
      "Be part of a <strong>fast-growing deep-tech company</strong> shaping the future of <strong>mission-critical data</strong>.",
      "Collaborate with <strong>global teams (India & US)</strong> and industry experts.",
      "Competitive compensation with performance-driven growth opportunities.",
    ],
  },
];

export default function Careers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    country: null,
    state: null,
    remote: null,
    more: null,
  });

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pageFromURL = parseInt(searchParams.get("page")) || 1;
  const [currentPage, setCurrentPage] = useState(pageFromURL - 1);

  useEffect(() => {
    setCurrentPage(pageFromURL - 1);
  }, [pageFromURL]);

  const itemsPerPage = 8;

  useEffect(() => {
    if (location.state?.page !== undefined) {
      setCurrentPage(location.state.page);
    }
  }, [location.state?.page]);
  console.log("Current Page:", currentPage);

  const countryOptions = [
    { label: "USA", value: "USA" },
    { label: "India", value: "India" },
  ];
  const stateOptions = [
    { label: "California", value: "California" },
    { label: "Texas", value: "Texas" },
  ];
  const remoteOptions = [
    { label: "Remote", value: "Remote" },
    { label: "Onsite", value: "office" },
  ];
  const moreOptions = [
    { label: "Full Time", value: "Full Time" },
    { label: "Intern", value: "Internship" },
  ];

  const filteredJobs = useMemo(() => {
    return jobsData.filter((job) => {
      const matchesSearch = job.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCountry = filters.country
        ? job.country === filters.country.value
        : true;

      const matchesState = filters.state
        ? job.state === filters.state.value
        : true;

      const matchesRemote = filters.remote
        ? job.sitting === filters.remote.value
        : true;

      const matchesMore = filters.more
        ? job.jobType === filters.more.value
        : true;

      return (
        matchesSearch &&
        matchesCountry &&
        matchesState &&
        matchesRemote &&
        matchesMore
      );
    });
  }, [searchTerm, filters]);

  const pageCount = Math.ceil(filteredJobs.length / itemsPerPage);
  const handlePageClick = (event) => {
    const newPage = event.selected;
    setCurrentPage(newPage);
    router.push(`/careers?page=${newPage + 1}`);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const paginatedJobs = filteredJobs.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  return (
    <div className="bg-gray-100  min-h-screen">
      {/* HERO SECTION */}
      <div
        className="relative bg-cover bg-center h-[350px] flex items-center justify-center text-white"
        style={{
          backgroundImage: "url('/careers/head-career.svg')",
        }}
      >
        <div className="absolute inset-0 bg-black/80"></div>
        <div className="relative text-center px-6">
          <h1 className="text-[26px] md:text-[38px] font-poppins-bold font-bold">
            Your Next Career
          </h1>
          <h2 className="text-[26px] md:text-[38px] font-poppins-bold mb-2 font-bold">
            Where AI Meets Real-World Impact
          </h2>
          <p className="md:w-[70%] w-full mx-auto text-gray-200 text-sm md:text-[20px] font-poppins-bold">
            At Tsecond, you'll work at the intersection of cutting-edge
            technology & global mission-critical challenges.
          </p>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <div className="bg-[#EEE] dark:bg-[var(--background)] dark:text-[var(--foreground)] container-padding section-block-padding">
        <h3
          className="title font-bold mb-4 title-content-gap"
          style={{
            background:
              "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          About Tsecond
        </h3>
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-stretch">
          {/* Image Section */}
          <div className="flex-1">
            <img
              src="/contact/tsecond-office-1.jpg"
              alt="About"
              className="rounded-md w-full h-full object-cover min-h-[200px] 3xl:h-[250px] xl:h-[340px] 2xl:h-[280px] lg:h-[380px]"
            />
          </div>

          {/* Text Section */}
          <div className="flex-1 flex flex-col justify-center bg-transparent p-2 pl-0 md:p-0">
            <h4 className="text-[24px] md:text-[30px] font-bold !font-poppins-bold mb-4 lg:mb-10 md:-mt-2 text-justify md:!text-left">
              Empowering organizations to act faster, think smarter, and operate
              anywhere
            </h4>
            <p className="text-[15px] md:text-[19px] lg:text-[23px] leading-snug text-justify ">
              We believe the most powerful decisions happen at the edge—where
              speed, resilience, and intelligence converge. Whether you're
              defending nations, securing infrastructure, or driving innovation,
              Tsecond is your force multiplier at the tactical edge.
            </p>
          </div>
        </div>
      </div>

      {/* SEARCH + FILTERS */}
      <div className="section-block-padding bg-white dark:bg-[#555]">
        <div className="container-padding">
          {/* Centered search bar and button */}
          <div className="flex justify-center md:mb-12 mb-6">
            <div className="flex flex-row md:flex-row gap-3">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <img
                    src="/careers/search.svg"
                    alt=""
                    className="w-5 h-auto hidden md:block"
                  />
                </span>
                <input
                  type="text"
                  placeholder="Search for jobs or Keywords"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-gray-300 rounded-[4px] px-4 md:py-[13px] py-[10px] md:pl-11 md:w-[500px] w-[270px] text-sm placeholder-gray-400 placeholder:md:text-[18px] placeholder:text-[14px] bg-[#EEE] focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="hidden md:block gradient-bg-btn !rounded-[4px] md:py-[13px]">
                Search
              </button>
              <button className="md:hidden block gradient-bg-btn !rounded-[4px] !py-[10px]">
                <img
                  src="/careers/searchwhite.svg"
                  alt=""
                  className="w-5 h-auto"
                />
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="md:flex md:flex-wrap grid grid-cols-2 gap-3">
              <div className="w-40">
                <Select
                  options={countryOptions}
                  placeholder="Country"
                  value={filters.country}
                  onChange={(selected) =>
                    setFilters((prev) => ({ ...prev, country: selected }))
                  }
                  isClearable
                />
              </div>
              <div className="w-40">
                <Select
                  options={stateOptions}
                  placeholder="State"
                  value={filters.state}
                  onChange={(selected) =>
                    setFilters((prev) => ({ ...prev, state: selected }))
                  }
                  isClearable
                />
              </div>
              <div className="w-40">
                <Select
                  options={remoteOptions}
                  placeholder="Remote"
                  value={filters.remote}
                  onChange={(selected) =>
                    setFilters((prev) => ({ ...prev, remote: selected }))
                  }
                  isClearable
                />
              </div>
              <div className="w-40">
                <Select
                  options={moreOptions}
                  placeholder="More"
                  value={filters.more}
                  onChange={(selected) =>
                    setFilters((prev) => ({ ...prev, more: selected }))
                  }
                  isClearable
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* JOBS LIST AREA */}
      <div className="bg-[#EEE] dark:bg-[var(--background)] dark:text-[var(--foreground)] section-block-padding">
        <div className="container-padding">
          <div className="mb-6">
            <div className="inline-block bg-white dark:bg-[#555] dark:text-[var(--foreground)] rounded-[10px] p-4 w-[220px] text-[14px] md:text-[16px] text-gray-500">
              {filteredJobs.length} JOBS FOUND
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {paginatedJobs.length > 0 ? (
              paginatedJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white dark:bg-[#555] dark:text-[var(--foreground)] hover:scale-102 transition ease-in-out relative p-8 rounded-[10px] shadow-sm hover:shadow-md transition cursor-pointer"
                  onClick={() => {
                    const jobIndex = filteredJobs.indexOf(job);
                    router.push(
                      `/careers/details?id=${jobIndex}&page=${currentPage + 1}`
                    );
                  }}
                >
                  <div className="inline-block">
                    <h3 className="font-poppins-bold font-bold md:text-[18px] text-[15px] text-[#000] dark:text-[var(--foreground)]">
                      {job.title}
                    </h3>
                    {/* Divider line same width as heading */}
                    <div className="h-[1.5px] bg-[#232323] dark:bg-white w-full mb-5 mt-2 rounded-full"></div>
                  </div>

                  {/* Job Info Section */}
                  <div className="flex flex-col gap-4">
                    {/* Location */}
                    <div className="flex items-start gap-3">
                      <FaLocationDot className="md:size-5 size-4 text-gray-700 dark:text-gray-200 mt-[2px]" />
                      <div className="flex flex-wrap items-start text-[16px] w-full">
                        <strong className="text-gray-500 text-[14px] md:text-[16px] lg:text-[18px] dark:text-[var(--foreground)] min-w-[70px] sm:min-w-[90px]">
                          Location
                        </strong>
                        <span className="mx-2">-</span>
                        <span className="font-medium flex-1 pl-2 text-[14px] md:text-[16px] lg:text-[18px]">
                          {job?.location}
                        </span>
                      </div>
                    </div>

                    {/* Job Type */}
                    <div className="flex items-start gap-3">
                      <FaUser className="md:size-5 size-4 text-gray-700 dark:text-gray-200 mt-[2px]" />
                      <div className="flex flex-wrap items-start text-[16px] w-full">
                        <strong className="text-gray-500 text-[14px] md:text-[16px] lg:text-[18px] dark:text-[var(--foreground)] min-w-[70px] sm:min-w-[90px]">
                          Job Type
                        </strong>
                        <span className="mx-2">-</span>
                        <span className="font-medium flex-1 pl-2 text-[14px] md:text-[16px] lg:text-[18px]">
                          {job?.jobType}
                        </span>
                      </div>
                    </div>

                    {/* Reporting To */}
                    <div className="flex items-start gap-3 mb-10">
                      <FaBriefcase className="md:size-5 size-4 text-gray-700 dark:text-gray-200 mt-[2px]" />
                      <div className="flex flex-wrap items-start text-[16px] w-full">
                        <strong className="text-gray-500 dark:text-[var(--foreground)] text-[14px] md:text-[16px] lg:text-[18px]  min-w-[70px] sm:min-w-[90px]">
                          Experience
                        </strong>
                        <span className="mx-2">-</span>
                        <span className="font-medium flex-1 break-words pl-2 text-[14px] md:text-[16px] lg:text-[18px]">
                          {job?.experience}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Apply Now Button */}
                  <div className="w-full flex md:justify-end justify-center">
                    <div className="gradient-border md:py-2 py-1 md:px-5 px-4 rounded-full flex gap-2 items-center font-bold w-fit">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#aa00f8] to-[#2080f9] dark:text-white dark:bg-none">
                        Apply Now
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center text-gray-500 py-8">
                No jobs found.
              </div>
            )}
          </div>

          {/* Pagination */}
          {pageCount > 1 && (
            <div className="mt-10 flex justify-center">
              <ReactPaginate
                breakLabel="..."
                nextLabel="›"
                previousLabel="‹"
                onPageChange={handlePageClick}
                pageRangeDisplayed={3}
                pageCount={pageCount}
                forcePage={currentPage}
                containerClassName="flex items-center gap-3"
                pageClassName="px-3 py-1 rounded-full text-gray-700 border border-transparent hover:bg-gray-300 cursor-pointer dark:bg-[#EEE] transition"
                activeClassName="bg-gradient-to-r from-[#6D28D9] to-[#3B82F6] text-white font-medium shadow"
                previousClassName="px-3 py-1 text-gray-700 hover:text-black transition cursor-pointer dark:text-white dark:hover:text-gray-200"
                nextClassName="px-3 py-1 text-gray-700 hover:text-black transition cursor-pointer dark:text-white dark:hover:text-gray-200"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
