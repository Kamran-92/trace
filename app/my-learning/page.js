"use client";
import Link from "next/link";
import { AppShell } from "@/components/Shell";
import { myLearning, repositories } from "@/lib/data";
import { Pin, Plus, Clock, TrendingUp, Check, ArrowRight, Target, Flame } from "lucide-react";
import UserGreeting from "@/components/UserGreeting";
import { useEffect, useState } from "react";
import { RequireAuth, useAuth } from "@/components/Auth";
import { readProgress, roadmapProgress } from "@/lib/progress";
import { readOnboarding } from "@/lib/onboarding";
import { readSaved, toggleSaved } from "@/lib/saved";
import { roadmapById } from "@/lib/roadmaps";

const active = ["react", "nextjs"].map((s) => repositories.find((r) => r.slug === s));

function MyLearningContent() {
  const { user } = useAuth();
  const [state, setState] = useState({ uid: null, lessons: 0, steps: 0, pct: 0 });
  useEffect(() => {
    if (!user) { setState({ uid: null, lessons: 0, steps: 0, pct: 0 }); return; }
    const p = readProgress(user.uid);
    setState({ uid: user.uid, lessons: p.completedLessons.length, steps: (p.completedSteps || []).length, pct: roadmapProgress(user.uid, roadmapById(readOnboarding(user.uid)?.selectedRoadmap)).pct });
  }, [user]);
  const mine = user && state.uid === user.uid ? state : { lessons: 0, steps: 0, pct: 0 };
  const [pinState, setPinState] = useState({ uid: null, list: [] });
  useEffect(() => { setPinState({ uid: user?.uid || null, list: user ? readSaved(user.uid, "pins") : [] }); }, [user]);
  const pins = user && pinState.uid === user.uid ? pinState.list : [];
  return (
    <AppShell active="Dashboard">
      <UserGreeting />
      <div className="learn-stats">
        <div><b>{mine.pct}%</b><span>Roadmap progress</span></div>
        <div><b>{mine.lessons}</b><span>Lessons completed</span></div>
        <div><b>{mine.steps}</b><span>Steps completed</span></div>
      </div>

      <div className="learn-grid">
        <div className="learn-col">
          <section className="card plan-card">
            <h2 className="with-ic"><Target size={18} color="#a855f7" /> Today’s plan</h2>
            {myLearning.plan.map((p) => (
              <div key={p.title} className="list-row">
                <span><span className="t">{p.title}</span><span className="s" style={{ display: "block" }}>{p.sub}</span></span>
                <span className="r dark with-ic"><Clock size={12} /> {p.time}</span>
              </div>
            ))}
            <Link className="btn" href="/lesson/usestate" style={{ marginTop: 26 }}>Start today’s plan</Link>
          </section>

          <section className="card plan-card challenge">
            <h2 className="with-ic"><Flame size={18} color="#f97316" fill="#f97316" /> Daily source challenge</h2>
            <h3>Find where React schedules an update</h3>
            <p>Intermediate, about 20 min. 7 hours left today.</p>
            <Link className="btn" href="/lesson/usestate">Solve challenge</Link>
          </section>
        </div>

        <div className="learn-col">
          <section className="card plan-card">
            <h2 className="with-ic"><Pin size={17} color="#a855f7" /> Pinned repositories</h2>
            {myLearning.pinned.map((p) => (
              <a key={p.slug} href={`https://github.com/${p.name.replaceAll(" ", "")}`} target="_blank" rel="noopener noreferrer" className="list-row repo-link">
                <span><span className="t">{p.name}</span><span className="s" style={{ display: "block" }}>{p.sub}</span></span>
                
              </a>
            ))}
            
          </section>

          <section className="card plan-card">
            <h2 className="with-ic"><TrendingUp size={18} color="#a855f7" /> Trending articles</h2>
            {myLearning.articles.map((a) => (
              <div key={a.title} className="list-row">
                <span><span className="t">{a.title}</span><span className="s" style={{ display: "block" }}>{a.when}</span></span>
              </div>
            ))}
          </section>
        </div>
      </div>

      <section className="dash-section">
        <h2>Active repositories</h2>
        <div className="active-grid">
          {active.map((repo, i) => (
            <div key={repo.slug} className="card active-card repo-card-link">
              <a className="repo-stretch" href={`https://github.com/${repo.owner}/${repo.name}`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${repo.owner}/${repo.name} on GitHub`} />
              <h3>{repo.owner} / {repo.name}</h3>
              <p className="next">Next: {repo.nextLesson}</p>
              <div className="bar"><i style={{ width: "0%" }} /></div>
              <div className="foot">
                <span>Not started</span>
                <Link className={`btn${i === 0 ? " ghost" : ""}`} href={repo.slug === "react" ? "/lesson/usestate" : `/repo/${repo.slug}`}>Continue <ArrowRight size={14} /></Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="two-lists">
        <div>
          <h2>Recently visited</h2>
          {myLearning.recent.map((r) => (
            <Link key={r.title} href="/lesson/usestate" className="list-row">
              <span><span className="t">{r.title}</span><span className="s" style={{ display: "block" }}>{r.repo}</span></span>
              <span className="r">{r.when}</span>
            </Link>
          ))}
        </div>
        <div>
          <h2>Recommended next</h2>
          {myLearning.recommended.map((r) => (
            <Link key={r.title} href="/lesson/usestate" className="list-row">
              <span><span className="t">{r.title}</span><span className="s" style={{ display: "block" }}>{r.repo}</span></span>
              <span className="r">{r.time}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="milestones">
        <h2>Completed milestones</h2>
        {myLearning.completed.map((m) => (
          <div key={m.title} className="road-item">
            <span className="road-dot" />
            <span><span className="t">{m.title}</span><span className="s" style={{ display: "block" }}>{m.sub}</span></span>
            <span className="st with-ic" style={{ color: "var(--green)" }}><Check size={13} /> Completed</span>
          </div>
        ))}
      </section>
    </AppShell>
  );
}

export default function MyLearning() {
  return <RequireAuth><MyLearningContent /></RequireAuth>;
}
