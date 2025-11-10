"use client";

import { useEffect, useState } from "react";
import PhoneInput from "react-phone-input-2";
import Select from "react-select";
import { toast } from "react-hot-toast";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import "react-phone-input-2/lib/style.css";
import { FaLocationDot, FaUser, FaBriefcase } from "react-icons/fa6";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
console.log("API_BASE_URL:", BASE_URL);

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

const CareerDetails = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const jobId = parseInt(searchParams.get("id"));
  const fromPage = (parseInt(searchParams.get("page")) || 1) - 1;
  
  const [jobData, setJobData] = useState(null);
  const [theme, setTheme] = useState("light");
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    workPermit: "",
    jobRole: jobData?.title,
    city: "",
    state: "",
    country: "",
    linkedinProfile: "",
    heardAbout: "",
    message: "",
    cv: null,
  });

  useEffect(() => {
    if (jobId >= 0 && jobId < jobsData?.length) {
      setJobData(jobsData[jobId]);
    } else {
      router.push(`/careers?page=${fromPage + 1}`);
    }
  }, [jobId, fromPage, router]);

  useEffect(() => {
    const updateTheme = () => {
      const currentTheme = localStorage.getItem("theme") || "light";
      setTheme(currentTheme);
    };

    updateTheme();
    window.addEventListener("themeChange", updateTheme);
    return () => window.removeEventListener("themeChange", updateTheme);
  }, []);

  if (!jobData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  console.log("Form Data:", formData);

  const heardAboutOptions = [
    { value: "LinkedIn", label: "LinkedIn" },
    { value: "Company Website", label: "Company Website" },
    { value: "Employee Referral", label: "Employee Referral" },
    { value: "Job Portal", label: "Job Portal" },
    { value: "Other", label: "Other" },
  ];

  const workPermitOptions = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ];

  console.log(localStorage.getItem("selectedCountry"));

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "name":
        if (!value.trim()) error = "Name is required";
        else if (value.trim().length < 2)
          error = "Name must be at least 2 characters";
        break;
      case "email":
        if (!value.trim()) error = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Invalid email format";
        break;
      case "phone":
        if (!value) error = "Phone number is required";
        else if (value.length < 10) error = "Invalid phone number";
        break;
      case "city":
        if (!value.trim()) error = "City is required";
        break;
      case "state":
        if (!value.trim()) error = "State is required";
        break;
      case "country":
        if (!value.trim()) error = "Country is required";
        break;
      case "workPermit":
        if (!value.trim()) error = "WorkPermit is required";
        break;
      case "cv":
        if (!value) error = "CV is required";
        else if (value.size > 5 * 1024 * 1024)
          error = "File size must be less than 5MB";
        else if (
          ![
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          ].includes(value.type)
        )
          error = "Only PDF or DOC files are allowed";
        break;
      default:
        break;
    }

    return error;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const requiredFields = [
      "name",
      "email",
      "phone",
      "city",
      "state",
      "country",
      "jobRole",
      "cv",
      "workPermit",
    ];

    const newErrors = {};
    let hasError = false;

    requiredFields.forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        hasError = true;
      }
    });

    setErrors(newErrors);

    if (hasError) {
      toast.error("Please fill all the required fields correctly.", {
        duration: 4000,
        position: "top-right",
      });
      return;
    }

    try {
      const submitData = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key]) submitData.append(key, formData[key]);
      });

      const response = await fetch(`${BASE_URL}/api/job-applications`, {
        method: "POST",
        body: submitData,
      });

      if (!response.ok) throw new Error("Server error");

      const result = await response.json();
      console.log("Submission result:", result);
      toast.success("Application submitted successfully!");

      setFormData({
        name: "",
        phone: "",
        email: "",
        jobRole: jobData.title,
        city: "",
        workPermit: "",
        state: "",
        country: "",
        linkedinProfile: "",
        heardAbout: "",
        message: "",
        cv: null,
      });
      setIsSubmitted(false);
      setErrors({});
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Error submitting application. Please try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (isSubmitted) {
      const error = validateField(name, value);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, cv: file });

    if (isSubmitted) {
      const error = validateField("cv", file);
      setErrors({ ...errors, cv: error });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div
        className="relative bg-cover bg-center h-[350px] flex items-center justify-center text-white"
        style={{
          backgroundImage: "url('/careers/head-career.svg')",
        }}
      >
        <div className="absolute inset-0 bg-black/80"></div>
        <div className="relative text-center px-6">
          <h1 className="text-[26px] md:text-[38px] font-poppins-bold mb-1 font-bold">
            Your Next Career
          </h1>
          <h2 className="ttext-[26px] md:text-[38px] font-poppins-bold mb-2 font-bold">
            Where AI Meets Real-World Impact
          </h2>
          <p className="md:w-[70%] w-full mx-auto text-gray-200 text-sm md:text-[20px] font-poppins-bold">
            At Tsecond, you'll work at the intersection of cutting-edge
            technology & global mission-critical challenges.
          </p>
        </div>
      </div>
      <div className="container-padding section-block-padding bg-[#EEE] dark:bg-[var(--background)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="order-2 lg:order-1 bg-white dark:bg-[#555] rounded-[10px] p-8">
            <h1 className="text-[20px] md:text-[24px] lg:text-[28px] font-mont-bold mb-6 border-b pb-2 border-[#8a8a8a] dark:border-[#fff] inline-block">
              {jobData.title}
            </h1>

            <div className="flex flex-wrap md:flex-col gap-4 mb-8">
              {/* Location */}
              <div className="flex items-start gap-2">
                <FaLocationDot className="w-5 h-5 text-gray-700 dark:text-gray-200 mt-[2px]" />
                <div className="text-[16px] md:text-[18px] ml-2 w-full flex gap-3 items-start">
                  <div className="flex gap-1 items-center w-1/3 md:w-fit">
                    <span className="font-bold md:min-w-[110px]">Location</span>
                    <span className="mx-2">—</span>
                  </div>
                  <div className="w-2/3 md:w-auto ml-2 md:ml-0">
                    {jobData.location}
                  </div>
                </div>
              </div>

              {/* Reporting To */}
              <div className="flex items-start gap-2">
                <FaUser className="w-5 h-5 text-gray-700 dark:text-gray-200 mt-[2px]" />
                <div className="text-[16px] md:text-[18px] ml-2 w-full flex gap-3 items-start">
                  <div className="flex gap-1 items-center md:w-auto">
                    <span className="font-bold flex-shrink-0 md:min-w-[110px]">
                      Reporting to
                    </span>
                    <span className="mx-2">—</span>
                  </div>
                  <div className="md:w-auto break-words ml-2 md:ml-0">
                    {jobData.reporting}
                  </div>
                </div>
              </div>

              {/* Job Type */}
              <div className="flex items-start gap-2">
                <FaBriefcase className="w-5 h-5 text-gray-700 dark:text-gray-200 mt-[2px]" />
                <div className="text-[16px] md:text-[18px] ml-2 w-full flex gap-3 items-start">
                  <div className="flex gap-1 items-center md:w-auto">
                    <span className="font-bold flex-shrink-0 md:min-w-[110px]">
                      Job Type
                    </span>
                    <span className="mx-2">—</span>
                  </div>
                  <div className="md:w-auto break-words ml-2 md:ml-0">
                    {jobData.jobType}
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-[18px] md:text-[24px] 3xl:text-[28px] font-poppins-bold mb-2">
                Role Overview
              </h2>
              <p
                className="text-[15px] md:text-[16px] leading-relaxed text-[var(--foreground)]"
                dangerouslySetInnerHTML={{ __html: jobData.summary }}
              />
            </div>

            <div className="mb-8">
              <h2 className="text-[18px] md:text-[24px] 3xl:text-[28px] font-poppins-bold mb-2">
                Key Responsibilities
              </h2>

              <ul className="space-y-3">
                {jobData.responsibilities.map((item, index) => {
                  const hasNestedList = /<ul/i.test(item);

                  return (
                    <li
                      key={index}
                      className={`text-[15px] md:text-[16px] leading-relaxed opacity-90 ${
                        hasNestedList ? "list-none pl-0" : "flex gap-3"
                      }`}
                    >
                      {!hasNestedList && (
                        <span className="text-[var(--foreground)] flex-shrink-0">
                          •
                        </span>
                      )}
                      <span dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Required Skills */}
            <div className="mb-8">
              <h2 className="text-[18px] md:text-[24px] 3xl:text-[28px] font-poppins-bold mb-2">
                Required Qualifications
              </h2>
              <ul className="space-y-3">
                {jobData.requiredSkills.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-[15px] md:text-[16px] leading-relaxed"
                  >
                    <span className="text-[var(--foreground)] flex-shrink-0">
                      •
                    </span>
                    <span
                      className="opacity-90"
                      dangerouslySetInnerHTML={{ __html: item }}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {jobData?.preferredSkills && (
              <div className="mb-8">
                <h2 className="text-[18px] md:text-[24px] 3xl:text-[28px] font-poppins-bold mb-2">
                  Preferred Qualifications
                </h2>
                <ul className="space-y-3">
                  {jobData.preferredSkills.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-[15px] md:text-[16px] leading-relaxed"
                    >
                      <span className="text-[var(--foreground)] flex-shrink-0">
                        •
                      </span>
                      <span
                        className="opacity-90"
                        dangerouslySetInnerHTML={{ __html: item }}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-[18px] md:text-[24px] 3xl:text-[28px] font-poppins-bold mb-2">
                Why Join Tsecond?
              </h2>
              <ul className="space-y-3">
                {jobData.whyJoin.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-[15px] md:text-[16px] leading-relaxed"
                  >
                    <span className="text-[var(--foreground)] flex-shrink-0">
                      •
                    </span>
                    <span
                      className="opacity-90"
                      dangerouslySetInnerHTML={{ __html: item }}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* <div className="mt-6">
              <h2 className="text-[18px] md:text-[24px] 3xl:text-[28px] font-poppins-bold mb-2">
                How to Apply
              </h2>
              <p className="text-[16px] leading-relaxed">
                Send your updated resume and cover letter to:
              </p>
              <div className="flex items-start gap-2 mb-1">
                <a
                  href="mailto:careers@tsecond.ai"
                  className="font-bold text-[17px] text-[#222] hover:underline dark:text-[var(--foreground)]"
                >
                  careers@tsecond.ai
                </a>
              </div>
            </div> */}
          </div>

          {/* Right Section - Application Form */}
          <div className="order-2">
            <div className="bg-white dark:bg-[#555] backdrop-blur-[6px] border border-white/20 shadow-xl rounded-[10px] p-8 lg:sticky lg:top-24">
              <h3 className="text-[22px] md:text-[28px] font-bold text-left mb-6 font-poppins-bold">
                Apply for this Opportunity
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                  <div>
                    <label className="block career-lable mb-1.5">Name</label>
                    <input
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      className={`form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] ${
                        isSubmitted && errors.name ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="Name"
                    />
                    {isSubmitted && errors.name && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block career-lable mb-1.5">Phone</label>
                    <div className="relative z-30 ">
                      <PhoneInput
                        country={(
                          localStorage.getItem("selectedCountry") || "IN"
                        ).toLowerCase()}
                        value={formData.phone}
                        onChange={(phone) => {
                          const formatted = phone.startsWith("+")
                            ? phone
                            : `+${phone}`;
                          setFormData({ ...formData, phone: formatted });
                          if (isSubmitted) {
                            const error = validateField("phone", formatted);
                            setErrors({ ...errors, phone: error });
                          }
                        }}
                        inputStyle={{
                          width: "100%",
                          background: theme === "dark" ? "#232323" : "#EEEEEE",
                          color: theme === "dark" ? "#fff" : "#232223",
                          border:
                            isSubmitted && errors.phone
                              ? "0px solid #ef4444"
                              : "0px solid #d1d5db",
                          borderRadius: "0.5rem",
                          paddingLeft: "3.2rem",
                          height: "2.55rem",
                          fontSize: "0.95rem",
                          transition:
                            "border 0.3s, background 0.3s, color 0.3s",
                        }}
                        buttonStyle={{
                          backgroundColor: "transparent",
                          border: "none",
                          position: "absolute",
                          left: "0.6rem",
                          top: "50%",
                          transform: "translateY(-50%)",
                          padding: "0",
                        }}
                        dropdownStyle={{
                          backgroundColor:
                            theme === "dark" ? "#232323" : "#fff",
                          color: theme === "dark" ? "#fff" : "#000",
                          borderRadius: "0.5rem",
                          border:
                            theme === "dark"
                              ? "1px solid rgba(255,255,255,0.2)"
                              : "1px solid rgba(0,0,0,0.1)",
                          zIndex: 9999,
                        }}
                        containerStyle={{
                          width: "100%",
                          position: "relative",
                        }}
                      />
                    </div>
                    {isSubmitted && errors.phone && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block career-lable mb-1.5">Email</label>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] ${
                        isSubmitted && errors.email ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="Email"
                    />
                    {isSubmitted && errors.email && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block career-lable mb-1.5">Job Role</label>
                  <input
                    name="jobRole"
                    type="text"
                    value={formData.jobRole}
                    onChange={handleChange}
                    className="form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223]"
                    placeholder="Job Role"
                    readOnly
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block career-lable mb-1.5">City</label>
                    <input
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      className={`form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] ${
                        isSubmitted && errors.city ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="City"
                    />
                    {isSubmitted && errors.city && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block career-lable mb-1.5">State</label>
                    <input
                      name="state"
                      type="text"
                      value={formData.state}
                      onChange={handleChange}
                      className={`form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] ${
                        isSubmitted && errors.state ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="State"
                    />
                    {isSubmitted && errors.state && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.state}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block career-lable mb-1.5">Country</label>
                    <input
                      name="country"
                      type="text"
                      value={formData.country}
                      onChange={handleChange}
                      className={`form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] ${
                        isSubmitted && errors.country
                          ? "ring-2 ring-red-500"
                          : ""
                      }`}
                      placeholder="Country"
                    />
                    {isSubmitted && errors.country && (
                      <p className="text-red-400 text-base mt-1">
                        {errors.country}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block career-lable mb-1.5">
                      LinkedIn Profile
                    </label>
                    <input
                      name="linkedinProfile"
                      type="text"
                      value={formData.linkedinProfile}
                      onChange={handleChange}
                      className="form-input !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223]"
                      placeholder="LinkedIn Profile"
                    />
                  </div>
                </div>

                {/* How did you hear about Tsecond */}
                <div>
                  <label className="block career-lable mb-1.5">
                    How did you hear about Tsecond?
                  </label>
                  <Select
                    name="heardAbout"
                    options={heardAboutOptions}
                    value={heardAboutOptions.find(
                      (opt) => opt.value === formData.heardAbout
                    )}
                    onChange={(option) =>
                      setFormData({
                        ...formData,
                        heardAbout: option ? option.value : "",
                      })
                    }
                    isClearable
                    classNamePrefix="react-select"
                    placeholder="How did you hear about Tsecond?"
                    menuPortalTarget={document.body}
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        backgroundColor:
                          theme === "dark" ? "#232323" : "#EEEEEE",
                        color: theme === "dark" ? "#fff" : "#232223",
                        borderColor: state.isFocused
                          ? "#a855f7"
                          : theme === "dark"
                          ? "#444"
                          : "#d1d5db",
                        boxShadow: state.isFocused ? "0 0 0 2px #a855f7" : "",
                        borderRadius: "0.5rem",
                        minHeight: "2.5rem",
                        fontSize: "1rem",
                      }),
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                      menu: (base) => ({
                        ...base,
                        zIndex: 9999,
                        backgroundColor: theme === "dark" ? "#232323" : "#fff",
                      }),
                      option: (base, state) => ({
                        ...base,
                        backgroundColor: state.isFocused
                          ? theme === "dark"
                            ? "#333"
                            : "#f3f4f6"
                          : theme === "dark"
                          ? "#232323"
                          : "#fff",
                        color: theme === "dark" ? "#fff" : "#000",
                        cursor: "pointer",
                      }),
                      singleValue: (base) => ({
                        ...base,
                        color: theme === "dark" ? "#fff" : "#232223",
                      }),
                      placeholder: (base) => ({
                        ...base,
                        color: "#A3A3A3",
                      }),
                      input: (base) => ({
                        ...base,
                        color: theme === "dark" ? "#fff" : "#232223",
                      }),
                    }}
                  />
                </div>

                <div>
                  <label className="block career-lable mb-1.5">
                    Do you have the legal right to work in the country for which
                    you are applying?
                  </label>
                  <Select
                    name="workPermit"
                    options={workPermitOptions}
                    value={workPermitOptions.find(
                      (opt) => opt.value === formData.workPermit
                    )}
                    onChange={(option) =>
                      setFormData({
                        ...formData,
                        workPermit: option ? option.value : "",
                      })
                    }
                    isClearable
                    classNamePrefix="react-select"
                    placeholder="Select an option"
                    menuPortalTarget={document.body}
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        backgroundColor:
                          theme === "dark" ? "#232323" : "#EEEEEE",
                        color: theme === "dark" ? "#fff" : "#232223",
                        borderColor: state.isFocused
                          ? "#a855f7"
                          : theme === "dark"
                          ? "#444"
                          : "#d1d5db",
                        boxShadow: state.isFocused ? "0 0 0 2px #a855f7" : "",
                        borderRadius: "0.5rem",
                        minHeight: "2.5rem",
                        fontSize: "1rem",
                      }),
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                      menu: (base) => ({
                        ...base,
                        zIndex: 9999,
                        backgroundColor: theme === "dark" ? "#232323" : "#fff",
                      }),
                      option: (base, state) => ({
                        ...base,
                        backgroundColor: state.isFocused
                          ? theme === "dark"
                            ? "#333"
                            : "#f3f4f6"
                          : theme === "dark"
                          ? "#232323"
                          : "#fff",
                        color: theme === "dark" ? "#fff" : "#000",
                        cursor: "pointer",
                      }),
                      singleValue: (base) => ({
                        ...base,
                        color: theme === "dark" ? "#fff" : "#232223",
                      }),
                      placeholder: (base) => ({
                        ...base,
                        color: "#A3A3A3",
                      }),
                      input: (base) => ({
                        ...base,
                        color: theme === "dark" ? "#fff" : "#232223",
                      }),
                    }}
                  />
                  {isSubmitted && errors.workPermit && (
                    <p className="text-red-400 text-base mt-1">
                      {errors.workPermit}
                    </p>
                  )}
                </div>
                {/* Message */}
                <div>
                  <label className="block career-lable mb-1.5">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="form-input resize-none !bg-[#EEEEEE] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223]"
                    placeholder="Tell us more about yourself..."
                  />
                </div>

                {/* CV Upload */}
                <div className="flex md:flex-row flex-col items-center gap-3">
                  {/* Styled label */}
                  <span className="career-lable">Attach File:</span>

                  {/* Custom file input and button */}
                  <label
                    htmlFor="cv-upload"
                    className="bg-[#D9D9D9] dark:!bg-[#232323] dark:!text-[#fff] !text-[#232223] px-4 py-1.5 border border-[#b7b7b7] text-gray-900 text-base cursor-pointer transition hover:bg-[#cfcfcf]"
                  >
                    Choose File
                    <input
                      id="cv-upload"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  {/* Custom text for file feedback */}
                  <span className="career-lable">
                    {formData.cv ? formData.cv.name : "No file Chosen*"}
                  </span>

                  {isSubmitted && errors.cv && (
                    <p className="text-red-500 text-base">{errors.cv}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2 text-center md:mt-8 mt-6">
                  <button type="submit" className="gradient-bg-btn">
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerDetails;
