const runtimeEnv =
  typeof window !== "undefined" && window.__ENV ? window.__ENV : {};

const loadViteEnv = () => {
  try {
    return import.meta.env || {};
  } catch (error) {
    return {};
  }
};

const normalizeBaseUrl = (url) => {
  if (!url) return "";
  return url.endsWith("/") ? url.slice(0, -1) : url;
};

const viteEnv = loadViteEnv();

export const API_BASE_URL = normalizeBaseUrl(
  runtimeEnv.VITE_API_BASE_URL ?? viteEnv.VITE_API_BASE_URL ?? ""
);

export const INTERNAL_SECRET =
  runtimeEnv.VITE_INTERNAL_SECRET ?? viteEnv.VITE_INTERNAL_SECRET ?? "";

export const buildApiUrl = (path = "") => `${API_BASE_URL}${path}`;
