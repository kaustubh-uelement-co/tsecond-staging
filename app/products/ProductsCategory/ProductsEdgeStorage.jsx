"use client";
import { useEffect, useState } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Plus, Minus } from "lucide-react"; // icons
import { useSearchParams, usePathname } from "next/navigation";
import ProductsCategoryPageLayout from "./ProductCategoryPageLayoutV4";
import { defenceText } from "utils/localize";

const tabs = [
  { label: "BRYCK", value: "bryck" },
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
