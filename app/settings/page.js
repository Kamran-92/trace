"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Shell } from "@/components/Shell";
import { RequireAuth, useAuth } from "@/components/Auth";
import { IMG } from "@/lib/images";

function SettingsContent() {
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [bio, setBio] = useState("");
  const [prefs, setPrefs] = useState({ learning: true, roadmaps: true, announcements: false });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const key = user ? `trace-settings-${user.uid}` : null;

  useEffect(() => {
    if (!user) return;
    setDisplayName(user.displayName || "");
    setPhotoURL(user.photoURL || "");
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "{}");
      if (saved.bio) setBio(saved.bio);
      if (saved.prefs) setPrefs(saved.prefs);
    } catch {}
  }, [user, key]);

  const cancel = () => {
    setDisplayName(user?.displayName || "");
    setPhotoURL(user?.photoURL || "");
    setStatus(""); setError("");
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "{}");
      setBio(saved.bio || "");
      if (saved.prefs) setPrefs(saved.prefs);
    } catch {}
  };

  const save = async (e) => {
    e.preventDefault();
    setStatus(""); setError("");
    if (!displayName.trim()) { setError("Display name cannot be empty."); return; }
    if (photoURL && !/^https:\/\//.test(photoURL)) { setError("Profile picture must be an https:// image URL."); return; }
    if (bio.length > 280) { setError("Bio must be 280 characters or less."); return; }
    setSaving(true);
    try {
      const { updateProfile } = await import("firebase/auth");
      await updateProfile(user, { displayName: displayName.trim(), photoURL: photoURL || null });
      localStorage.setItem(key, JSON.stringify({ bio, prefs }));
      setStatus("Settings saved.");
    } catch (err) {
      setError(err?.message || "Could not save settings. Please try again.");
    } finally { setSaving(false); }
  };

  const provider = user?.providerData?.map((p) => p.providerId).join(", ");
  return (
    <Shell active="">
      <h1 className="page-title">Settings</h1>
      <p className="page-sub">Manage your profile and preferences.</p>
      <form className="card settings-card" onSubmit={save}>
        <div className="settings-user">
          <img className="avatar" style={{ width: 64, height: 64 }} src={photoURL || user?.photoURL || IMG["avatar"]} alt="" />
          <div>
            <b>{user?.displayName || "Signed-in user"}</b>
            {user?.email && <p>{user.email}</p>}
            {provider && <p>Provider: {provider}</p>}
          </div>
        </div>
        <label className="settings-field">Display name
          <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} maxLength={80} />
        </label>
        <label className="settings-field">Profile picture URL (https)
          <input value={photoURL} onChange={(e) => setPhotoURL(e.target.value)} placeholder="https://…" />
        </label>
        <label className="settings-field">Bio <span className="settings-note">Saved on this device — Trace has no profile database yet.</span>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} maxLength={280} rows={3} />
        </label>
        <fieldset className="settings-field">
          <legend>Notification preferences <span className="settings-note">Preferences only — notifications are not being delivered yet.</span></legend>
          {[["learning", "Learning updates"], ["roadmaps", "Roadmap updates"], ["announcements", "Platform announcements"]].map(([k, label]) => (
            <label key={k} className="settings-check">
              <input type="checkbox" checked={!!prefs[k]} onChange={(e) => setPrefs({ ...prefs, [k]: e.target.checked })} /> {label}
            </label>
          ))}
        </fieldset>
        {status && <p className="settings-ok" role="status">{status}</p>}
        {error && <p className="settings-err" role="alert">{error}</p>}
        <div className="settings-actions">
          <button className="btn" type="submit" disabled={saving}>{saving ? "Saving…" : "Save Changes"}</button>
          <button className="btn" type="button" onClick={cancel} disabled={saving}>Cancel</button>
          <Link href="/profile">View profile</Link>
        </div>
      </form>
    </Shell>
  );
}
export default function Settings() {
  return <RequireAuth><SettingsContent /></RequireAuth>;
}
