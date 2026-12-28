"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bell, Plus, ChevronDown, Map, Compass, GraduationCap, LayoutGrid, User, BookOpen, LogOut, LogIn, Settings } from "lucide-react";
import { useAuth } from "@/components/Auth";

export default function TopNavActions() {
  const [open, setOpen] = useState(null);
  const [imgError, setImgError] = useState(false);
  const ref = useRef(null);
  const { user, loading, signOut } = useAuth();
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(null); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);
  const toggle = (name) => setOpen(open === name ? null : name);
  const name = user?.displayName || user?.email || "Guest";
  useEffect(() => { setImgError(false); }, [user?.photoURL]);
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join("") || "?";
  return (
    <div className="top-actions" ref={ref}>
      <button className="icon-btn" aria-label="Notifications" aria-haspopup="menu" aria-expanded={open === "bell"} onClick={() => toggle("bell")}><Bell size={19} /></button>
      {open === "bell" && (
        <div className="nav-dropdown" role="menu" aria-label="Notifications">
          <div className="nav-dd-head"><b>Notifications</b></div>
          <p className="nav-dd-empty">No notifications yet.</p>
        </div>
      )}
      <button className="icon-btn" aria-label="Quick actions" aria-haspopup="menu" aria-expanded={open === "plus"} onClick={() => toggle("plus")}><Plus size={19} /><ChevronDown size={13} /></button>
      {open === "plus" && (
        <div className="nav-dropdown" role="menu" aria-label="Quick actions">
          <div className="nav-dd-head"><b>Quick actions</b></div>
          <Link href="/roadmaps" onClick={() => setOpen(null)}><Map size={16} /> Start a roadmap</Link>
          <Link href="/explore" onClick={() => setOpen(null)}><Compass size={16} /> Explore repositories</Link>
          <Link href="/learning" onClick={() => setOpen(null)}><GraduationCap size={16} /> Continue learning</Link>
          <Link href="/categories" onClick={() => setOpen(null)}><LayoutGrid size={16} /> Browse categories</Link>
        </div>
      )}
      <button className="avatar-btn" aria-label="Account menu" aria-haspopup="menu" aria-expanded={open === "profile"} onClick={() => toggle("profile")}>
        {loading ? (
          <span className="avatar avatar-placeholder" aria-hidden="true" />
        ) : user ? (
          user.photoURL && !imgError
            ? <img className="avatar" src={user.photoURL} alt="" referrerPolicy="no-referrer" onError={() => setImgError(true)} />
            : <span className="avatar avatar-initial" aria-hidden="true">{initials}</span>
        ) : (
          <span className="avatar avatar-guest" aria-hidden="true"><User size={19} /></span>
        )}
      </button>
      {open === "profile" && (
        <div className="nav-dropdown" role="menu" aria-label="Account">
          <div className="nav-dd-user"><b>{loading ? "Loading…" : name}</b>{user?.email && <span>{user.email}</span>}{!user && !loading && <span>Not signed in</span>}</div>
          {user ? (<>
            <Link href="/profile" onClick={() => setOpen(null)}><User size={16} /> View profile</Link>
            <Link href="/my-learning" onClick={() => setOpen(null)}><BookOpen size={16} /> My learning</Link>
            <Link href="/roadmaps" onClick={() => setOpen(null)}><Map size={16} /> My roadmaps</Link>
            <Link href="/settings" onClick={() => setOpen(null)}><Settings size={16} /> Settings</Link>
            <button className="nav-dd-btn" onClick={async () => { setOpen(null); await signOut(); }}><LogOut size={16} /> Sign out</button>
          </>) : (
            <Link href="/login" onClick={() => setOpen(null)}><LogIn size={16} /> Sign in</Link>
          )}
        </div>
      )}
    </div>
  );
}
