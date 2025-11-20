// For Next.js, use process.env at build time or window.__ENV at runtime
const runtimeEnv =
  typeof window !== "undefined" && window.__ENV ? window.__ENV : {};

const normalizeBaseUrl = (url) => {
  if (!url) return "";
  return url.endsWith("/") ? url.slice(0, -1) : url;
};

// Next.js uses process.env.NEXT_PUBLIC_* for client-side variables
export const API_BASE_URL = normalizeBaseUrl(
  runtimeEnv.NEXT_PUBLIC_API_BASE_URL ??
    process.env.NEXT_PUBLIC_API_BASE_URL ??
    ""
);

export const INTERNAL_SECRET =
  runtimeEnv.NEXT_PUBLIC_INTERNAL_SECRET ??
  process.env.NEXT_PUBLIC_INTERNAL_SECRET ??
  "";

export const RECAPTCHA_SITE_KEY =
  runtimeEnv.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ??
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ??
  "";

export const buildApiUrl = (path = "") => `${API_BASE_URL}${path}`;
