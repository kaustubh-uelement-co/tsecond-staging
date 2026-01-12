import { Sitemap } from "./Sitemap";

export const metadata = {
  title: "Sitemap | Tsecond - Products, Solutions & Services",
  description:
    "Explore Tsecond's complete sitemap. Browse our Edge AI products, industry solutions, services and support resources. Find everything you need in one place.",
  alternates: {
    canonical: "https://tsecond.ai/sitemap",
  },
  openGraph: {
    title: "Sitemap | Tsecond - Products, Solutions & Services",
    description:
      "Explore Tsecond's complete sitemap. Browse our Edge AI products, industry solutions, services and support resources. Find everything you need in one place.",
    url: "https://tsecond.ai/sitemap",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecond.ai/landing/metadata-layout.jpg",
        width: 1200,
        height: 630,
        alt: "Tsecond Sitemap - Products, Solutions & Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sitemap | Tsecond - Products, Solutions & Services",
    description:
      "Explore Tsecond's complete sitemap. Browse our Edge AI products, industry solutions, services and support resources. Find everything you need in one place.",
    images: ["https://tsecond.ai/sitemap/landing/metadata-layout.jpg"],
  },
};

export default function Page() {
  return <Sitemap />;
}
