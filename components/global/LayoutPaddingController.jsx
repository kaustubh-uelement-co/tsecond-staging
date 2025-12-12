"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import PageLoader from "./PageLoder";
import PageLoader2 from "./PageLoader2";

export default function LayoutPaddingController({ children }) {
  const pathname = usePathname();
  const isLanding = pathname === "/";

  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaderDone(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {!loaderDone && (isLanding ? <PageLoader /> : <PageLoader2 />)}

      <main
        style={{
          paddingTop: loaderDone ? "var(--navbar-height)" : "0px",
          opacity: loaderDone ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      >
        {children}
      </main>
    </>
  );
}
