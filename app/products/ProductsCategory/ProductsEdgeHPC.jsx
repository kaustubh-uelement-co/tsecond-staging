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
  { label: "BRYCK CUBE", value: "bryck-cube" },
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
      datasheets: {
        IN: "/Tsecond_BRYCK HPC_Datasheet_in.pdf",
        US: "/Tsecond_BRYCK HPC_Datasheet_us.pdf",
      },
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
      datasheets: {
        IN: "/Tsecond_BRYCK FXR_Datasheet_in.pdf",
        US: "/Tsecond_BRYCK FXR_Datasheet_us.pdf",
      },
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
    "BRYCK CUBE": {
      category: "Edge HPC",
      to: "/products/edge-hpc?tab=bryck-cube",
      image: "/productsNewOPT/Bryck-Cube.webp",
      // logoimage: "/landingOPT/cube-logos.webp",
      logoimage: "/productsNewOPT/Bryck-Cubelogo.webp",
      iscube: true,
      isCubeimage: "/sosa.webp",
      datasheets: {
        IN: "/Tsecond_BRYCK CUBE_Datasheet_in.pdf",
        US: "/Tsecond_BRYCK CUBE_Datasheet_us.pdf",
      },
      description:
        "The Bryck Cube is a high-performance edge AI storage and compute device integrating advanced NVMe SSD storage with AI processing capabilities. It offers ultra-fast data throughput of up to 20 GB/s, supporting up to 512 TB of high-speed NVMe SSD storage. Designed for rugged edge environments, it combines high capacity, low latency and high-speed AI inferencing within a compact, portable design. The Bryck Cube’s advanced data de-duplication technology can multiply effective storage capacity by up to 8 times while ensuring high performance and reliability.",
      accordionData: [
        {
          title: "Storage",
          content: "Up to 256 TB storage",
        },
        {
          title: "CPU | Memory",
          content: "20 cores (x86 architecture) | 64 GB",
        },
        {
          title: "Network",
          content: "10 Gbps",
        },
        {
          title: "Interface",
          content: "MIL-grade Circular connectors",
        },
        {
          title: "Ports",
          content: "2x 10GbE | 2x 1GbE",
        },
        {
          title: "Dimensions (W x H x D)*",
          content: '6.00" x 7.62" x 7.00"',
        },
        {
          title: "Weight",
          content: "Up to 15 lbs",
        },
        {
          title: "Encryption",
          content: "256 Bit, FIPS-140-3",
        },
        {
          title: "Power",
          content:
            "28 VDC nominal (22-33 VDC continuous) 200 W 28 VDC power supply compliant to MIL-STD-704F & MIL-STD-1275",
        },
      ],
      sections: [
        {
          image: "/productsOPT/subpage/block-image.webp",
          heading: "Next-Generation Edge AI Computing and Storage",
          subDesc: `"Integrated AI Compute and NVMe Storage for Low-Latency Data Processing."`,
          texts: [
            {
              title: "AI Performance",
              content: "Up to 1,664 TOPS delivering ultra-fast AI inferencing.",
            },
            {
              title: "Storage Capacity",
              content: "Supports up to 512 TB NVMe SSD with 20 GB/s throughput",
            },
            {
              title: "Latency",
              content:
                "Less than 4.7 milliseconds for real-time decision-making",
            },
            {
              title: "Energy Efficiency",
              content: "10.4 TOPS/W, optimized for sustainable edge operations",
            },
          ],
        },
        {
          image: "/productsOPT/subpage/block-u.2-device-ad.webp",
          heading:
            "High-Performance, Rugged and Portable Solution for Real-Time AI Processing",
          subDesc:
            '"Secure, Scalable and Energy-Efficient Edge AI Platform for Harsh Environments."',
          paragraphs: [
            "The BRYCK Cube represents a revolution in edge AI computing by seamlessly combining high-performance AI processing with massive, ultra-fast NVMe storage in a rugged, portable form factor. Designed for environments where low latency, high throughput and robust data security are critical, it delivers up to 1,664 TOPS of AI performance alongside storage capacities reaching 512 TB with data throughput peaking at 20 GB/s. This integration allows AI models to access and process data locally, reducing dependency on cloud processing and network bandwidth, thus enabling immediate, real-time insights. Its robust design withstands harsh environmental conditions, while advanced AES 256-bit encryption and tamper-resistant hardware secure sensitive data.",
          ],
          items: [
            {
              title: "Portability",
              content:
                "Rugged, shock-resistant, lightweight (14 lbs), compact size.",
            },
            {
              title: "Security",
              content:
                "AES 256-bit hardware encryption and tamper-resistant design.",
            },
            {
              title: "Connectivity",
              content:
                "Supports PCIe Gen 4.0 with rugged connectors and multi-protocol data access.",
            },
          ],
        },
      ],
      hero: {
        title: "Rugged Edge Storage: 256 TB Unbreakable in the Heat of Battle",
        desc: `Deploy BRYCK CUBE where data demands invincibility. A compact SWaP-4U powerhouse delivering self-healing, encrypted storage for ${defenceText()} and ground ops in extreme terrains. Bridging what was once fragile between explosive shocks and temperature shifts, it survives and thrives where low-SWaP workloads, mobility and mission-critical agility collide.`,
        desc2: "Compact Rugged Storage Powerhouse for Mission-Critical Edges",
        desc3: `BRYCK CUBE is a small form factor (6.5” × 4” × 11”) unit built for ${defenceText()} applications, featuring conduction-cooled OpenVPX and CompactPCI compatibility with high native NVMe throughput at 40 GB/s. Ideal for either raw operational loads like ISR, SIGINT and SATCOM or hybrid edge AI pipelines. It operates on variable 22–33 VDC inputs, sustaining operations at 200W at 28V power supply and dimensions of 6.5” × 4” × 11” at 14.8 lbs. It performs from -40°C to 70°C and withstands 40g shocks.`,
      },

      sectionTwo: [
        {
          title: "Unmatched Durability for Airborne Operations",
          desc: "Ideal for propeller aircraft and UAVs, BRYCK CUBE’s MIL-STD-810 compliance and altitude tolerance up to 30,000 feet ensure reliable storage in high-vibration, low-oxygen environments, preventing data loss during dynamic missions.",
        },
        {
          title: "Seamless Integration in Ground Vehicles",
          desc: "Perfect for tactical mobile units, its 10 Gbps networking with 2x 10GbE and 2x 1GbE ports enables real-time data offload and sharing while tamper-resistant hardware safeguards sensitive logistics data against threats.",
        },
        {
          title: "Efficient Power in Denied Environments",
          desc: "Suited for forward-deployed edge storage, the unit’s compliance with MIL-STD-704F and 1275 standards maintains 256 TB capacity on variable 22–33 VDC inputs, supporting sustained operations without grid reliance.",
        },
      ],

      keycapabilities: [
        {
          title: "Extreme Capacity in Minimal Footprint",
          desc: `Delivers up to 256 TB within a compact enclosure, far surpassing standard rugged drives for petabyte-scale needs in space-constrained ${defenceText()} platforms.`,
        },
        {
          title: "Self-Healing Data Protection",
          desc: "Automatically detects and recovers from corruption or hardware failures, ensuring zero downtime and data availability in harsh, unattended deployments unlike single-drive solutions.",
        },
        {
          title: "Military-Grade Environmental Resilience",
          desc: "Operates at -40°C to 70°C with 40g shock resistance per MIL-STD-810, outperforming commercial storage by maintaining integrity under physical and thermal stress.",
        },
        {
          title: "Advanced Secure Protocols",
          desc: "Supports AES-256-bit hardware encryption with automated key management and tamper resistance, providing superior protection for classified and sensitive operations without built-in safeguards.",
        },
        {
          title: "High-Speed Versatile I/O",
          desc: "Integrates 1GbE and 10GbE MIL-circular connectors and protocols like BRYCKCP/ISR/SIGINT, allowing faster ingestion and export than legacy VFX storage systems limited to slower interfaces.",
        },
      ],

      deploymentReadyPlatforms: [],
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
