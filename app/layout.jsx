import "./globals.css";
import { Suspense } from "react";

import NavbarV2 from "@components/global/NavbarV2";
import Footer from "@components/Footer/Footer";
import ScrollToTop from "@components/global/ScrollToTop";

export const metadata = {
  title: "Tsecond | Real-Time Intelligence & Analytics at the Edge",
  description:
    "Tsecond collaborates with NVIDIA to advance security and mission-critical intelligence. Delivering accelerated ISR with NVIDIA BlueField DPUs and RTX 4000 GPUs for real-time intelligence and analytics at the edge.",
  keywords:
    "edge AI, NVIDIA BlueField DPU, NVIDIA RTX 4000, ISR, intelligence surveillance reconnaissance, mission-critical intelligence, edge computing, real-time analytics, tactical edge, defense technology",
  authors: [{ name: "Tsecond Inc." }],
  creator: "Tsecond Inc.",
  publisher: "Tsecond Inc.",
  openGraph: {
    title:
      "Tsecond Collaborates with NVIDIA to Advance Security & Mission Critical Intelligence",
    description:
      "With NVIDIA BlueField DPUs and NVIDIA RTX 4000 GPUs, Tsecond delivers accelerated ISR, enabling real-time intelligence and analytics at the edge.",
    url: "https://tsecond.ai",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecond.ai/tsecond-logo-lable.png",
        width: 1200,
        height: 630,
        alt: "Tsecond + NVIDIA - Real-Time Intelligence at the Edge",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tsecond Collaborates with NVIDIA to Advance Security & Mission Critical Intelligence",
    description:
      "With NVIDIA BlueField DPUs and RTX 4000 GPUs, Tsecond delivers accelerated ISR, enabling real-time intelligence and analytics at the edge.",
    images: ["https://tsecond.ai/tsec-nvidia-v3.png"],
    creator: "@tsecondinc",
    site: "@tsecondinc",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<div style={{ height: "64px" }}></div>}>
          <NavbarV2 />
        </Suspense>
        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>
        <main style={{ paddingTop: "var(--navbar-height)" }}>{children}</main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
