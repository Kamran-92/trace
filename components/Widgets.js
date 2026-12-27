"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star, Mail, Lock, Eye, EyeOff, LogOut, LogIn } from "lucide-react";
// Firebase is imported lazily inside handlers (client-side only) so that
// lib/firebase.js Auth initialization never runs during server prerendering.
async function firebaseAuth() {
  const [authModule, { auth }] = await Promise.all([
    import("firebase/auth"),
    import("@/lib/firebase"),
  ]);
  return { ...authModule, auth };
}
import { useAuth } from "@/components/Auth";

export function StarButton({ label = "Star" }) {
  const [starred, setStarred] = useState(false);
  return (
    <button type="button" className={`star-btn${starred ? " starred" : ""}`} onClick={() => setStarred(!starred)}>
      <Star size={14} fill={starred ? "currentColor" : "none"} /> {starred ? "Starred" : label}
    </button>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
  );
}

// Sidebar join-card action: sign-in pill when signed out, account + sign-out
// when signed in. Reuses the existing .signin-pill design.
export function SidebarAuth() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  if (loading) return null;
  if (!user) {
    return (
      <Link className="signin-pill" href="/login"><LogIn size={17} aria-hidden="true" /><span>Sign in</span></Link>
    );
  }
  return (
    <>
      <p style={{ fontSize: 13, margin: "0 0 10px", overflowWrap: "anywhere" }}>
        Signed in as <b>{user.displayName || user.email}</b>
      </p>
      <button
        type="button"
        className="signin-pill"
        onClick={async () => { await signOut(); router.push("/"); router.refresh(); }}
      >
        <LogOut size={16} /><span>Sign out</span>
      </button>
    </>
  );
}

function authErrorMessage(error, provider) {
  switch (error?.code) {
    case "auth/invalid-email": return "Please enter a valid email address.";
    case "auth/missing-password": return "Please enter your password.";
    case "auth/weak-password": return "Password is too weak — use at least 6 characters.";
    case "auth/email-already-in-use": return "An account with this email already exists. Try signing in instead.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password": return "Email or password is incorrect. Please try again.";
    case "auth/user-disabled": return "This account has been disabled.";
    case "auth/too-many-requests": return "Too many attempts. Please wait a moment and try again.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request": return "Sign-in was cancelled before it finished.";
    case "auth/popup-blocked": return "Your browser blocked the sign-in popup. Allow popups and try again.";
    case "auth/account-exists-with-different-credential":
      return "An account already exists with this email using a different sign-in method.";
    case "auth/operation-not-allowed":
      return provider === "GitHub"
        ? "GitHub sign-in is not enabled yet. Enable the GitHub provider in Firebase Console → Authentication → Sign-in method (it needs a GitHub OAuth app's client ID and secret), then try again."
        : "This sign-in method is not enabled in Firebase Console → Authentication → Sign-in method.";
    case "auth/invalid-api-key":
    case "auth/api-key-not-valid.-please-pass-a-valid-api-key.":
      return "Firebase is not configured in this environment. Set the NEXT_PUBLIC_FIREBASE_* variables (see .env.local.example) and restart.";
    case "auth/network-request-failed": return "Network error. Check your connection and try again.";
    default:
      if (error?.message?.startsWith("Firebase is not configured")) return error.message;
      return "Something went wrong. Please try again.";
  }
}

function safeNext() {
  try {
    const next = new URLSearchParams(window.location.search).get("next");
    if (next && next.startsWith("/") && !next.startsWith("//") && next !== "/login") return next;
  } catch {}
  return "/my-learning";
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 18, height: 18, flex: "0 0 18px" }}>
      <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.15-4.05 1.15-3.12 0-5.76-2.11-6.7-4.94H1.3v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1z" />
      <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.3 6.6l4 3.1c.94-2.83 3.58-4.94 6.7-4.94z" />
    </svg>
  );
}

