"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { track } from "../../utils/campaignTracker";

export default function CampaignTracker() {
  const searchParams = useSearchParams();
  const trackedSrcRef = useRef(null);

  useEffect(() => {
    try {
      const src =
        searchParams?.get("src") ||
        (typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("src")
          : null);

      if (src && src !== trackedSrcRef.current) {
        trackedSrcRef.current = src;
        track({ type: "scan", src });
      }
    } catch {
      // Never block page or show errors
    }
  }, [searchParams]);

  return null;
}
