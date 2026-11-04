const API = "https://api.tsecondresearch.org/campaign/event_tck";

/**
 * Returns the session ID (sid) stored in localStorage under 'ts_sid'.
 * If not present, generates a new random UUID (version 4) and stores it.
 * If localStorage is unavailable, blocked, or throws, returns null to skip tracking.
 */
export function getSid() {
  if (typeof window === "undefined") return null;
  try {
    let sid = localStorage.getItem("ts_sid");
    if (!sid) {
      if (
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
      ) {
        sid = crypto.randomUUID();
      } else {
        // Fallback UUID v4 for environments where crypto.randomUUID is not available
        sid = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
          const r = (Math.random() * 16) | 0;
          const v = c === "x" ? r : (r & 0x3) | 0x8;
          return v.toString(16);
        });
      }
      localStorage.setItem("ts_sid", sid);
    }
    return sid;
  } catch {
    // If storage is unavailable / blocked, skip tracking for that visitor
    return null;
  }
}

/**
 * Send fire-and-forget event to Tsecond campaign tracking API.
 * Never blocks the page or shows errors to the visitor.
 */
export function track(body) {
  if (typeof window === "undefined") return;
  const sid = getSid();
  if (!sid) return;

  try {
    fetch(API, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sid, ...body }),
    }).catch(() => {});
  } catch {
    // Fire-and-forget
  }
}

/**
 * Normalizes a job title or slug to lowercase letters, digits, - or _, max 150 chars.
 */
export function toCareerSlug(titleOrSlug) {
  if (!titleOrSlug) return "";
  return String(titleOrSlug)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/_+/g, "_")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 150);
}

/**
 * Helper to record a role page view (career_view).
 */
export function trackCareerView(titleOrSlug) {
  const careerSlug = toCareerSlug(titleOrSlug);
  if (!careerSlug) return;
  track({
    type: "career_view",
    careerSlug,
  });
}

/**
 * Helper to record when visitor first interacts with the application form (application_started).
 */
export function trackApplicationStarted(titleOrSlug) {
  const careerSlug = toCareerSlug(titleOrSlug);
  if (!careerSlug) return;
  track({
    type: "application_started",
    careerSlug,
  });
}

/**
 * Helper to record career application success (career_apply).
 */
export function trackCareerApply(titleOrSlug) {
  const careerSlug = toCareerSlug(titleOrSlug);
  if (!careerSlug) return;
  track({
    type: "career_apply",
    careerSlug,
  });
}

// Expose track on window in browser for dev testing if available
if (typeof window !== "undefined") {
  window.__trackCampaignEvent = track;
}
