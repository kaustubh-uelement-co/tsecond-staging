"use client";
import { useEffect, useState } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Plus, Minus } from "lucide-react"; // icons
import { useSearchParams, usePathname } from "next/navigation";
import ProductsCategoryPageLayout from "./ProductCategoryPageLayoutV4";
import { defenceText } from "utils/localize";

const tabs = [{ label: "BRYCK-FXR", value: "bryck-fxr" }];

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
