import Link from "next/link";
import { Shell } from "@/components/Shell";
import { IMG } from "@/lib/images";
import { Search, Brain, CodeXml, TrendingUp, Cloud, Smartphone, ShieldCheck, Gamepad2, Box, Heart, Star, Users, ArrowRight } from "lucide-react";

const CATS = [
  { cls: "c-purple", Icon: Brain, title: "AI & Machine Learning", desc: "Deep learning, neural networks, LLMs, computer vision, and NLP.", topics: "PyTorch · TensorFlow · LLMs · Computer Vision", repos: "1.4M+ Repositories", learners: "680k+ Active Learners" },
  { cls: "c-blue", Icon: CodeXml, title: "Web Development", desc: "Frontend, backend, full-stack frameworks, APIs, and tooling.", topics: "React · Node.js · TypeScript · Next.js", repos: "3.8M+ Repositories", learners: "1.2M+ Active Learners" },
  { cls: "c-teal", Icon: TrendingUp, title: "Data Science", desc: "Data analysis, statistics, visualization, ETL, and predictive modeling.", topics: "Python · Pandas · R · Data Visualization", repos: "950k+ Repositories", learners: "450k+ Active Learners" },
  { cls: "c-blue", Icon: Cloud, title: "DevOps & Cloud", desc: "CI/CD pipelines, containerization, orchestration, and infrastructure as code.", topics: "Docker · Kubernetes · AWS · Terraform", repos: "1.2M+ Repositories", learners: "510k+ Active Learners" },
  { cls: "c-pink", Icon: Smartphone, title: "Mobile Development", desc: "Native and cross-platform apps for iOS, Android, and wearable devices.", topics: "Flutter · React Native · Swift · Kotlin", repos: "780k+ Repositories", learners: "340k+ Active Learners" },
  { cls: "c-green", Icon: ShieldCheck, title: "Cybersecurity", desc: "Penetration testing, network security, cryptography, and threat analysis.", topics: "Cryptography · SecOps · Pen Testing · AppSec", repos: "460k+ Repositories", learners: "250k+ Active Learners" },
  { cls: "c-purple", Icon: Gamepad2, title: "Game Development", desc: "Game engines, 3D graphics, physics, sound design, and interactive media.", topics: "Unity · Unreal Engine · Godot · C++", repos: "340k+ Repositories", learners: "170k+ Active Learners" },
  { cls: "c-blue", Icon: Box, title: "Blockchain & Web3", desc: "Decentralized apps, smart contracts, consensus protocols, and ledger tech.", topics: "Solidity · Ethereum · Rust · Web3.js", repos: "290k+ Repositories", learners: "135k+ Active Learners" },
  { cls: "c-pink", Icon: Heart, title: "Open Source Tools", desc: "Community utilities, developer tools, libraries, and public good software.", topics: "CLI · Libraries · Developer Tools · Utilities", repos: "2.1M+ Repositories", learners: "820k+ Active Learners" },
];

export default function Categories() {
  return (
    <Shell active="Categories">
      <section className="hero hero-home" style={{ minHeight: 250 }}>
        <img className="hero-img" src={IMG["hero-illustration"]} alt="Chibi cat mascot with visor headset and laptop on a rocky peak under a huge full moon" />
        <div className="hero-in">
          <h1 style={{ fontSize: 48 }}>Explore <span className="grad-p">Categories.</span></h1>
          <p style={{ fontSize: 16.5 }}>Discover repositories, popular topics, learning paths, and open-source projects across every domain.</p>
          <form className="searchbar" action="/explore" method="get">
            <Search size={17} aria-hidden="true" />
            <input name="q" placeholder="Search categories, topics, or tags..." aria-label="Search categories" />
            <button className="btn" type="submit">Search</button>
          </form>
          <div className="chips" style={{ marginTop: 16 }}>
            {["AI", "Web Development", "Python", "React", "Rust", "Kubernetes", "Machine Learning", "Cloud", "Data Science"].map((c) => (
              <Link key={c} className="chip" href={`/explore?q=${encodeURIComponent(c)}`}>{c}</Link>
            ))}
            <Link className="chip" href="/explore">More <ArrowRight size={13} /></Link>
          </div>
        </div>
      </section>
      <div className="cat-cards">
        {CATS.map((c) => (
          <article key={c.title} className={`cat-card ${c.cls}`}>
            <span className="ic"><c.Icon size={38} strokeWidth={1.7} /></span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <div className="topics">{c.topics}</div>
            <div className="stats"><span className="with-ic"><Star size={13} fill="currentColor" /> {c.repos}</span><span className="with-ic"><Users size={14} /> {c.learners}</span></div>
            <Link className="go" href={`/explore?q=${encodeURIComponent(c.title)}`}>Explore Category <ArrowRight size={14} /></Link>
          </article>
        ))}
      </div>
    </Shell>
  );
}
