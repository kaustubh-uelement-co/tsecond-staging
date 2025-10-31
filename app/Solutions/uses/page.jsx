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

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ApplicationLayout />
    </Suspense>
  );
}
