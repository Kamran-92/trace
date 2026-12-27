"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/Auth";

export default function UserGreeting() {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState("Good afternoon");
  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h >= 5 && h < 12 ? "Good morning" : h >= 12 && h < 17 ? "Good afternoon" : "Good evening");
  }, []);
  const name = user?.displayName?.trim() || user?.email?.split("@")[0] || "";
  return <h1 className="learn-title">{name ? `${greeting}, ${name}` : greeting}</h1>;
}
