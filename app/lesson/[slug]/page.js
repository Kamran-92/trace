import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/Shell";
import { LessonCompleteButton } from "@/components/ProgressActions";
import { lessons } from "@/lib/data";
import { ArrowRight, ArrowLeft, Clock, Check, Lock, Play } from "lucide-react";

export function generateStaticParams() {
  return Object.keys(lessons).map((slug) => ({ slug }));
}

export default async function LessonPage({ params }) {
  const { slug } = await params;
  const lesson = lessons[slug];
  if (!lesson) notFound();

  return (
    <>
      <header className="lesson-top">
        <Logo />
        <nav>
          <Link href="/explore">Explore</Link>
          <Link href="/repo/react" className="active">Roadmaps</Link>
          <Link href="/my-learning">My learning</Link>
        </nav>
        <Link className="btn" href="/explore">Get started <ArrowRight size={15} /></Link>
      </header>

      <div className="lesson-grid">
        <aside className="lesson-side">
          <h3>{lesson.module}</h3>
          {lesson.sidebar.map((item) => (
            <div key={item.title} className={`lesson-item${item.status === "Locked" ? " dim" : ""}`}>
              <span className={`road-dot${item.status === "In progress" ? " now" : ""}${item.status === "Locked" ? " locked" : ""}`} />
              <span>
                <span className="t">{item.title}</span>
                <span className="s with-ic" style={{ display: "flex" }}><Clock size={11} /> {item.time}</span>
              </span>
              <span className="st with-ic" style={item.status === "Completed" ? { color: "var(--green)" } : {}}>{item.status === "Completed" ? <Check size={12} /> : item.status === "Locked" ? <Lock size={11} /> : <Play size={11} />}{item.status}</span>
            </div>
          ))}
        </aside>

        <main className="lesson-main">
          <h1 id="state-outside-the-function">{lesson.title}</h1>
          <p className="lesson-meta">{lesson.meta}</p>
          <p className="body">{lesson.intro}</p>
          <pre className="code">{lesson.code}</pre>
          <h2 id="a-linked-list-of-hooks">{lesson.heading}</h2>
          <p className="body">{lesson.body}</p>
          <div className="source-card" id="source-reference">
            <div className="k">Source reference</div>
            <div className="path">{lesson.sourcePath}</div>
            <div className="note">{lesson.sourceNote}</div>
          </div>
          <div className="lesson-foot">
            <Link className="btn ghost" href="/repo/react"><ArrowLeft size={15} /> Previous: {lesson.previous}</Link>
            <LessonCompleteButton lessonId={lesson.slug} />
          </div>
        </main>

        <aside className="toc">
          <h3>On this page</h3>
          <a href="#state-outside-the-function" className="active">State outside the function</a>
          <a href="#a-linked-list-of-hooks">A linked list of hooks</a>
          <a href="#source-reference">Source reference</a>
        </aside>
      </div>
    </>
  );
}
