"use client";
import { useEffect, useState } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Plus, Minus } from "lucide-react"; // icons
import { useSearchParams, usePathname } from "next/navigation";
import ProductsCategoryPageLayout from "./ProductCategoryPageLayoutV4";
import { defenceText } from "utils/localize";

const tabs = [
  { label: "BRYCK", value: "bryck" },
  { label: "BRYCK Block", value: "bryck-block" },
  // { label: "BRYCK Mini", value: "bryck-mini" },
  // { label: "BRYCK", value: "bryck" },
];

const ProductsEdgeStorage = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const searchParams = useSearchParams();
  const tabinUrl = searchParams.get("tab");
  const pathname = usePathname();

  const breadObj = {
    home: "/",
    products: "/products",
    [activeTab.label]: "/products/edge-storage",
  };

  const tabContent = {
    BRYCK: {
      category: "Edge Storage",
      to: "/products/edge-storage?tab=bryck",
      image: "/publicOPT/BRYCK_isolated.webp",
      logoimage: "/productsNewOPT/BRYCK-Logo.webp",
      isCube: false,
      datasheet: "/Tsecond_BRYCK_datasheet.pdf",
      description: `BRYCK is a high-performance edge AI platform developed by Tsecond. It combines powerful AI compute capabilities with ultra-fast NVMe SSD storage in a compact, rugged design optimized for real-time AI processing and data management at the edge. The platform enables low-latency, high-throughput inferencing and storage solutions tailored for mission-critical applications in industries such as smart cities, healthcare, ${defenceText()}, aerospace and industrial automation.`,
      accordionData: [
        {
          title: "Storage",
          content: "Up to 1 PB",
        },
        {
          title: "Performance",
          content:
            "Up to 40 GB/s local data access throughput, 15 GB/s network data access throughput",
        },
        {
          title: "Connector Interface",
          content:
            "Rugged – high durability connectors capable of PCIe Gen 4.0 signaling",
        },
        {
          title: "Ports",
          content: "2x 10GbE | 2x 1GbE",
        },
        {
          title: "Dimensions (W x H x D)",
          content: '5" x 5.4" x 10"',
        },
        {
          title: "Weight",
          content: "14 lbs",
        },
        {
          title: "Encryption",
          content: "256 Bit, FIPS-140-3",
        },
        {
          title: "Power",
          content: "520 W (Max)",
        },
      ],
      sections: [
        {
          image: "/productsOPT/subpage/block-image.webp",
          heading: "Powerful Edge AI with Integrated High-Speed Storage",
          subDesc: `"Seamless AI Compute and NVMe Storage in a Compact Design."`,
          texts: [
            {
              title: "AI Performance",
              content: "Up to 1,664 TOPS and 156,000 FPS.",
            },
            {
              title: "Storage Capacity",
              content: "Up to 512 TB NVMe SSD with 20 GB/s throughput.",
            },
            {
              title: "Latency",
              content: " Less than 4.7 milliseconds for immediate AI response.",
            },
            {
              title: "Energy Efficiency",
              content:
                "10.4 TOPS/W, optimized for power-constrained environments.",
            },
          ],
        },
        {
          image: "/productsOPT/subpage/block-u.2-device-ad.webp",
          heading:
            "Rugged and Energy-Efficient Platform for Real-Time AI Processing at the Edge.",
          subDesc:
            '"Designed for Harsh Environments with Advanced Security and Scalability."',
          paragraphs: [
            "The BRYCK Cube is a state-of-the-art edge AI platform delivering an exceptional combination of compute power and ultra-fast, high-capacity NVMe storage within a rugged and compact form factor engineered for harsh environments. Capable of achieving up to 1,664 TOPS of AI performance and operating at frame rates of up to 156,000 FPS with sub-5 millisecond latency, the platform enables real-time AI processing and inferencing directly where data is generated. Its integrated NVMe SSD storage supports up to 512 TB capacity with throughput reaching 20 GB/s, empowered by advanced data de-duplication capabilities to maximize effective storage.",
          ],
          items: [
            {
              title: "Portability",
              content:
                "Extends high-capacity storage to ultra-portable and embedded edge systems.",
            },
            {
              title: "Security",
              content:
                "AES 256-bit hardware encryption, tamper-resistant design, automated key management.",
            },
            {
              title: "Connecitivity",
              content:
                "PCIe Gen 4.0 with support for NFS, SMB, BRYCKCP, SRT, Direct Attached I/O.",
            },
            {
              title: "AI Framework Support",
              content:
                "Compatible with TensorFlow, TensorFlow Lite, Keras, PyTorch, ONNX.",
            },
          ],
        },
      ],
      hero: {
        title: "PETABYTE-CLASS STORAGE, EDGE-READY",
        desc: "Rugged, ultra-portable NVMe storage built for real-time data capture, AI processing and secure mobility from battlefield to cloud.",
        desc2:
          "Up to 1PB capacity. 40 GB/s throughput. Speed big data from the edge to insights with petabyte capability in your palm.",
        desc3: `The BRYCK® Platform is a rugged, portable NVMe storage solution designed for capturing, processing, moving and storing massive datasets at edges, mobile environments and data centers. Available in capacities from 128TB to 1PB, it features a compact form factor weighing just 14 lbs, with PCIe Gen4 support for up to 40 GB/s local throughput and 15 GB/s network access. It includes self-healing software for data protection, AES-256 encryption and compatibility with protocols like NFS, SMB and S3, making it ideal for high-stakes applications in ${defenceText()} and aerospace.`,
      },
      sectionTwo: [
        {
          title: "Edge Deployment in Harsh Environments",
          desc: `BRYCK excels in ${defenceText()} and mobile edge scenarios by offering waterproof, shock-resistant portability that withstands temperatures from -40°C to 70°C in storage and operates up to 30,000 feet altitude, enabling reliable data capture and processing where traditional storage fails.`,
        },
        {
          title: "Secure Data Mobility",
          desc: "With automated AES-256 encryption and tamper-resistant hardware, BRYCK facilitates physical data transport via standard shipping, reducing transfer costs and risks for hyperscaler workloads in federal and aerospace settings.",
        },
        {
          title: "Efficient Scalability for High-Density Storage",
          desc: `Data de-duplication expands effective capacity up to 8x, paired with RAID5/6 protection and 1024 read-only snapshots, making it a perfect fit for building resilient data lakes in manufacturing and ${defenceText()} tech without expansive infrastructure.`,
        },
      ],
      keycapabilities: [
        {
          title: "Ultra-Portable High-Density Design",
          desc: "At the smallest form factor for 1PB-class storage, BRYCK fits in the palm and weighs only 14 pounds, allowing easy deployment in airborne or vehicle-based operations.",
        },
        {
          title: "Blazing-Fast I/O with Onboard Encryption",
          desc: "Delivers 40 GB/s local speeds with hardware-accelerated 256-bit AES encryption, outperforming standard SSDs in encrypted throughput for real-time edge processing.",
        },
        {
          title: "Self-Healing File System",
          desc: "Automatically detects and corrects data corruption with end-to-end consistency, providing superior reliability over conventional storage that requires manual intervention in mission-critical environments.",
        },
        {
          title: "Hot-Pluggable and Versatile Integration",
          desc: "Supports plug-and-play insertion without power cycling and works with existing AMD/Intel servers via PCIe, offering seamless interoperability across UNIX, Windows and Mac systems via multiple protocols.",
        },
        {
          title: "Rugged Tray Systems for Scalable Racks",
          desc: `Tray enables airborne-deployable, vibration-resistant mounting with redundant power and cooling, differentiating it for ${defenceText()} rack integrations compliant with JSS 55555 standards.`,
        },
      ],
      deploymentReadyPlatforms: [],
    },
    "BRYCK Block": {
      category: "Edge Storage",
      to: "/products/edge-storage?tab=bryck-block",
      image: "/publicOPT/block-image.webp",
      secondaryImage: "/productsOPT/bryck-block-e.webp",
      logoimage: "/productsNewOPT/BRYCKBlock_Logo.webp",
      isCube: false,
      datasheet: "/Tsecond_BRYCK Block_Datasheet.pdf",
      description:
        "BRYCK Block U.2 is a modular, high-capacity and fault-tolerant NVMe SSD storage solution specifically designed for AI-driven workloads at the edge. It features a compact U.2 form factor that allows easy integration with existing edge deployments and seamless scalability to meet growing data and processing requirements. Equipped with eight independently managed modular NVMe controllers, BRYCK Block U.2 delivers flexible, high-performance storage optimized for demanding real-time AI applications.",
      accordionData: [
        {
          title: "Capacity",
          content: "64 TB, 128 TB",
        },
        {
          title: "Form Factor",
          content: "U.2",
        },
        {
          title: "Interface",
          content: "NVMe | PCIe",
        },
        {
          title: "Dimensions (WxHxT)",
          content: '2.75" x 3.95" x 0.60"',
        },
        {
          title: "Encryption",
          content: "AES-256 (TCG Opal 2.0)",
        },
        {
          title: "Enclosure",
          content: "Metal Block Cabinet",
        },
        {
          title: "Power",
          content: "25W",
        },
        {
          title: "Operating Temperature",
          content: "0°C to 60°C",
        },
        {
          title: "Non Operating Temperature",
          content: "-40°C to 70°C",
        },
      ],
      sections: [
        {
          image: "/productsOPT/subpage/block-image.webp",
          heading: "BRYCK Block U.2: Modular, Rugged NVMe Storage for Edge AI",
          subDesc: `"Compact 128TB U.2 NVMe SSD with Superior Performance and Resilience."`,
          texts: [
            {
              title: "Storage Capacity",
              content: "128 TB raw storage in a compact U.2 form factor.",
            },
            {
              title: "Modular Architecture",
              content:
                " Eight independent NVMe controllers for scalable performance.",
            },
            {
              title: "Fault Tolerance Options",
              content:
                "Software-configurable RAID-5, RAID-6 and erasure coding for data resilience.",
            },
            {
              title: "High Throughput",
              content:
                "Up to 20 GB/s data transfer rate for real-time edge AI workloads.",
            },
          ],
        },
        {
          image: "/productsOPT/subpage/block-u.2-device-ad.webp",
          heading:
            "Revolutionizing Edge Infrastructure with Fault-Tolerant, Scalable AI Storage",
          subDesc:
            '"Tailored for Mission-Critical AI Workloads in Harsh Environments."',
          paragraphs: [
            `The BRYCK Block U.2 represents a groundbreaking approach to AI-driven edge storage, offering unmatched modularity, resilience and performance in a compact form factor. Designed specifically for the rigorous demands of real-time AI workloads in sectors such as ${defenceText()}, aerospace, industrial automation and critical infrastructure, this solution provides 128 TB of raw NVMe SSD storage capacity. Its eight modular NVMe controllers operate independently, allowing customizable and fault-tolerant configurations through software-controlled RAID-5, RAID-6, or erasure coding. With a data throughput reaching up to 20 GB/s and advanced AES 256-bit encryption, the BRYCK Block U.2 ensures fast, secure data handling and makes it ideal for environments where data integrity and security are paramount.`,
          ],
          items: [
            {
              title: "Security",
              content:
                "AES 256-bit hardware encryption for enterprise-grade data protection.",
            },
            {
              title: "Rugged Design",
              content:
                "Field-replaceable and built to withstand harsh environments and temperature ranges of 0°C to 85°C.",
            },
            {
              title: "Low Power Consumption",
              content: "Maximum 64 W for energy-efficient edge deployments.",
            },
          ],
        },
      ],
      hero: {
        title: "EDGE-READY 128TB NVMe SSD",
        desc: "In the demanding world of mission-critical operations, where data integrity and uninterrupted access define success, BRYCK Block stands as the pinnacle of rugged storage innovation.",
        desc2:
          "World’s first fault-tolerant 128TB U.2 SSD — unbreakable storage for mission-critical edges.",
        desc3: `BRYCK Block is a revolutionary modular NVMe SSD designed for tactical and rugged environments in ${defenceText()}, aerospace, industrial and critical infrastructure sectors. Featuring eight independent NVMe modules within a single U.2 form factor, it delivers 128TB of high-throughput storage with built-in fault tolerance, enabling seamless integration into edge servers, VTX systems and data centers with uninterrupted continuous data access and protection in bandwidth-constrained settings. It operates at just 25W while supporting AES-256 encryption and temperatures from 0°C to 60°C.`,
      },

      sectionTwo: [
        {
          title: "Unmatched Reliability in Harsh Conditions",
          desc: `Ideal for ${defenceText()} and aerospace deployments, BRYCK Block ensures uninterrupted data access and system survivability in contested environments, supporting real-time data processing from battlefield sensors to airborne platforms with no single point of failure.`,
        },
        {
          title: "Scalable Edge Storage Infrastructure",
          desc: "Perfect for industrial and critical infrastructure, its modular design scales to 1PB in 1U servers, handling massive data volumes like over 25,000 hours of HD surveillance footage and years of sensor data from drones and satellites, optimizing space and power in mobile or embedded systems.",
        },
        {
          title: "Secure Data Mobility",
          desc: "Tailored for bandwidth-starved networks, BRYCK Block facilitates secure data offload and transport with software-defined RAID and erasure coding, making it essential for federal and hyperscaler operations requiring high storage utilization and rapid field repairs.",
        },
      ],

      keycapabilities: [
        {
          title: "Modular Eight-Controller Architecture",
          desc: "Unlike single-controller SSDs, BRYCK Block uses eight independent NVMe controllers for true fault tolerance and field-repairability, minimizing downtime in tactical scenarios.",
        },
        {
          title: "Edge-Optimized Ruggedness",
          desc: "Built for tactical use beyond data centers, it withstands up to 60°C operating temperatures and harsh conditions, addressing vulnerabilities of hyperscale SSDs in non-climate-controlled environments.",
        },
        {
          title: "Superior Storage Efficiency",
          desc: "Achieves 99% utilization via erasure coding and RAID 5/6, reducing overhead compared to traditional 96%-storage solutions and enabling petabyte-scale capacity in compact 1U/2U setups.",
        },
        {
          title: "Low-Power, High-Throughput Performance",
          desc: "Delivers 3.5 GB/s sustained throughput at only 25W, outperforming power-hungry alternatives for energy-constrained edge deployments such as aircraft or forward bases.",
        },
        {
          title: "Plug-and-Play Versatility",
          desc: "Seamlessly fits standard U.2 slots across BRYCK Mini, edge servers, VTX and data centers, eliminating costly hardware changes while supporting TCG Opal 2.0 encryption for secure, compliant operations.",
        },
      ],

      deploymentReadyPlatforms: [],
      secondTable: {
        title: "Technical Specifications",
        logo: "/productsNewOPT/BRYCKBlock_E_Logo.webp",
        datasheet: "/Tsecond_BRYCK_Block_E_Datasheet.pdf",
        data: [
          {
            title: "CAPACITY",
            content: "32TB, 16TB, 8TB",
          },
          {
            title: "FLASH TYPE",
            content: "3D TLC",
          },
          {
            title: "FORM FACTOR",
            content: "U.2",
          },
          {
            title: "ENDURANCE",
            content: "1.3 DWPD (@ 3 YEARS)",
          },
          {
            title: "PERFORMANCE (SEQUENTIAL)",
            content: "READ UPTO 14,000 MB/S\nWRITE UPTO 9,000 MB/S",
          },
          {
            title: "PERFORMANCE (RANDOM 4K)",
            content: "READ UPTO 3,000,000 IOPS\nWRITE UPTO 800,000 IOPS",
          },
          {
            title: "COMPLIANCE",
            content: "PCIe GEN 5x4 (HOT-PLUG CAPABLE)",
          },
          {
            title: "DIMENSIONS",
            content: "100.5mm x 69.85mm x 14.8mm",
          },
          {
            title: "PHYSICAL INSERTION CYCLES",
            content: "5000 CYCLES",
          },
          {
            title: "SECURITY",
            content:
              "NVM Format\nSED (TCG Opal2.01/AES-256)\nIntegrated Power loss protection (PLP)",
          },
          {
            title: "RELIABILITY",
            content:
              "ADVANCED LDPC ERROR CORRECTION\nGLOBAL STATIC AND DYNAMIC WEAR LEVELING\nMTBF 2.0 MILLION HOURS",
          },
          {
            title: "POWER CONSUMPTION",
            content: "Idle <5.2 W\nActive <22.7 W",
          },
          {
            title: "POWER MANAGEMENT",
            content: "AUTO IDLE\nTEMPERATURE MONITORING AND THROTTLING",
          },
          {
            title: "WARRANTY",
            content: "3 YEARS",
          },
        ],
      },
    },

    // "BRYCK Mini": {
    //   category: "Edge Storage",
    //   to: "/products/edge-storage?tab=bryck-mini",
    //   image: "/productsOPT/BRYCK-Mini.webp",
    //   logoimage: "/productsNewOPT/BRYCKMini_Logo.webp",
    //   isCube: false,
    //   datasheet: "/Tsecond_BRYCK-Mini2_datasheet.pdf",
    //   description:
    //     "The BRYCK Mini is a groundbreaking edge AI platform that seamlessly integrates cutting-edge AI computation with high-speed NVMe storage in a rugged, portable package well-suited for diverse and challenging environments. Offering up to 832 TOPS of inferencing performance alongside 128 TB of storage throughput at 20 GB/s, it enables real-time AI processing with ultra-low latency of less than 4.7 milliseconds. The platform includes powerful ARM cores and dedicated AI accelerators, supporting popular AI frameworks for flexible deployment.",
    //   accordionData: [
    //     {
    //       title: "Storage",
    //       content: "Up to 512 TB storage",
    //     },
    //     {
    //       title: "CPU",
    //       content: "16 ARM v8.2 + A78 Hercules Cores",
    //     },
    //     {
    //       title: "CPU | Memory",
    //       content: "48 GB",
    //     },
    //     {
    //       title: "Throughput",
    //       content: "5+ GB/s",
    //     },
    //     {
    //       title: "Connector Interface",
    //       content:
    //         "SFP28/ QSFP28 (2x 100 GbE or 8x 25 GbE) RJ45 1x GbE IPMI Serial/MGMT Console",
    //     },
    //     {
    //       title: "Ports",
    //       content: "2x 10GbE | 2x 1GbE",
    //     },
    //     {
    //       title: "Dimension (WxHxL)",
    //       content: '3.0" x 7.0" x 13.5"',
    //     },
    //     {
    //       title: "Weight",
    //       content: "11 lbs",
    //     },
    //     {
    //       title: "Encryption",
    //       content: "AES 256 Bit",
    //     },
    //     {
    //       title: "Power",
    //       content: "260 W (MAX)",
    //     },
    //   ],
    //   sections: [
    //     {
    //       image: "/productsOPT/subpage/block-image.webp",
    //       heading: "Compact and Powerful Edge AI Platform",
    //       subDesc: `"Integrated Compute and High-Speed NVMe Storage in a Portable Design."`,
    //       texts: [
    //         {
    //           title: "AI Performance",
    //           content:
    //             "Up to 832 TOPS with INT8 precision for fast inferencing.",
    //         },
    //         {
    //           title: "Storage Capacity",
    //           content: "Up to 128 TB NVMe SSD with 20 GB/s data throughput.",
    //         },
    //         {
    //           title: "Latency",
    //           content:
    //             "Less than 4.7 milliseconds for responsive edge AI workloads.",
    //         },
    //         {
    //           title: "Compute",
    //           content:
    //             "16 ARM v8.2 + A78 Hercules cores for efficient processing.",
    //         },
    //       ],
    //     },
    //     {
    //       image: "/productsOPT/subpage/block-u.2-device-ad.webp",
    //       heading:
    //         "High-Speed AI Processing and Storage for Rugged Environments",
    //       subDesc:
    //         '"Energy-Efficient and Secure AI Solution for Real-Time Edge Applications."',
    //       paragraphs: [
    //         "The BRYCK Mini is a groundbreaking edge AI platform that seamlessly integrates cutting-edge AI computation with high-speed NVMe storage in a rugged, portable package well-suited for diverse and challenging environments. Offering up to 832 TOPS of inferencing performance alongside 128 TB of storage throughput at 20 GB/s, it enables real-time AI processing with ultra-low latency of less than 4.7 milliseconds. The platform includes powerful ARM cores and dedicated AI accelerators, supporting popular AI frameworks for flexible deployment. Its robust security features, including AES 256-bit encryption and tamper-resistant hardware, safeguard sensitive data at the edge, eliminating risks associated with network-transmitted data.",
    //       ],
    //       items: [
    //         {
    //           title: "Connectivity",
    //           content:
    //             "Supports SFP28/QSFP28 (2x 100Gbe or 8x 25Gbe), RJ45 1Gbe IPMI and Micro USB management console.",
    //         },
    //         {
    //           title: "Portability",
    //           content:
    //             "Rugged, shock-resistant, compact (13.5” x 6” x 3”), lightweight (10 lbs).",
    //         },
    //         {
    //           title: "Data Security",
    //           content:
    //             "AES 256-bit encryption, tamper-resistant hardware, automated key management.",
    //         },
    //       ],
    //     },
    //   ],
    //   hero: {
    //     title: "Capture and Transport Massive Data Securely at the Edge",
    //     desc: "BRYCK Mini is a compact, portable storage system engineered for harsh environments, delivering up to 512TB capacity with low power draw and seamless data movement.",
    //     desc2:
    //       "Its rugged design supports rapid deployment in mobile and edge scenarios, ensuring reliable storage for high-volume data capture without proprietary constraints.",
    //     desc3: `BRYCK Mini delivers portable, rugged storage engineered for extreme environments, capturing and transporting data at the edge with low power efficiency and universal compatibility. This compact platform supports seamless integration via standard protocols like NFS, SMB and S3, ensuring reliable access and self-healing protection for mission-critical operations in ${defenceText()}, aerospace and autonomous systems. With automated encryption and RAID redundancy, it enables safe physical data movement without network dependencies, optimizing deployment in power-limited and denied settings.`,
    //   },

    //   sectionTwo: [
    //     {
    //       title: `${defenceText({
    //         capitalize: true,
    //       })} and Government Data Security`,
    //       desc: `BRYCK Mini excels in secure edge storage for mission-critical operations, providing tamper-resistant encryption and self-healing to protect sensitive data during collection and transport. This fits ${defenceText()} needs by enabling safe physical movement of large datasets, bypassing network vulnerabilities in denied environments.`,
    //     },
    //     {
    //       title: "Aerospace Flight Data Archiving",
    //       desc: "Ideal for capturing vast flight-generated data, BRYCK Mini offers expandable capacities from 64TB to 512TB in a lightweight 11 lb unit, facilitating quick offloading and reuse. Its MIL-STD compliance ensures durability under shock and vibration, making it perfect for airborne storage without compromising accessibility.",
    //     },
    //     {
    //       title: "Autonomous Systems Sensor Storage",
    //       desc: "For vehicles and exploration, BRYCK Mini handles sensor data influx with standard protocols like NFS and S3, supporting RAID configurations for redundancy and fast access. The small form factor suits mobile edges, reducing transport costs while maintaining data integrity in remote operations.",
    //     },
    //   ],

    //   keycapabilities: [
    //     {
    //       title: "Ultra-Portable High-Capacity Design",
    //       desc: "Supports up to 512TB in an 11 lb enclosure, enabling easy physical data transport via standard shipping, far surpassing bulky alternatives in mobility.",
    //     },
    //     {
    //       title: "Rugged Environmental Resilience",
    //       desc: "Operates from 0°C to 60°C with 35g shock and 4.76G vibration tolerance, meeting MIL-STD-810G for deployment in extreme field conditions unlike fragile rack-mount systems.",
    //     },
    //     {
    //       title: "Self-Healing Data Protection",
    //       desc: "Includes automated RAID 0/1/5/6 and hardware AES-256 encryption to prevent data loss from failures, ensuring consistency without manual intervention.",
    //     },
    //     {
    //       title: "Universal Protocol Compatibility",
    //       desc: "Integrates via NFS, SMB, S3 and more, avoiding lock-in and allowing plug-and-play in any IT setup for seamless data access and transfer.",
    //     },
    //     {
    //       title: "Efficient Power Management",
    //       desc: "Advanced algorithms activate only necessary drives, capping at 260W max while delivering 5+ GB/s throughput, optimizing storage in power-constrained edges.",
    //     },
    //   ],
    //   deploymentReadyPlatforms: [],
    // },

    // BRYCK: {
    //   category: "Edge Storage",
    //   to: "/products/edge-storage?tab=bryck",
    //   image: "/publicOPT/BRYCK_isolated.webp",
    //   logoimage: "/productsNewOPT/BRYCK-Logo.webp",
    //   isCube: false,
    //   datasheet: "/Tsecond_BRYCK_datasheet.pdf",
    //   description: `BRYCK is a high-performance edge AI platform developed by Tsecond. It combines powerful AI compute capabilities with ultra-fast NVMe SSD storage in a compact, rugged design optimized for real-time AI processing and data management at the edge. The platform enables low-latency, high-throughput inferencing and storage solutions tailored for mission-critical applications in industries such as smart cities, healthcare, ${defenceText()}, aerospace and industrial automation.`,
    //   accordionData: [
    //     {
    //       title: "Storage",
    //       content: "Up to 1 PB",
    //     },
    //     {
    //       title: "Performance",
    //       content:
    //         "Up to 40 GB/s local data access throughput, 15 GB/s network data access throughput",
    //     },
    //     {
    //       title: "Connector Interface",
    //       content:
    //         "Rugged – high durability connectors capable of PCIe Gen 4.0 signaling",
    //     },
    //     {
    //       title: "Ports",
    //       content: "2x 10GbE | 2x 1GbE",
    //     },
    //     {
    //       title: "Dimensions (W x H x D)",
    //       content: '5" x 5.4" x 10"',
    //     },
    //     {
    //       title: "Weight",
    //       content: "14 lbs",
    //     },
    //     {
    //       title: "Encryption",
    //       content: "256 Bit, FIPS-140-3",
    //     },
    //     {
    //       title: "Power",
    //       content: "520 W (Max)",
    //     },
    //   ],
    //   sections: [
    //     {
    //       image: "/productsOPT/subpage/block-image.webp",
    //       heading: "Powerful Edge AI with Integrated High-Speed Storage",
    //       subDesc: `"Seamless AI Compute and NVMe Storage in a Compact Design."`,
    //       texts: [
    //         {
    //           title: "AI Performance",
    //           content: "Up to 1,664 TOPS and 156,000 FPS.",
    //         },
    //         {
    //           title: "Storage Capacity",
    //           content: "Up to 512 TB NVMe SSD with 20 GB/s throughput.",
    //         },
    //         {
    //           title: "Latency",
    //           content: " Less than 4.7 milliseconds for immediate AI response.",
    //         },
    //         {
    //           title: "Energy Efficiency",
    //           content:
    //             "10.4 TOPS/W, optimized for power-constrained environments.",
    //         },
    //       ],
    //     },
    //     {
    //       image: "/productsOPT/subpage/block-u.2-device-ad.webp",
    //       heading:
    //         "Rugged and Energy-Efficient Platform for Real-Time AI Processing at the Edge.",
    //       subDesc:
    //         '"Designed for Harsh Environments with Advanced Security and Scalability."',
    //       paragraphs: [
    //         "The BRYCK Cube is a state-of-the-art edge AI platform delivering an exceptional combination of compute power and ultra-fast, high-capacity NVMe storage within a rugged and compact form factor engineered for harsh environments. Capable of achieving up to 1,664 TOPS of AI performance and operating at frame rates of up to 156,000 FPS with sub-5 millisecond latency, the platform enables real-time AI processing and inferencing directly where data is generated. Its integrated NVMe SSD storage supports up to 512 TB capacity with throughput reaching 20 GB/s, empowered by advanced data de-duplication capabilities to maximize effective storage.",
    //       ],
    //       items: [
    //         {
    //           title: "Portability",
    //           content:
    //             "Extends high-capacity storage to ultra-portable and embedded edge systems.",
    //         },
    //         {
    //           title: "Security",
    //           content:
    //             "AES 256-bit hardware encryption, tamper-resistant design, automated key management.",
    //         },
    //         {
    //           title: "Connecitivity",
    //           content:
    //             "PCIe Gen 4.0 with support for NFS, SMB, BRYCKCP, SRT, Direct Attached I/O.",
    //         },
    //         {
    //           title: "AI Framework Support",
    //           content:
    //             "Compatible with TensorFlow, TensorFlow Lite, Keras, PyTorch, ONNX.",
    //         },
    //       ],
    //     },
    //   ],
    //   hero: {
    //     title: "PETABYTE-CLASS STORAGE, EDGE-READY",
    //     desc: "Rugged, ultra-portable NVMe storage built for real-time data capture, AI processing and secure mobility from battlefield to cloud.",
    //     desc2:
    //       "Up to 1PB capacity. 40 GB/s throughput. Speed big data from the edge to insights with petabyte capability in your palm.",
    //     desc3: `The BRYCK® Platform is a rugged, portable NVMe storage solution designed for capturing, processing, moving and storing massive datasets at edges, mobile environments and data centers. Available in capacities from 128TB to 1PB, it features a compact form factor weighing just 14 lbs, with PCIe Gen4 support for up to 40 GB/s local throughput and 15 GB/s network access. It includes self-healing software for data protection, AES-256 encryption and compatibility with protocols like NFS, SMB and S3, making it ideal for high-stakes applications in ${defenceText()} and aerospace.`,
    //   },
    //   sectionTwo: [
    //     {
    //       title: "Edge Deployment in Harsh Environments",
    //       desc: `BRYCK excels in ${defenceText()} and mobile edge scenarios by offering waterproof, shock-resistant portability that withstands temperatures from -40°C to 70°C in storage and operates up to 30,000 feet altitude, enabling reliable data capture and processing where traditional storage fails.`,
    //     },
    //     {
    //       title: "Secure Data Mobility",
    //       desc: "With automated AES-256 encryption and tamper-resistant hardware, BRYCK facilitates physical data transport via standard shipping, reducing transfer costs and risks for hyperscaler workloads in federal and aerospace settings.",
    //     },
    //     {
    //       title: "Efficient Scalability for High-Density Storage",
    //       desc: `Data de-duplication expands effective capacity up to 8x, paired with RAID5/6 protection and 1024 read-only snapshots, making it a perfect fit for building resilient data lakes in manufacturing and ${defenceText()} tech without expansive infrastructure.`,
    //     },
    //   ],
    //   keycapabilities: [
    //     {
    //       title: "Ultra-Portable High-Density Design",
    //       desc: "At the smallest form factor for 1PB-class storage, BRYCK fits in the palm and weighs only 14 pounds, allowing easy deployment in airborne or vehicle-based operations.",
    //     },
    //     {
    //       title: "Blazing-Fast I/O with Onboard Encryption",
    //       desc: "Delivers 40 GB/s local speeds with hardware-accelerated 256-bit AES encryption, outperforming standard SSDs in encrypted throughput for real-time edge processing.",
    //     },
    //     {
    //       title: "Self-Healing File System",
    //       desc: "Automatically detects and corrects data corruption with end-to-end consistency, providing superior reliability over conventional storage that requires manual intervention in mission-critical environments.",
    //     },
    //     {
    //       title: "Hot-Pluggable and Versatile Integration",
    //       desc: "Supports plug-and-play insertion without power cycling and works with existing AMD/Intel servers via PCIe, offering seamless interoperability across UNIX, Windows and Mac systems via multiple protocols.",
    //     },
    //     {
    //       title: "Rugged Tray Systems for Scalable Racks",
    //       desc: `Tray enables airborne-deployable, vibration-resistant mounting with redundant power and cooling, differentiating it for ${defenceText()} rack integrations compliant with JSS 55555 standards.`,
    //     },
    //   ],
    //   deploymentReadyPlatforms: [],
    // },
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

export default ProductsEdgeStorage;
