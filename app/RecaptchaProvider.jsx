"use client";

import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { RECAPTCHA_SITE_KEY } from "utils/runtimeEnv";

const sanitizeKey = (value) => {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return trimmed && trimmed !== "undefined" ? trimmed : "";
};

const resolveReCaptchaKey = () => {
  if (typeof window !== "undefined") {
    const runtimeKey =
      window.__ENV__?.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
      window.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    const sanitizedRuntimeKey = sanitizeKey(runtimeKey);
    if (sanitizedRuntimeKey) return sanitizedRuntimeKey;
  }

  const buildTimeKey = sanitizeKey(RECAPTCHA_SITE_KEY);
  if (buildTimeKey) return buildTimeKey;

  return sanitizeKey(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY);
};

export default function RecaptchaProvider({ children }) {
  const reCaptchaKey = resolveReCaptchaKey();

  if (!reCaptchaKey) {
    console.error("reCAPTCHA site key is missing or invalid!");
    return <>{children}</>;
  }

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={reCaptchaKey}
      scriptProps={{
        async: true,
        defer: true,
        appendTo: "head",
      }}
    >
      {children}
    </GoogleReCaptchaProvider>
  );
}
