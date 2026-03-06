"use client";
import { useEffect, useState } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Plus, Minus } from "lucide-react"; // icons
import { useSearchParams, usePathname } from "next/navigation";
import ProductsCategoryPageLayout from "./ProductCategoryPageLayoutV4";
import { defenceText } from "utils/localize";

const tabs = [
  { label: "BRYCK Turbo HPC", value: "bryck-turbo-hpc" },
  { label: "BRYCK-FXR", value: "bryck-fxr" },
];

const ProductsEdgeHPC = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const searchParams = useSearchParams();
  const tabinUrl = searchParams.get("tab");
  const pathname = usePathname();

  const breadObj = {
    home: "/",
    products: "/products",
    [activeTab.label]: "/products/edge-hpc",
  };

  const tabContent = {
    "BRYCK Turbo HPC": {
      category: "Edge HPC",
      to: "/products/edge-hpc?tab=bryck-turbo-hpc",
      image: "/publicOPT/BRYCK_Edge_HPC.webp",
      logoimage: "/productsNewOPT/BRYCK_Edge_HPC_logo.webp",
      isAi: false,
      isCube: false,
      datasheet: "/Tsecond_BRYCK-Edge-HPC_datasheet.pdf",
      description:
        "Explore rugged Edge HPC systems from Tsecond built for AI, high-performance compute, and petabyte-scale storage at the tactical edge. Discover BRYCK Turbo HPC and BRYCK-FXR flyaway kits designed for defense, enterprise, and remote deployments with datacenter-class performance.",
      accordionData: [
        {
          title: "CPU",
          content: "Up to 144 Intel® Xeon® cores",
        },
        {
          title: "GPU",
          content: "NVIDIA L4 GPU or NVIDIA RTX 4000",
        },
        {
          title: "System Memory",
          content: "Up to 2 TB",
        },
        {
          title: "Internal Storage",
          content: "Up to 4x BRYCK Blocks, 512 TB total NVMe",
        },
        {
          title: "Storage Features",
          content:
            "Fault-tolerant design, scalable to half a petabyte, toolless BRYCK Block removal",
        },
        {
          title: "Network Interfaces",
          content: "2 × 10 Gb/s",
        },
        {
          title: "Security Hardware",
          content: "TPM 2.0, AES-256-bit encryption (platform-managed)",
        },
        {
          title: "Form Factor",
          content: "SWaP-optimized, single SAVE-compliant chassis node",
        },
        {
          title: "Dimensions (W × H × D)",
          content: "8.5” × 4.5” × 14.5”",
        },
        {
          title: "Weight",
          content: "13 lbs",
        },
        {
          title: "Power",
          content: "Up to 500 W, 28 VDC ± 5 V with external AC-DC adapter",
        },
      ],
      sections: [
        {
          heading: "Tactical Edge AI and Compute Powerhouse",
          subDesc:
            "Half-petabyte, fault-tolerant storage enabled directly at the tactical edge.",
          paragraphs: [
            "Modern missions generate massive data at the tactical edge, but limited bandwidth, unreliable links, and harsh environments make it impossible to ship everything back to the cloud for processing. BRYCK Turbo HPC solves this by bringing high-performance CPUs, GPUs, and up to half a petabyte of fault-tolerant NVMe storage directly to vehicles, shelters, and airborne platforms enabling air-gapped AI inferencing, faster decisions, and resilient operations even when disconnected.",
          ],
        },
      ],
      keycapabilities: [
        {
          title: "Tactical edge node for denied environments",
          desc: "Engineered as a compact edge node for forward, mobile, and airborne missions where power and connectivity are limited, enabling on-site AI inferencing and decision-making at the point of collection.",
        },
        {
          title: "HPC-class CPU and GPU performance",
          desc: "Combines up to 144 Intel Xeon cores with NVIDIA L4 or RTX 4000 GPUs to run demanding AI/ML, sensor fusion, and real-time analytics workloads at the tactical edge.",
        },
        {
          title: "Scalable storage for the modern battlefield",
          desc: "Scalable storage—one of the only products in the market that can bring half a petabyte of fault-tolerant storage to the edge of the battlefield—enables full-fidelity data capture, replay, and long-duration missions without sacrificing resolution.",
        },
        {
          title: "SWaP-optimized for Mounted Mission Command",
          desc: "Engineered to fit seamlessly in a single SAVE-compliant chassis node, allowing easy integration into existing vehicle architectures without compromising space, weight, or power budgets.",
        },
        {
          title: "Toolless storage removal for Soldier-friendly maintenance",
          desc: "Enabling easy operations and maintenance by soldiers on the battlefield, simplifying module swaps, logistics, and sustainment under time-critical conditions.",
        },
        {
          title: "Ruggedized platform with integrated edge AI stack",
          desc: "Qualified to military environmental and EMC standards and shipped with an integrated edge AI software stack, providing multi-protocol data access, AI frameworks like PyTorch and TensorFlow, and secure data movement to and from the cloud.",
        },
      ],
      hero: {
        title: "Tactical Edge AI and Compute Powerhouse",
        desc: "Scalable, fault tolerant storage and compute built rugged specially for mounted platforms.",
        desc2:
          "Built to push AI to the very edge of the battlespace, BRYCK Turbo HPC turns raw sensor data into real-time intelligence where it’s collected. It delivers datacenter-class compute, scalable storage and security in a compact, mission-ready node optimized for mounted formations.",
        desc3:
          "Modern missions generate massive data at the tactical edge, but limited bandwidth, unreliable links, and harsh environments make it impossible to ship everything back to the cloud for processing. BRYCK Turbo HPC solves this by bringing high-performance CPUs, GPUs, and up to half a petabyte of fault-tolerant NVMe storage directly to vehicles, shelters, and airborne platforms enabling air-gapped AI inferencing, faster decisions, and resilient operations even when disconnected.",
      },
    },
    "BRYCK-FXR": {
      category: "Edge HPC",
      id: "bryck-fxr",
      to: "/products/edge-hpc?tab=bryck-fxr",
      image: "/landingOPT/T2-FXR.webp",
      logoimage: "/productsNewOPT/BRYCK-FXR.png",
      datasheet: "/Tsecond_T2-FXR_datasheet.pdf",
      description:
        "PETABYTE-SCALE STORAGE AND AI THAT MEETS TSA CABIN BAG SPECS",
      accordionData: [
        {
          title: "TRANSPORT CASE",
          content:
            "RACK MOUNTING INTO TSA CARRY-ON OPERATIONAL COMPLIANT CASE WITH TELESCOPING HANDLE AND WHEELS",
        },
        {
          title: "CAPACITY",
          content: "128 TB, 256 TB, 512 TB, 1 petabytes, RAID 5/6 SUPPORT",
        },
        {
          title: "WEIGHT",
          content: "30 lbs",
        },
        {
          title: "DIMENSIONS (WxHxT)",
          content:
            '9" x 21.75" x 13.875" (Complete system including operational hard case)',
        },
        {
          title: "MEMORY",
          content: "2 TB 3200 MHZ ECC RAM",
        },
        {
          title: "CPU",
          content: "128 CORES AMD EPYC PROCESSOR",
        },
        {
          title: "GPU",
          content: "NVIDIA RTX4000",
        },
        {
          title: "NETWORK",
          content:
            "8 ETHERNET PORTS AVAILABLE FOR CONFIGURATION, 2x 100Gbps ETHERNET PORTS AND IPMI (REMOTE MANAGEMENT), 2x 100G INTEL ETHERNET ADAPTOR, OPTIONS FOR MULTIPLE 4x1G, 4x10G SFP+, 2x25G SF28, 2x40G QSFP28, 1x100G, 2x100G QSFP28 NIC CARDS",
        },
        {
          title: "THROUGHPUT",
          content: "100 Gbps NETWORK DATA ACCESS THROUGHPUT",
        },
        {
          title: "POWER",
          content: "1000 W MAX",
        },
        {
          title: "OPERATING TEMPERATURE",
          content: "0°C–40°C / 32°F–104°F",
        },
        {
          title: "NON-OPERATING TEMPERATURE",
          content: "-20°C–70°C / -4°F–158°F",
        },
        {
          title: "OPERATING SYSTEMS",
          content: "UBUNTU, RED HAT LINUX, WINDOWS SERVER",
        },
        {
          title: "CLOUD INTEGRATION",
          content: "AWS S3, AZURE BLOB, GOOGLE CLOUD OBJECT",
        },
        {
          title: "SECURITY",
          content:
            "AES-256 ENCRYPTION, KEY MANAGEMENT SYSTEM INTEGRATION, SELF-ENCRYPTED NVME SSD, TAMPER-RESISTANT STORAGE DRIVES, SELF-HEALING AUTO DATA CORRUPTION RECOVERY",
        },
      ],
      // sections: [
      //   {
      //     image: "",
      //     heading: "",
      //     subDesc: `""`,
      //     texts: [
      //        {
      //   title: "TSA Carry-On Compliant Flyaway Kit",
      //   content: "MIL-STD rugged transport case with telescoping handle, wheels and <30 lbs weight (including space for laptop); quick field setup and repairable components for rapid tactical deployment.",
      // },
      // {
      //   title: "Petabyte-Scale All-Flash Storage",
      //   content: "Up to 1 petabytes NVMe storage (128/256/512 TB options) with RAID 5/6, self-encrypting SSDs, tamper-resistant drives and self-healing auto data corruption recovery.",
      // },
      // {
      //   title: "Hyperconverged Edge AI Power",
      //   content: "128 AMD EPYC cores, 2 TB 3200 MHz ECC RAM and NVIDIA RTX 4000 GPU for local model training/inference, running 120+ pre-trained models and LLMs (LLaMA, Gemma, Mistral, Qwen) completely air-gapped.",
      // },
      // {
      //   title: "100 Gbps Network Throughput",
      //   content: "8 configurable Ethernet ports + 2x 10 GbE base; options for 100G QSFP28, 40G/25G SFP28, or 10G/1G SFP+ NICs—ideal for cyber analytics, forensics and high-rate data ingest.",
      // },
      // {
      //   title: "BRYCK OS with Full Ecosystem",
      //   content: "Native support for Ubuntu/Red Hat/Windows, VMware vSphere, containers/VMs, AWS Systems Manager, S3/Azure Blob/GCP Object integration and API-based air-gapped operation."
      // },
      //     ],
      //   },
      //   {
      //     image: "",
      //     heading: "",
      //     subDesc: `""`,
      //     paragraphs: [ ""
      //    ],
      //     items: [
      //       {
      //   title: "Defense & Intelligence",
      //   content: "ISR sensor fusion, real-time video/object analytics, air-gapped LLM decisioning",
      // },
      // {
      //   title: "Government & Public Sector",
      //   content: "Secure data collection/processing in disconnected areas",
      // },
      // {
      //   title: "Enterprise Edge AI",
      //   content: "Generative AI model training/inference without cloud dependency",
      // },
      //     ],
      //   },
      // ],
      hero: {
        title: "RUGGEDIZED HIGH PERFORMANCE EDGE AI   FLYAWAY KIT",
        desc: "PETABYTE-SCALE STORAGE AND AI THAT MEETS  TSA CABIN BAG SPECS",
        desc2:
          "The world’s most powerful edge compute, store and  AI Fly Away Kit.",
        desc3:
          "Tactical deployment Fly Away Kits (FAK) require not just high-performance  CPUs and memory, but also as much storage as possible to collect, process  and analyze sensor data at the edge. Tsecond’s T2FX-R is the only solution in  the market that brings this capability in a form factor that is TSA cabin  baggage compliant for easy transport by operators.",
      },

      sectionTwo: [
        {
          title: "TSA Carry-On Compliant Flyaway Kit",
          desc: "MIL-STD rugged transport case with telescoping handle, wheels and <30 lbs weight (including space for laptop); quick field setup and repairable components for rapid tactical deployment.",
        },
        {
          title: "Petabyte-Scale All-Flash Storage",
          desc: "Up to 1 petabytes NVMe storage (128/256/512 TB options) with RAID 5/6, self-encrypting SSDs, tamper-resistant drives and self-healing auto data corruption recovery.",
        },
        {
          title: "Hyperconverged Edge AI Power",
          desc: "128 AMD EPYC cores, 2 TB 3200 MHz ECC RAM and NVIDIA RTX 4000 GPU for local model training/inference, running 120+ pre-trained models and LLMs (LLaMA, Gemma, Mistral, Qwen) completely air-gapped.",
        },
        {
          title: "100 Gbps Network Throughput",
          desc: "8 configurable Ethernet ports + 2x 10 GbE base; options for 100G QSFP28, 40G/25G SFP28, or 10G/1G SFP+ NICs—ideal for cyber analytics, forensics and high-rate data ingest.",
        },
        {
          title: "BRYCK OS with Full Ecosystem",
          desc: "Native support for Ubuntu/Red Hat/Windows, VMware vSphere, containers/VMs, AWS Systems Manager, S3/Azure Blob/GCP Object integration and API-based air-gapped operation.",
        },
      ],

      keycapabilities: [
        {
          title: `${defenceText()} & Intelligence`,
          desc: "ISR sensor fusion, real-time video/object analytics, air-gapped LLM decisioning",
        },
        {
          title: "Government & Public Sector",
          desc: "Secure data collection/processing in disconnected areas",
        },
        {
          title: "Enterprise Edge AI",
          desc: "Generative AI model training/inference without cloud dependency",
        },
      ],
    },
  };
  useEffect(() => {
    const tab = tabs.find((t) => t.value === tabinUrl);
    setActiveTab(tab || tabs[0]);
  }, [tabinUrl, pathname]);

  return (
    <ProductsCategoryPageLayout
      tabs={tabs}
      tabContent={tabContent}
      breadObj={breadObj}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    />
  );
};

export default ProductsEdgeHPC;
