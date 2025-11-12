import { useEffect } from "react";

export default function useSEO({ title, description, image, url }) {
  console.log({ description });
  
  useEffect(() => {
    if (title) document.title = title;

    const updateMeta = (name, content, attr = "name") => {
      if (!content) return;
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    updateMeta("description", description);
    updateMeta("og:title", title, "property");
    updateMeta("og:description", description, "property");
    updateMeta("og:image", image, "property");
    updateMeta("og:url", url, "property");
    updateMeta("twitter:title", title, "name");
    updateMeta("twitter:description", description, "name");
    updateMeta("twitter:image", image, "name");

    return () => {};
  }, [title, description, image, url]);
}
