"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/Auth";

// Shared signed-in user avatar: real photo, else blue initial fallback. Never broken.
export default function UserAvatar({ size = 38, className = "avatar" }) {
  const { user, loading } = useAuth();
  const [imgError, setImgError] = useState(false);
  useEffect(() => { setImgError(false); }, [user?.photoURL, user?.uid]);
  const style = { width: size, height: size, fontSize: Math.round(size * 0.42) };
  if (loading || !user) return <span className={`${className} avatar-placeholder`} style={style} aria-hidden="true" />;
  if (user.photoURL && !imgError) {
    return <img className={className} style={{ width: size, height: size }} src={user.photoURL} alt="" referrerPolicy="no-referrer" onError={() => setImgError(true)} />;
  }
  const initial = (user.displayName || user.email || "?").trim().charAt(0).toUpperCase();
  return <span className={`${className} avatar-initial`} style={style} aria-hidden="true">{initial}</span>;
}
