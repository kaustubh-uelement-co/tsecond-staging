import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const SolutionPage = dynamic(() => import("../SolutionPage"), { ssr: false });

const industriesData = {
  "federal-defence": {
    title: "Federal & Defence  | Tsecond",
    description:
      "Mission-critical compute, storage, and AI systems for defense and federal operations. Built for DDIL and air-gapped environments.",
    image:
      "https://tsecondtest.thedigitaldrift.in/landing/fnd3.jpg",
    url: "https://tsecondtest.thedigitaldrift.in/industries/federal-defence",
  },
  "enterprise": {
    title: "Enterprise  | Tsecond",
    description:
      "Enterprise-grade data infrastructure and AI platforms for modern organizations, enabling scalability, security, and innovation.",
    image:
      "https://tsecondtest.thedigitaldrift.in/industries/enterprise1.jpg",
    url: "https://tsecondtest.thedigitaldrift.in/industries/enterprise",
  },
  "media-entertainment": {
    title: "Media & Entertainment  | Tsecond",
    description:
      "High-performance data and AI systems powering post-production, real-time rendering, and content delivery workflows.",
    image:
      "https://tsecondtest.thedigitaldrift.in/industries/media-banner2.jpeg",
    url: "https://tsecondtest.thedigitaldrift.in/industries/media-entertainment",
  },
  "aerospace": {
    title: "Aerospace  | Tsecond",
    description:
      "Ruggedized computing and AI storage systems designed for aerospace missions, autonomy, and extreme reliability.",
    image:
      "https://tsecondtest.thedigitaldrift.in/industries/aerohero.jpg",
    url: "https://tsecondtest.thedigitaldrift.in/industries/aerospace",
  },
  "manufacturing": {
    title: "Manufacturing  | Tsecond",
    description:
      "Edge AI and industrial data infrastructure enabling smart factories, predictive analytics, and secure automation.",
    image:
      "https://tsecondtest.thedigitaldrift.in/images/manufacturing-hero.webp",
    url: "https://tsecondtest.thedigitaldrift.in/industries/manufacturing",
  },
  "energy": {
    title: "Energy | Tsecond",
    description:
      "AI-driven and edge computing solutions powering energy, oil, and utility sectors with real-time intelligence and resilience.",
    image:
      "https://tsecondtest.thedigitaldrift.in/industries/energy3.jpg",
    url: "https://tsecondtest.thedigitaldrift.in/industries/energy",
  },
};

const defaultMeta = {
  title: "Industries We Serve | Tsecond",
  description:
    "Explore how Tsecond empowers industries with high-performance data and intelligence solutions.",
  image:
    "https://tsecondtest.thedigitaldrift.in/industries/media-banner2.jpeg",
  url: "https://tsecondtest.thedigitaldrift.in/industries",
};

export async function generateMetadata({ params }) {
  const id = params.id;
  const data = industriesData[id] || defaultMeta;

  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: data.url,
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: data.url,
      siteName: "Tsecond",
      images: [
        {
          url: data.image,
          width: 1200,
          height: 630,
          alt: data.title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
      images: [data.image],
    },
  };
}

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <SolutionPage />
    </Suspense>
  );
}
