"use client";
import { useState, useEffect, useTransition } from "react";
import { usePathname } from "next/navigation";
import PageLoader from "./PageLoder";
import PageLoader2 from "./PageLoader2";

export default function LayoutPaddingController({ children }) {
  const pathname = usePathname();
  const isLanding = pathname === "/";
  const [landingDone, setLandingDone] = useState(false);
  const [showRouteLoader, setShowRouteLoader] = useState(false);

  // LANDING: 4s fixed animation
  useEffect(() => {
    if (!isLanding) return;
    setLandingDone(false);
    const timer = setTimeout(() => setLandingDone(true), 5000);
    return () => clearTimeout(timer);
  }, [isLanding]);

  useEffect(() => {
    if (isLanding) return;
    
    setShowRouteLoader(true);
    const hideLoader = () => setShowRouteLoader(false);
    
    const maxTimeout = setTimeout(hideLoader, 2000);
    
    return () => {
      clearTimeout(maxTimeout);
    };
  }, [pathname, isLanding]);

  // LANDING
  if (isLanding) {
    return (
      <>
        {!landingDone && <PageLoader isLanding={true} />}
        <main
          style={{
            paddingTop: landingDone ? "var(--navbar-height)" : "0px",
            opacity: landingDone ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          {children}
        </main>
      </>
    );
  }

  // OTHER PAGES
  return (
    <main style={{ paddingTop: "var(--navbar-height)", position: "relative" }}>
      {(showRouteLoader) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white pointer-events-none">
          <PageLoader2 />
        </div>
      )}
      {children}
    </main>
  );
}
