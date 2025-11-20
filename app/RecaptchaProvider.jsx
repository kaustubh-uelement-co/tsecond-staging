"use client";

import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { RECAPTCHA_SITE_KEY } from "utils/runtimeEnv";

export default function RecaptchaProvider({ children }) {
  const reCaptchaKey =
    RECAPTCHA_SITE_KEY || process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  console.log("reCAPTCHA Key:", reCaptchaKey);
  console.log("Key length:", reCaptchaKey?.length);
  console.log("Key type:", typeof reCaptchaKey);

  if (!reCaptchaKey || reCaptchaKey === "undefined" || reCaptchaKey === "") {
    console.error("reCAPTCHA site key is missing or invalid!");
    return <>{children}</>;
  }

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={reCaptchaKey.trim()} // Trim any whitespace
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
