import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import Partners from "../Partners";



export const metadata = {
  title:
    "Tsecond Collaborates with NVIDIA to Advance Security & Mission Critical Intelligence",
  description:
    "With NVIDIA BlueField DPUs and NVIDIA RTX 4000 GPUs, Tsecond delivers accelerated ISR, enabling real-time intelligence and analytics at the edge.",
  alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/solutions/partners",
  },
  openGraph: {
    title:
      "Tsecond Collaborates with NVIDIA to Advance Security & Mission Critical Intelligence",
    description:
      "With NVIDIA BlueField DPUs and NVIDIA RTX 4000 GPUs, Tsecond delivers accelerated ISR, enabling real-time intelligence and analytics at the edge.",
    url: "https://tsecondtest.thedigitaldrift.in/solutions/partners",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/tsecond-nvidia.jpg",
        width: 1200,
        height: 630,
        alt: "Tsecond and NVIDIA Partnership",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tsecond Collaborates with NVIDIA to Advance Security & Mission Critical Intelligence",
    description:
      "With NVIDIA BlueField DPUs and NVIDIA RTX 4000 GPUs, Tsecond delivers accelerated ISR, enabling real-time intelligence and analytics at the edge.",
    images: ["https://tsecondtest.thedigitaldrift.in/tsecond-nvidia.jpg"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Partners />
    </Suspense>
  );
}
