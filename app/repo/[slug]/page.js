import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/Shell";
import Avatar from "@/components/Avatar";
import { StepMarkButton } from "@/components/ProgressActions";
import { repositories, dashboardStages, repoPath, roadmap } from "@/lib/data";
import { CodeXml, Square, Layers, Check, Lock, ArrowRight } from "lucide-react";
const STAGE_ICONS = { Beginner: CodeXml, Intermediate: Square, Advanced: Layers };

export function generateStaticParams() {
  return repositories.map((r) => ({ slug: r.slug }));
}

export default async function RepoPage({ params }) {
  const { slug } = await params;
  const repo = repositories.find((r) => r.slug === slug);
  if (!repo) notFound();
  const isReact = slug === "react";

  return (
    <AppShell active="Explore">
      <h1 className="repo-title"><a className="repo-link" style={{ display: "flex", alignItems: "center", gap: 16 }} href={`https://github.com/${repo.owner}/${repo.name}`} target="_blank" rel="noopener noreferrer"><Avatar owner={repo.owner} size={52} />{repo.owner} / {repo.name}</a></h1>
      <p className="repo-sub">{repo.longDescription}</p>
      <div className="stat-row">
        <div className="stat"><b>{repo.starsLabel}</b><span>Stars</span></div>
        <div className="stat"><b>{repo.forks}</b><span>Forks</span></div>
        <div className="stat"><b>{repo.contributors}</b><span>Contributors</span></div>
        <div className="stat"><b>{repo.license}</b><span>License</span></div>
      </div>

      <div className="overall">
        <div className="row">
          <span>Overall progress</span>
          <span>{repo.progress}%, {repo.completedLessons} of {repo.lessons} lessons</span>
        </div>
        <div className="bar"><i style={{ width: `${repo.progress}%` }} /></div>
      </div>

      <section className="continue-card">
        <div>
          <div className="k">Continue learning</div>
          <h2>{repo.nextLesson}</h2>
          <p>{isReact ? "How hooks work, lesson 2 of 4. About 12 minutes left." : `${repo.lessons} lessons, ${repo.hours} hours. ${repo.difficulty}.`}</p>
        </div>
        <Link className="btn" href="/lesson/usestate">Resume lesson <ArrowRight size={15} /></Link>
      </section>

      <section className="dash-section">
        <h2>Stages</h2>
        <div className="stages">
          {dashboardStages.map((s) => (
            <div key={s.title} className="stage-cell">
              <span className="ic">{(() => { const I = STAGE_ICONS[s.title] || Layers; return <I size={26} color="#c084fc" strokeWidth={1.9} />; })()}</span>
              <h3>{s.title}</h3>
              <p>{s.sub}</p>
              <div className="bar"><i style={{ width: `${s.progress}%` }} /></div>
              <div className="pct">{s.progress}%</div>
            </div>
          ))}
        </div>
      </section>

      <section className="dash-section">
        <h2>{isReact ? "React repo path" : `${repo.name} repo path`}</h2>
        <div className="path">
          {repoPath.map((s) => (
            <div key={s.id} className="path-step">
              <div className={`path-dot${s.status === "current" ? " current" : ""}${s.status === "locked" ? " locked" : ""}`}>
                {s.status === "completed" ? <Check size={22} strokeWidth={3} /> : s.status === "locked" ? <Lock size={18} /> : s.n}
              </div>
              <div className="num">{s.n}</div>
              <div className="ttl">{s.title}</div>
              {s.status === "completed" && <span className="path-btn done"><Check size={14} /> Completed</span>}
              {s.status === "current" && <StepMarkButton stepId={s.id} />}
              {s.status === "locked" && <span className="path-btn locked"><Lock size={12} /> Locked</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="dash-section">
        <h2>Roadmap</h2>
        <div className="road-cols">
          {roadmap.map((col) => (
            <div key={col.level} className="road-col">
              <div className="head"><h3>{col.level}</h3><span className="count">{col.done} of {col.total}</span></div>
              <div className="bar"><i style={{ width: `${col.progress}%` }} /></div>
              {col.items.map((item) => (
                <div key={item.title} className={`road-item${item.status === "Locked" ? " dim" : ""}`}>
                  <span className={`road-dot${item.status === "In progress" ? " now" : ""}${item.status === "Locked" ? " locked" : ""}`} />
                  <span>
                    <span className="t">{item.title}</span>
                    <span className="s" style={{ display: "block" }}>{item.lessons} lesson{item.lessons > 1 ? "s" : ""}</span>
                  </span>
                  <span className="st" style={item.status === "Completed" ? { color: "var(--green)" } : {}}>{item.status}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
