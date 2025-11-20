import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";
import ErrorBoundary from "@components/ErrorBoundary";
import UseCasesPage from "@components/Solutions/UseCasesPage";

export const metadata = {
  title: "Defense & Intelligence Applications | TSecond Use Cases",
  description:
    "Explore how TSecond's AI-driven platforms power distributed command, autonomous navigation, and mission-critical intelligence at the edge — across air, land, sea, space, and cyber domains.",
    alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/solutions",
  },
  openGraph: {
    title: "Defense & Intelligence Applications | TSecond Use Cases",
    description:
      "Explore how TSecond's AI-driven platforms power distributed command, autonomous navigation, and mission-critical intelligence at the edge — across air, land, sea, space, and cyber domains.",
    url: "https://tsecondtest.thedigitaldrift.in/solutions",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/applicationsOPT/Autonomousguidanceandnavi.webp",
        width: 1200,
        height: 630,
        alt: "TSecond Defense and AI Applications",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Defense & Intelligence Applications | TSecond Use Cases",
    description:
      "Explore how TSecond's AI-driven platforms power distributed command, autonomous navigation, and mission-critical intelligence at the edge.",
    images: ["https://tsecondtest.thedigitaldrift.in/applicationsOPT/Autonomousguidanceandnavi.webp"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary fallback={<div>Error loading solutions page</div>}>
        <UseCasesPage />
      </ErrorBoundary>
    </Suspense>
  );
}
