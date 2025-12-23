import { Sitemap } from "./Sitemap";

export const metadata = {
  title: "Sitemap | Tsecond - Products, Solutions & Services",
  description:
    "Explore Tsecond's complete sitemap. Browse our Edge AI products, industry solutions, services and support resources. Find everything you need in one place.",
  alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/sitemap",
  },
  openGraph: {
    title: "Sitemap | Tsecond - Products, Solutions & Services",
    description:
      "Explore Tsecond's complete sitemap. Browse our Edge AI products, industry solutions, services and support resources. Find everything you need in one place.",
    url: "https://tsecondtest.thedigitaldrift.in/sitemap",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/landing/fnd2.jpeg",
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
    images: ["https://tsecondtest.thedigitaldrift.in/sitemap/landing/fnd2.jpeg"],
  },
};

export default function Page() {
  return <Sitemap />;
}
