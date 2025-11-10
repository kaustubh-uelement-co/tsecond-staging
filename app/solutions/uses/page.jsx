import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";


const ApplicationLayout = dynamic(
  () => import("@components/Application/ApplicationLayout"),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

export const metadata = {
  title: "Defense & Intelligence Applications | TSecond Use Cases",
  description:
    "Explore how TSecond's AI-driven platforms power distributed command, autonomous navigation, and mission-critical intelligence at the edge — across air, land, sea, space, and cyber domains.",
    alternates: {
    canonical: "https://tsecondtest.thedigitaldrift.in/solutions/uses",
  },
  openGraph: {
    title: "Defense & Intelligence Applications | TSecond Use Cases",
    description:
      "Explore how TSecond's AI-driven platforms power distributed command, autonomous navigation, and mission-critical intelligence at the edge — across air, land, sea, space, and cyber domains.",
    url: "https://tsecondtest.thedigitaldrift.in/solutions/uses",
    siteName: "TSecond",
    images: [
      {
        url: "https://tsecondtest.thedigitaldrift.in/applications/Autonomousguidanceandnavi.png",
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
    images: ["https://tsecondtest.thedigitaldrift.in/applications/Autonomousguidanceandnavi.png"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ApplicationLayout />
    </Suspense>
  );
}