export function AuthPanel() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [mode, setMode] = useState("login"); // login | register | reset
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState(null); // { kind: "error" | "success", text }

  // Already signed in: go straight to the requested page.
  useEffect(() => {
    if (!loading && user) router.replace(safeNext());
  }, [loading, user, router]);

  const finish = (text) => {
    setNote({ kind: "success", text });
    setTimeout(() => router.replace(safeNext()), 700);
  };

  const submit = async (e) => {
    e.preventDefault();
    setNote(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNote({ kind: "error", text: "Please enter a valid email address." });
      return;
    }
    if (mode !== "reset" && password.length < 6) {
      setNote({ kind: "error", text: "Password must be at least 6 characters." });
      return;
    }
    setBusy(true);
    try {
      const fb = await firebaseAuth();
      if (mode === "reset") {
        await fb.sendPasswordResetEmail(fb.auth, email.trim());
        setNote({ kind: "success", text: "Password reset email sent. Check your inbox for the reset link." });
      } else {
        await fb.setPersistence(fb.auth, remember ? fb.browserLocalPersistence : fb.browserSessionPersistence);
        if (mode === "register") {
          await fb.createUserWithEmailAndPassword(fb.auth, email.trim(), password);
          finish("Account created — welcome to Trace! Taking you in…");
        } else {
          await fb.signInWithEmailAndPassword(fb.auth, email.trim(), password);
          finish("Signed in. Taking you to your dashboard…");
        }
      }
    } catch (error) {
      setNote({ kind: "error", text: authErrorMessage(error) });
    } finally {
      setBusy(false);
    }
  };

  const oauth = async (providerName) => {
    setNote(null);
    setBusy(true);
    try {
      const fb = await firebaseAuth();
      await fb.setPersistence(fb.auth, fb.browserLocalPersistence);
      const provider = providerName === "Google" ? new fb.GoogleAuthProvider() : new fb.GithubAuthProvider();
      await fb.signInWithPopup(fb.auth, provider);
      finish(`Signed in with ${providerName}. Taking you in…`);
    } catch (error) {
      setNote({ kind: "error", text: authErrorMessage(error, providerName) });
    } finally {
      setBusy(false);
    }
  };

  const switchMode = (nextMode) => { setMode(nextMode); setNote(null); };

  return (
    <>
      <button type="button" className="oauth primary auth-gh-btn" disabled={busy} onClick={() => oauth("GitHub")}>
        <GithubIcon /> Sign in with GitHub
      </button>
      <button type="button" className="oauth auth-google-btn" disabled={busy} onClick={() => oauth("Google")}>
        <GoogleIcon /> Continue with Google
      </button>
      <div className="divider">or continue with email</div>
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <div className="in"><Mail size={16} /><input id="email" type="email" placeholder="name@example.com" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        </div>
        {mode !== "reset" && (
          <div className="field">
            <label htmlFor="password">Password</label>
            <div className="in">
              <Lock size={16} />
              <input id="password" type={show ? "text" : "password"} placeholder="••••••••" autoComplete={mode === "register" ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} required />
              <button type="button" className="icon-btn" aria-label="Show password" onClick={() => setShow(!show)}>{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>
            </div>
          </div>
        )}
        {mode === "login" && (
          <div className="form-row">
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}><input type="checkbox" style={{ accentColor: "#2563eb" }} checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
            <a href="#forgot" onClick={(e) => { e.preventDefault(); switchMode("reset"); }}>Forgot password?</a>
          </div>
        )}
        <button className="signin-btn" type="submit" disabled={busy}>
          {busy ? "Please wait…" : mode === "register" ? "Create Account" : mode === "reset" ? "Send Reset Email" : "Sign In"}
        </button>
        {note && <div className={`demo-note${note.kind === "error" ? " auth-error" : ""}`} role={note.kind === "error" ? "alert" : "status"}>{note.text}</div>}
      </form>
      {mode === "login" ? (
        <p className="login-foot">Don’t have an account? <a href="#register" onClick={(e) => { e.preventDefault(); switchMode("register"); }}>Create an account</a></p>
      ) : (
        <p className="login-foot">Already have an account? <a href="#login" onClick={(e) => { e.preventDefault(); switchMode("login"); }}>Sign in</a></p>
      )}
    </>
  );
}
