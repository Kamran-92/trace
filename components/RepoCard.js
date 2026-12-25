import Link from "next/link";
export default function RepoCard({repo}){
  return <Link href={`/repo/${repo.slug}`} className="card repo-card">
    <h3>{repo.owner} / {repo.name}</h3><p className="muted">{repo.description}</p>
    <div className="repo-meta"><span><i className="dot" style={{background:repo.langColor}}/>{repo.language}</span><span>★ {repo.starsLabel}</span></div>
    <div className="repo-foot"><span className={repo.difficulty==="Beginner friendly"?"green":"muted"}>{repo.difficulty}</span><span>Roadmap: {repo.lessons} lessons</span></div>
  </Link>;
}
