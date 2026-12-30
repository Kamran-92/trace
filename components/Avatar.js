"use client";
import { useEffect, useRef, useState } from "react";

// Real GitHub owner avatar with a letter-tile fallback if the image fails.
// Also catches failures that happened before hydration (complete + no pixels).
export default function Avatar({ owner, src, size = 40, round = false, className = "" }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    setFailed(false);
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [owner, src]);
  const url = src || `https://github.com/${owner}.png?size=80`;
  const style = { width: size, height: size, borderRadius: round ? "50%" : 9, flex: `0 0 ${size}px` };
  if (failed || !owner) {
    return (
      <span className={`avatar-fallback ${className}`} style={style} aria-hidden="true">
        {(owner || "?").charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    <img
      ref={ref}
      className={className}
      src={url}
      alt={`${owner} on GitHub`}
      width={size}
      height={size}
      loading="lazy"
      referrerPolicy="no-referrer"
      style={{ ...style, objectFit: "cover" }}
      onError={() => setFailed(true)}
    />
  );
}
