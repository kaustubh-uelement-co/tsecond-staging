const runtimeEnv =
  typeof window !== "undefined" && window.__ENV__ ? window.__ENV__ : {};

const buildEnv =
  typeof process !== "undefined" && process.env ? process.env : {};

const readValue = (key, fallback = "") => {
  const runtimeValue = runtimeEnv[key];
  if (runtimeValue !== undefined && runtimeValue !== "") {
    return runtimeValue;
  }

  const builtValue = buildEnv[key];
  if (builtValue !== undefined && builtValue !== "") {
    return builtValue;
  }

  return fallback;
};

const trimTrailingSlash = (value) =>
  typeof value === "string" ? value.replace(/\/+$/, "") : value;

const defaultApiBase =
  (typeof process !== "undefined" && process.env?.NODE_ENV === "production"
    ? ""
    : "http://localhost:5000") || "";

export const API_BASE_URL = trimTrailingSlash(
  readValue("NEXT_PUBLIC_API_BASE_URL", defaultApiBase),
);

export const INTERNAL_SECRET = readValue("NEXT_PUBLIC_INTERNAL_SECRET", "");

export const RECAPTCHA_SITE_KEY = readValue(
  "NEXT_PUBLIC_RECAPTCHA_SITE_KEY",
  "",
);

export const buildApiUrl = (path = "") => {
  if (!path) return API_BASE_URL || "";
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL || ""}${normalizedPath}`;
};
