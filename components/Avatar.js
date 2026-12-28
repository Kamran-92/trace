"use client";
import { useState } from "react";

// Real GitHub owner avatar with a letter-tile fallback if the image fails.
export default function Avatar({ owner, src, size = 40, round = false, className = "" }) {
  const [failed, setFailed] = useState(false);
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
