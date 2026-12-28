"use client";
import { useAuth } from "@/components/Auth";

export default function WelcomeGreeting() {
  const { user, loading } = useAuth();
  const name = !loading && user ? (user.displayName || "").trim() : "";
  return (
    <h1 className="page-title" style={{ fontSize: 33 }}>
      {name ? <>Welcome back, <span className="grad-p">{name.split(/\s+/)[0]}!</span></> : "Welcome back!"}
    </h1>
  );
}
