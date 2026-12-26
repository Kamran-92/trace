import Link from "next/link";
import { Shell } from "@/components/Shell";

const PHASES = [
  { title: "1. Foundations", st: "Completed", cls: "done", nodes: [["✓ Python Programming", ""], ["✓ Git & Version Control", ""], ["✓ Linear Algebra & Calculus", ""]] },
  { title: "2. Machine Learning Core", st: "Completed", cls: "done", nodes: [["✓ Data Preprocessing", ""], ["✓ Supervised Learning", ""], ["✓ Unsupervised Learning", ""], ["✓ Model Architecture & Evaluation", ""]] },
  { title: "3. Deep Learning & Neural Networks", st: "Active", cls: "active", nodes: [["✓ Neural Networks Basics", ""], ["★ Transformers & Attention", "current", "45% complete"], ["Natural Language Processing (NLP)", "active", "Next Up"], ["Computer Vision & CNNs", "active"]] },
  { title: "4. Generative AI & LLMs", st: "Locked", cls: "locked", nodes: [["🔒 Prompt Engineering", "locked"], ["🔒 LLM Fine-Tuning", "locked"], ["🔒 RAG & Vector Databases", "locked"]] },
  { title: "5. MLOps & Model Deployment", st: "Locked", cls: "locked", nodes: [["🔒 Model Serving & APIs", "locked"], ["🔒 CI/CD for ML", "locked"], ["🔒 Scale & Monitoring", "locked"]] },
  { title: "6. Advanced AI Systems", st: "Locked", cls: "locked", nodes: [["🔒 Reinforcement Learning (RLHF)", "locked"], ["🔒 Multimodal AI", "locked"]] },
];

export default function Roadmaps() {
  return (
    <Shell active="Roadmaps">
      <div className="road-layout">
        <div>
          <h1 className="page-title">🗺 <span className="grad">Developer Roadmaps</span></h1>
          <p className="page-sub">Interactive step-by-step guides to master roles, track milestones, and advance your skills.</p>
          <div className="path-tabs">
            {["▭ Frontend", "▭ Backend", "🤖 AI Engineer", "</> DevOps", "▭ Full Stack"].map((t) => (
              <Link key={t} href="/roadmaps" className={`path-tab${t.includes("AI Engineer") ? " on" : ""}`}>{t}</Link>
            ))}
            <Link href="/categories" style={{ marginLeft: 10, fontWeight: 600 }}>Browse All Paths →</Link>
          </div>
          <div className="path-meta"><b>AI Engineer Path</b> &nbsp;·&nbsp; Level: Intermediate &nbsp;·&nbsp; 18 / 42 Nodes Completed &nbsp;·&nbsp; ~24h remaining</div>
          {PHASES.map((p) => (
            <section key={p.title} className="phase">
              <h3>{p.title}</h3>
              <div className={`st ${p.cls}`}>{p.st}</div>
              <div className="nodes">
                {p.nodes.map(([label, cls, small], i) => (
                  <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                    {i > 0 && <span className="arrow">→</span>}
                    <span className={`node-chip ${cls}`}>{cls === "current" && <small style={{ color: "#f0abfc", fontWeight: 700 }}>★ CURRENT</small>}{cls === "active" && <small style={{ color: "#c4b5fd", fontWeight: 700 }}>ACTIVE</small>}{label}{small && <small>{small}</small>}</span>
                  </span>
                ))}
              </div>
            </section>
          ))}
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span className="path-tab">＋</span><span className="path-tab">−</span><span className="path-tab">100%</span>
            <span className="path-tab">⛶ Center View</span>
          </div>
        </div>
        <aside className="card glow">
          <h2 style={{ fontSize: 18 }}>Your Path Progress</h2>
          <div className="ring"><div className="ring-in"><div><b className="grad">42%</b><span>18 of 42 Nodes<br />Completed</span></div></div></div>
          <div className="legend">
            <span><span className="dot" style={{ background: "#22d3ee" }} />Completed: <b style={{ color: "#fff" }}>18</b></span>
            <span><span className="dot" style={{ background: "#a855f7" }} />In Progress: <b style={{ color: "#fff" }}>2</b></span>
            <span><span className="dot" style={{ background: "#64748b" }} />Locked: <b style={{ color: "#fff" }}>22</b></span>
          </div>
          <div className="kv">
            <div><span>Time Spent</span><b>32.5 hrs</b></div>
            <div style={{ textAlign: "right" }}><span>Est. Remaining:</span><b>~24 hrs</b></div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", margin: "22px 0 10px", fontSize: 14 }}>
            <b>Milestone 3: Deep Learning</b><span>65%</span>
          </div>
          <div className="bar"><i style={{ width: "65%" }} /></div>
          <h3 style={{ margin: "26px 0 14px", fontSize: 16.5 }}>Recommended Next Lessons</h3>
          <div className="lesson-rec" style={{ borderColor: "#4c2a8f" }}>
            <h4>Attention Mechanisms in Transformers <span style={{ float: "right" }}>→</span></h4>
            <p>45 min · Interactive Lab</p>
            <Link className="btn small" href="/lesson/usestate">Resume Lesson →</Link>
          </div>
          <div className="lesson-rec"><h4>Fine-Tuning Pre-trained LLMs</h4><p style={{ margin: 0 }}>1h 15m · Project · 50 XP</p></div>
          <div className="lesson-rec"><h4>Vector Databases &amp; Semantic Search</h4><p style={{ margin: 0 }}>50 min · Interactive Lab</p></div>
          <div className="reward">
            <span className="medal">🏅</span>
            <div><small>Next Milestone Reward</small><b>Generative AI Specialist Badge</b><br /><span className="xp">+150 XP</span></div>
          </div>
        </aside>
      </div>
    </Shell>
  );
}
