"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Shell } from "@/components/Shell";
import { RequireAuth, useAuth } from "@/components/Auth";
import { readProgress } from "@/lib/progress";
import UserAvatar from "@/components/UserAvatar";

function ProfileContent() {
  const { user } = useAuth();
  const [state, setState] = useState({ uid: null, progress: null });
  useEffect(() => { setState({ uid: user?.uid || null, progress: user ? readProgress(user.uid) : null }); }, [user]);
  const progress = user && state.uid === user.uid ? state.progress : null;
  return (
    <Shell active="">
      <h1 className="page-title">Your Profile</h1>
      <p className="page-sub">Your account and learning progress.</p>
      <section className="card" style={{ maxWidth: 640, padding: 28 }}>
        <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <UserAvatar size={72} />
          <div>
            <h2 style={{ margin: 0 }}>{user?.displayName || "Signed-in user"}</h2>
            {user?.email && <p style={{ color: "var(--muted)", margin: "6px 0 0" }}>{user.email}</p>}
          </div>
        </div>
        {progress && (
          <div style={{ marginTop: 26, display: "grid", gap: 10 }}>
            <p style={{ margin: 0 }}><b>{progress.completedLessons.length}</b> lessons completed</p>
            <p style={{ margin: 0 }}><b>{(progress.completedSteps || []).length}</b> steps completed</p>
            {progress.currentLesson && <p style={{ margin: 0 }}>Current lesson: <Link href={`/lesson/${progress.currentLesson}`}>{progress.currentLesson}</Link></p>}
          </div>
        )}
        <div style={{ marginTop: 26, display: "flex", gap: 12 }}>
          <Link className="btn" href="/my-learning">My learning</Link>
          <Link className="btn" href="/roadmaps">My roadmaps</Link>
        </div>
      </section>
    </Shell>
  );
}
export default function Profile() {
  return <RequireAuth><ProfileContent /></RequireAuth>;
}
