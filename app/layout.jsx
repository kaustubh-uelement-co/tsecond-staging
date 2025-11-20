import "./globals.css";
import { Suspense } from "react";

import NavbarV2 from "@components/global/NavbarV2";
import Footer from "@components/Footer/Footer";
import ScrollToTop from "@components/global/ScrollToTop";
import { Toaster } from "react-hot-toast";
import ClientLayoutWrapper from "@components/global/ClientLayoutWrapper";
import { ThemeProvider } from "@components/context/ThemeContext";
import Script from "next/script";
import RecaptchaProvider from "./RecaptchaProvider";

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
    url: "https://tsecondtest.thedigitaldrift.in/",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in//tsecond-logo.png",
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
    images: ["https://tsecondtest.thedigitaldrift.in//tsecond-logo.png"],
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
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Tsecond Inc.",
              legalName: "Tsecond Inc.",
              url: "https://tsecondtest.thedigitaldrift.in/",
              logo: "https://tsecondtest.thedigitaldrift.in//tsecond-logo-lable.png",
              foundingDate: "2020",
              description:
                "Tsecond designs advanced AI and data infrastructure systems that deliver real-time intelligence and analytics at the edge.",
              sameAs: [
                "https://www.linkedin.com/company/tsecondinc/",
                "http://x.com/tsecondinc",
                "https://www.youtube.com/@TsecondTechnology",
              ],
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "Customer Support",
                  email: "info@tsecond.ai",
                  telephone: "+1 6123 4567",
                  areaServed: ["US", "IN", "Global"],
                  availableLanguage: ["English"],
                },
              ],
              department: [
                {
                  "@type": "Organization",
                  name: "Tsecond Inc. — San Jose Office",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Suite #110, 1735 N 1st St",
                    addressLocality: "San Jose",
                    addressRegion: "CA",
                    postalCode: "95112",
                    addressCountry: "US",
                  },
                  telephone: "+1 6123 4567",
                  email: "info@tsecond.ai",
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 37.3685054,
                    longitude: -121.9179914,
                  },
                  hasMap:
                    "https://www.google.com/maps/place/Tsecond+Inc/@37.3685054,-121.9179914,17z",
                },
                {
                  "@type": "Organization",
                  name: "Tsecond India — Bangalore Office",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress:
                      "3rd Floor, B Wing 20, Salarpuria Sattva Knowledge Court, 21, 7th Cross Rd, Green Domain Layout, EPIP Zone, Brookefield",
                    addressLocality: "Bengaluru",
                    addressRegion: "Karnataka",
                    postalCode: "560048",
                    addressCountry: "IN",
                  },
                  telephone: "+91 11-2345-6789",
                  email: "info@tsecond.ai",
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 12.9743013,
                    longitude: 77.70724,
                  },
                  hasMap:
                    "https://www.google.com/maps/place/Tsecond/@12.9743013,77.7072400,17z",
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Tsecond",
              url: "https://tsecondtest.thedigitaldrift.in/",
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://tsecondtest.thedigitaldrift.in//search?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              itemListElement: [
                {
                  "@type": "SiteNavigationElement",
                  position: 1,
                  name: "Products",
                  url: "https://tsecondtest.thedigitaldrift.in//products/edge-ai?tab=ai-drive",
                },
                {
                  "@type": "SiteNavigationElement",
                  position: 2,
                  name: "Solutions",
                  url: "https://tsecondtest.thedigitaldrift.in//solutions/partners",
                },
                {
                  "@type": "SiteNavigationElement",
                  position: 3,
                  name: "Industries",
                  url: "https://tsecondtest.thedigitaldrift.in//industries/federal-defence",
                },
                {
                  "@type": "SiteNavigationElement",
                  position: 4,
                  name: "About Us",
                  url: "https://tsecondtest.thedigitaldrift.in//about-us",
                },
                {
                  "@type": "SiteNavigationElement",
                  position: 5,
                  name: "Contact",
                  url: "https://https://tsecondtest.thedigitaldrift.in//contact",
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <RecaptchaProvider>
            <ClientLayoutWrapper>
              <Suspense fallback={<div style={{ height: "64px" }}></div>}>
                <NavbarV2 />
              </Suspense>
              <Suspense fallback={null}>
                <ScrollToTop />
              </Suspense>
              <main style={{ paddingTop: "var(--navbar-height)" }}>
                {children}
              </main>
              <Suspense fallback={null}>
                <Footer />
              </Suspense>
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 3000,
                  style: {
                    background: "#333",
                    color: "#fff",
                    borderRadius: "8px",
                  },
                }}
              />
            </ClientLayoutWrapper>
          </RecaptchaProvider>
        </ThemeProvider>
        <Script src="/env-config.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
