"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function StarButton({ label = "Star" }) {
  const [starred, setStarred] = useState(false);
  return (
    <button type="button" className={`star-btn${starred ? " starred" : ""}`} onClick={() => setStarred(!starred)}>
      ★ {starred ? "Starred" : label}
    </button>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [note, setNote] = useState(false);
  const [show, setShow] = useState(false);
  const submit = (e) => { e.preventDefault(); setNote(true); setTimeout(() => router.push("/my-learning"), 900); };
  return (
    <form onSubmit={submit}>
      <div className="field">
        <label htmlFor="email">Email address</label>
        <div className="in"><span>✉</span><input id="email" type="email" placeholder="name@example.com" autoComplete="email" /></div>
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <div className="in">
          <span>🔒</span>
          <input id="password" type={show ? "text" : "password"} placeholder="••••••••" autoComplete="current-password" />
          <button type="button" className="icon-btn" aria-label="Show password" onClick={() => setShow(!show)}>👁</button>
        </div>
      </div>
      <div className="form-row">
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}><input type="checkbox" style={{ accentColor: "#8b5cf6" }} /> Remember me</label>
        <a href="#forgot" onClick={(e) => e.preventDefault()}>Forgot password?</a>
      </div>
      <button className="signin-btn" type="submit">Sign In</button>
      {note && <div className="demo-note">Demo sign-in — no credentials are stored. Taking you to your learning dashboard…</div>}
    </form>
  );
}
