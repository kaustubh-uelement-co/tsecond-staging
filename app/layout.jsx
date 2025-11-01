import "./globals.css";
import { Suspense } from "react";

import NavbarV2 from "@components/global/NavbarV2";
import Footer from "@components/Footer/Footer";
import ScrollToTop from "@components/global/ScrollToTop";

export const metadata = {
  title:
    "Tsecond | World's First AI and Storage Infrastructure in a Compact Form Factor",
  description:
    "Discover Tsecond — the world's first AI and storage infrastructure engineered in a compact, high-performance form factor. Combining compute, storage, and intelligence at the edge, Tsecond empowers real-time analytics, autonomous systems, and mission-critical applications anywhere.",
  keywords:
    "edge AI, compact AI infrastructure, AI storage, real-time analytics, edge computing, mission-critical intelligence, autonomous systems, defense technology, data storage innovation, Tsecond",
  authors: [{ name: "Tsecond Inc." }],
  creator: "Tsecond Inc.",
  publisher: "Tsecond Inc.",
  openGraph: {
    title:
      "Tsecond | World's First AI and Storage Infrastructure in a Compact Form Factor",
    description:
      "Discover Tsecond — the world's first AI and storage infrastructure built for performance, portability, and intelligence at the edge.",
    url: "https://tsecond.ai",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecond.ai/tsecond-logo.png",
        width: 1200,
        height: 630,
        alt: "Tsecond — Compact AI and Storage Infrastructure", 
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tsecond | World's First AI and Storage Infrastructure in a Compact Form Factor",
    description:
      "Experience Tsecond — the world's first AI and storage infrastructure delivering intelligence, storage, and compute in one compact device.",
    images: ["https://tsecond.ai/tsecond-logo.png"],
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
