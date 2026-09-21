"use client";
import { useEffect, useState } from "react";
import Breadcrumb from "@components/global/Breadcrumb";
import { Plus, Minus } from "lucide-react"; // icons
import { useSearchParams, usePathname } from "next/navigation";
import ProductsCategoryPageLayout from "./ProductCategoryPageLayoutV4";
import { defenceText } from "utils/localize";

const tabs = [{ label: "BRONTO STOR", value: "bronto-stor" }];

const ProductsSoftware = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const searchParams = useSearchParams();
  const tabinUrl = searchParams.get("tab");
  const pathname = usePathname();

  const breadObj = {
    home: "/",
    products: "/products",
    [activeTab.label]: "/products/software",
  };

  const tabContent = {
    "BRONTO STOR": {
      category: "Software",
      to: "/products/software?tab=bronto-stor",
      image: "/dashboarddemoOPT/bronto-stor (2)v2.webp",
      logoimage: "/productsNewOPT/BRONTO_STORlogo.webp",
      datasheets: {
        IN: "/Tsecond_BRONTO-STOR_datasheet_in.pdf",
        US: "/Tsecond_BRONTO-STOR_datasheet_us.pdf",
      },
      description:
        "BRYCK Bronto Stor is a rugged, compact and high-performance AI inferencing platform integrated with high-speed data storage designed for edge environments such as drones, robotics, autonomous vehicles and video cameras. It provides a small form factor solution delivering unmatched edge AI compute with integrated NVMe storage, enabling real-time inference at the edge where data is generated, reducing dependency on cloud connectivity and data centers.",
      accordionData: [
        {
          title: "Storage Node (All Flash)",
          content:
            "2U 4 Node server with up to 1.5 petabytes NVMe storage per server, 2x 100 Gbe Ethernet ports, 256GB memory per node, AMD EPYC 64 core processor",
        },
        {
          title: "Storage Node (Spinning Media)",
          content:
            "2U 4 Node server with up to 250 TB HDD storage per server, 2x 10 Gbe Ethernet ports, 256GB memory per node, AMD EPYC 64 core processor",
        },
        {
          title: "Capacity (All Flash)",
          content: "Minimum 64TB, Maximum 8 Exabyte",
        },
        {
          title: "Capacity (Spinning Media)",
          content:
            "Minimum 64TB, Maximum 8 Exabyte. Optional JBOD up to 9 petabytes",
        },
        {
          title: "Maximum Storage Nodes (All Flash)",
          content: "Up to 8,000 storage nodes",
        },
        {
          title: "Maximum Storage Nodes (Spinning Media)",
          content: "Up to 8,000 storage nodes",
        },
        {
          title: "Data Security & Redundancy (All Flash)",
          content:
            "AES 256bit encryption with Replication / Erasure Coding. Up to 8,000 snapshots supported",
        },
        {
          title: "Data Security & Redundancy (Spinning Media)",
          content:
            "AES 256bit encryption with Replication / Erasure Coding. Up to 8,000 snapshots supported",
        },
        {
          title: "Performance (All Flash)",
          content:
            "30 GB/sec (Scales 10 GB/secs per node addition). Supports up to 10,000 containers",
        },
        {
          title: "Performance (Spinning Media)",
          content:
            "3 GB/sec (Scales 1 GB/sec per node addition). Supports up to 10,000 containers",
        },
        {
          title: "Protocols",
          content: "NVMe-oF, iSCSI, NFS, SMB, RDMA, S3 & POSIX file access",
        },
      ],
      sections: [
        {
          image: "/productsOPT/subpage/block-image.webp",
          heading: "Ultra-Compact Rugged AI Storage for Edge Devices",
          subDesc: `"Optimized for Real-Time AI Workloads in Challenging Environments."`,
          texts: [
            {
              title: "AI Compute Performance",
              content: "104 TOPS optimized for INT8 precision",
            },
            {
              title: "Storage Capacity",
              content: "Up to 64 TB NVMe SSD with 1 GB/s throughput",
            },
            {
              title: "Latency",
              content:
                " Less than 4.7 milliseconds supporting real-time AI inferencing",
            },
            {
              title: "Processor",
              content:
                "6 ARM A78 cores provide efficient AI and compute power.",
            },
          ],
        },
        {
          image: "/productsOPT/subpage/block-u.2-device-ad.webp",
          heading:
            "Powerful and Secure AI Inferencing with Integrated Storage in a Lightweight Form Factor",
          subDesc:
            '"Lightweight Edge AI Platform with Enterprise-Class Security and Reliability."',
          paragraphs: [
            "The BRYCK Bronto Stor is a pioneering edge AI platform designed specifically for compact, high-speed inferencing and storage where size, power and resilience are critical. Catering to use cases such as autonomous drones, smart cameras, industrial robots and mobile AI devices, it delivers 104 TOPS of AI performance with INT8 precision in a rugged, MIL-STD certified enclosure. The integrated NVMe SSD storage provides up to 64 TB capacity with data throughput of 1 GB/s, enabling rapid data access and processing locally to reduce latency and dependence on cloud infrastructure. Equipped with six ARM A78 cores, the platform balances powerful AI computation with efficient energy use, consuming up to 64 watts of power.",
          ],
          items: [
            {
              title: "Security",
              content:
                "AES 256-bit hardware encryption, tamper-resistant hardware.",
            },
            {
              title: "Ruggedness",
              content: "MIL-STD certified, operates from 0°C to 85°C.",
            },
            {
              title: "Portability",
              content:
                "Compact and lightweight, approximately 3.5” x 4.5” x 1.5” and 1 lb in weight.",
            },
            {
              title: "Software Compatibility",
              content:
                "Supports TensorFlow, TensorFlow Lite, Keras, PyTorch, ONNX with pre-trained models and SDK.",
            },
          ],
        },
      ],
      hero: {
        title:
          "Scale Exabyte, Ignite AI: BRONTOSTOR – Unified Storage for the Edge Revolution",
        desc: "Empower exabyte-scale AI and edge computing with hyperconverged, software-defined storage that delivers unmatched performance and flexibility.",
        desc2:
          "BRONTOSTOR powers AI/ML and edge computing with software-defined, hyperconverged storage scaling to 8 exabyte, low-latency access and multi-protocol support on your hardware.",
        desc3: `BRONTOSTOR is a high-performance, distributed data platform designed for AI/ML, cloud and enterprise environments, scaling seamlessly from 64TB to 8 exabyte across up to 8,000 nodes. It supports file, block and object storage under a single global namespace, ensuring low-latency access and high throughput for demanding workloads on customer-chosen hardware like NVMe SSDs or HDDs. Ideal for micro cloud datacenters and edge deployments, it integrates with Linux, Kubernetes and NVIDIA GPU direct storage for real-time analytics in industries such as telecom, manufacturing and ${defenceText()}.`,
      },

      sectionTwo: [
        {
          title: "Edge AI Optimization",
          desc: `BRONTOSTOR excels in compact, low-latency environments like ${defenceText()} and remote operations, providing localized processing with GPU acceleration and up to 30 GB/sec throughput in all-flash setups to support real-time AI/ML inferencing without cloud dependency.`,
        },
        {
          title: "Scalable Hybrid Deployments",
          desc: "For growing enterprises in manufacturing and hyperscalers, its software-defined architecture allows effortless expansion to exabyte while unifying storage protocols (NFS, SMB, S3) across hybrid clouds, reducing complexity in multi-site operations.",
        },
        {
          title: "Secure, Cost-Effective Storage",
          desc: `In high-security sectors like ${defenceText()} electronics, BRONTOSTOR offers AES-256 encryption, up to 8,000 snapshots and erasure coding for data redundancy, running on affordable customer hardware to lower TCO while handling up to 10,000 containers.`,
        },
      ],

      keycapabilities: [
        {
          title: "Massive Exabyte Scalability",
          desc: "Unlike traditional storage, BRONTOSTOR scales to 8 exabyte with a single namespace, supporting 8,000 nodes for seamless growth in AI-driven data lakes without silos.",
        },
        {
          title: "Unified Multi-Protocol Support",
          desc: "It consolidates file, block and object access (including RDMA and POSIX) in one platform, eliminating the need for separate systems and simplifying diverse workloads from containers to REST APIs.",
        },
        {
          title: "Software-Defined Flexibility",
          desc: "Deployable on any hardware (NVMe, SAS/SATA, JBOD), it avoids vendor lock-in, offering easy management and Linux-based operations tailored to custom edge or cloud setups.",
        },
        {
          title: "Superior Performance at Edge",
          desc: "Delivers ultra-low latency with 30 GB/sec in all-flash (scaling 10 GB/sec per node) or 3 GB/sec in HDD modes, optimized for NVIDIA GPU direct storage in AI/ML, outperforming rigid proprietary solutions.",
        },
        {
          title: "Robust Data Protection",
          desc: `Features advanced AES-256 encryption, replication, erasure coding and async replication across sites, providing enterprise-grade security and up to 8,000 snapshots for mission-critical applications like ${defenceText()} storage.`,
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

export default ProductsSoftware;
