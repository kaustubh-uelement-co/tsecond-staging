"use client";
import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import PageLoader from "./PageLoader2";

export default function ClientLayoutWrapper({ children }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const startTimer = setTimeout(() => {
      setLoading(false);
    }, 100);

    return () => clearTimeout(startTimer);
  }, [pathname, searchParams]);

  return (
    <>
      {loading && <PageLoader />}
      {children}
    </>
  );
}
