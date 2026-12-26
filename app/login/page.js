import Link from "next/link";
import { TopNav, GithubMark } from "@/components/Shell";
import { LoginForm } from "@/components/Widgets";
import { IMG } from "@/lib/images";

export default function Login() {
  return (
    <>
      <TopNav badge backToHub searchPlaceholder="Search courses, roadmaps..." />
      <main className="login-wrap">
        <div className="login-card">
          <section className="login-left">
            <h1>Build. <span className="grad">Learn.</span> Grow.</h1>
            <p>Discover trending repositories, follow learning paths, and explore your developer roadmap — all in one place.</p>
            <img src={IMG["hero-cat"]} alt="Chibi cat with a laptop on a rocky peak under a huge full moon" />
          </section>
          <section className="login-right">
            <div className="brand"><GithubMark /> GitHub <span className="grad-p">Developer Learning Hub</span></div>
            <h2>Welcome Back</h2>
            <p className="sub">Sign in to access your developer learning dashboard</p>
            <Link className="oauth primary" href="/my-learning"><GithubMark /> Sign in with GitHub</Link>
            <Link className="oauth" href="/my-learning"><span style={{ fontWeight: 800 }}><span style={{ color: "#4285f4" }}>G</span></span> Continue with Google</Link>
            <div className="divider">or continue with email</div>
            <LoginForm />
            <p className="login-foot">Don’t have an account? <Link href="/login">Create an account</Link></p>
          </section>
        </div>
      </main>
    </>
  );
}
