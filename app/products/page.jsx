import { Suspense } from "react";
import PageLoader from "@components/global/PageLoader2";
import Products from "./Products";

export const metadata = {
  title: "Products | Tsecond",
  description:
    "Powerful edge hardware and data systems built for fast, reliable AI performance.",
  alternates: {
    canonical: "https://tsecond.ai/products",
  },
  openGraph: {
    title: "Products | Tsecond",
    description:
      "Powerful edge hardware and data systems built for fast, reliable AI performance.",
    url: "https://tsecond.ai/products",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecond.ai/ai-drive-front.png",
        width: 1200,
        height: 630,
        alt: "Products Tsecond",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | Tsecond",
    description:
      "Powerful edge hardware and data systems built for fast, reliable AI performance.",
    images: ["https://tsecond.ai/ai-drive-front.png"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Products />
    </Suspense>
  );
}
