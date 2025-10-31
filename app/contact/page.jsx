import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const ContactUs = dynamic(() => import("../ContactUs/ContactUs"), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ContactUs />
    </Suspense>
  );
}


