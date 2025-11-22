(function () {
  window.__ENV__ = {
    NEXT_PUBLIC_API_BASE_URL:
      (window.__ENV__ && window.__ENV__.NEXT_PUBLIC_API_BASE_URL) ||
      "http://localhost:5000",
    NEXT_PUBLIC_INTERNAL_SECRET:
      (window.__ENV__ && window.__ENV__.NEXT_PUBLIC_INTERNAL_SECRET) || "",
    NEXT_PUBLIC_RECAPTCHA_SITE_KEY:
      (window.__ENV__ && window.__ENV__.NEXT_PUBLIC_RECAPTCHA_SITE_KEY) || "",
  };
})();
