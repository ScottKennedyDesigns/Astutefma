import { useState, type ComponentProps } from "react";

// Large and brand images show their alt text if they fail; icons are hidden.
export function Img(props: ComponentProps<"img">) {
  const [failed, setFailed] = useState(false);
  const { className = "", alt = "", src = "" } = props;
  const isContent = /(feature|article|contact)-image/.test(className) || alt.startsWith("Astute");
  if (failed && isContent) {
    return <span className={`${className} image-fallback`.trim()}>{alt || "Image unavailable"}</span>;
  }
  return <img {...props} src={src} hidden={failed} onError={() => setFailed(true)} />;
}
