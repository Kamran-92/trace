import Link from "next/link";
import { Shell } from "@/components/Shell";
import { IMG } from "@/lib/images";

const COURSES = [
  { title: "GitHub Copilot: AI-Powered Development", level: "Intermediate", meta: "🕐 3.5 hrs • 12 lessons", img: IMG["course-1"], foot: "Start Course →", rating: "★ 4.9 (12.4k)" },
  { title: "Advanced Git: Branching, Merging & Rebase", level: "Advanced", meta: "🕐 4 hrs • 15 lessons", img: IMG["course-2"], foot: "Resume Course →", progress: 42 },
  { title: "GitHub Security: CodeQL & Dependabot", level: "Advanced", meta: "🕐 3 hrs • 10 lessons", img: IMG["course-3"], foot: "Start Course →" },
  { title: "GitHub Actions: Core Fundamentals", level: "Beginner", meta: "🕐 2.5 hrs • 8 lessons", img: IMG["course-4"], foot: "Start Course →" },
  { title: "Open Source Contribution Essentials", level: "Beginner", meta: "🕐 2 hrs • 6 lessons", img: IMG["course-5"], foot: "Start Course →" },
  { title: "Building GitHub Apps & Integrations", level: "Intermediate", meta: "🕐 5 hrs • 18 lessons", img: IMG["course-6"], foot: "Start Course →" },
];

export default function Learning() {
  return (
    <Shell active="Learning">
      <h1 className="page-title" style={{ fontSize: 29 }}>Learning &amp; Courses Hub</h1>
      <p className="page-sub">Master essential developer skills with hands-on courses, interactive labs, and paths.</p>
      <div className="learn-top">
        <section className="continue">
          <img className="art" src={IMG["astronaut"]} alt="Astronaut Octocat with a laptop" />
          <div className="continue-in">
            <div className="eyebrow">CONTINUE LEARNING</div>
            <h2>Mastering GitHub Actions &amp; CI/CD Workflows</h2>
            <span className="level">Intermediate</span>
            <div style={{ display: "flex", justifyContent: "space-between", margin: "20px 0 10px", fontSize: 14 }}>
              <span>Lesson 12 of 18 &nbsp;•&nbsp; 68% Completed</span>
              <span className="stars-today" style={{ padding: "2px 10px", fontSize: 12 }}>68%</span>
            </div>
            <div className="bar" style={{ maxWidth: 460 }}><i style={{ width: "68%" }} /></div>
            <p className="muted" style={{ margin: "18px 0 8px", fontSize: 14 }}>Automate testing, build pipelines, and deploy directly to cloud environments.</p>
            <p className="muted" style={{ fontSize: 13.5, marginBottom: 20 }}>🕐 2.5 hrs remaining &nbsp;•&nbsp; Last active yesterday</p>
            <Link className="btn" href="/lesson/usestate">Resume Course →</Link>
          </div>
        </section>
        <aside className="card">
          <h3 style={{ fontSize: 16 }}>Daily Streak &amp; Achievements</h3>
          <p style={{ marginTop: 12, fontSize: 14 }}>14 Day Streak 🔥</p>
          <div className="streak-days">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <div key={d}><div className="d">🔥</div><span>{d}</span></div>
            ))}
          </div>
          <p style={{ marginTop: 16, fontSize: 14 }}>Achievements</p>
          <div className="achieve">
            <div><div className="a">🎖</div><span>CI/CD Master</span></div>
            <div><div className="a">⚡</div><span>Git Wizard</span></div>
            <div><div className="a">🏆</div><span>Open Source Hero</span></div>
          </div>
          <p style={{ fontSize: 14, marginBottom: 10 }}>Level 8 &nbsp;•&nbsp; 2,450 / 3,000 XP</p>
          <div className="bar"><i style={{ width: "82%" }} /></div>
        </aside>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14, marginBottom: 20 }}>
        <div className="chips">
          {["All Courses (28)", "GitHub Actions", "Git & Workflows", "AI & Copilot", "DevOps", "Security", "Open Source", "Advanced"].map((c, i) => (
            <Link key={c} href="/learning" className={`chip${i === 0 ? " on" : ""}`}>{c}</Link>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <form action="/explore" method="get" className="top-search" style={{ marginLeft: 0, width: 210 }}>
            <span>⌕</span><input name="q" placeholder="Search courses..." aria-label="Search courses" />
          </form>
          <div className="selects"><select aria-label="Sort courses"><option>Sort by: Popular</option><option>Sort by: Newest</option><option>Sort by: Shortest</option></select></div>
        </div>
      </div>

      <div className="course-grid">
        {COURSES.map((c) => (
          <article key={c.title} className="course">
            <div className="top">
              <div>
                <h3>{c.title}</h3>
                <span className={`level${c.level === "Beginner" ? " beginner" : ""}`}>{c.level}</span>
                <p className="meta">{c.meta}</p>
              </div>
              <img src={c.img} alt="" />
            </div>
            <div className="foot">
              {c.progress
                ? <span style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 400, fontSize: 13 }}>42% Completed <span className="bar" style={{ width: 90, display: "inline-block" }}><i style={{ width: "42%" }} /></span></span>
                : <Link href="/lesson/usestate">{c.foot}</Link>}
              {c.progress && <Link href="/lesson/usestate">{c.foot}</Link>}
              {c.rating && <span className="rating">{c.rating}</span>}
            </div>
          </article>
        ))}
      </div>
    </Shell>
  );
}
