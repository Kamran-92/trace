import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GithubMark } from "@/components/Shell";
import { AuthPanel } from "@/components/Widgets";
import { IMG } from "@/lib/images";

export default function Login() {
  return (
    <div className="auth-page">
      <header className="auth-topbar">
        <Link href="/" className="auth-topbar-brand">
          <img className="brand-logo" src={IMG["trace-logo-nav"]} alt="Trace" />
          <span className="auth-topbar-name">Trace</span>
          <span className="auth-topbar-sep" aria-hidden="true">|</span>
          <span className="auth-topbar-sub">Developer Learning Hub</span>
        </Link>
        <Link href="/" className="auth-topbar-back">
          Back to Hub <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </header>

      <main className="auth-split">
        <section className="auth-left">
          <img
            className="auth-left-art"
            src={IMG["hero-cutout"]}
            alt="Chibi cat with a laptop on a rocky peak under a huge full moon"
          />
          <div className="auth-left-copy">
            <h1>
              Build. <span className="auth-accent">Learn. Grow.</span>
            </h1>
            <p>
              Discover trending repositories, follow learning paths, and explore
              your developer roadmap — all in one place.
            </p>
          </div>
        </section>

        <section className="auth-right">
          <div className="auth-form-wrap">
            <div className="auth-brand">
              <img className="brand-logo" src={IMG["trace-logo-nav"]} alt="Trace" />
              <span>Trace</span>
              <span className="auth-brand-sub">Developer Learning Hub</span>
            </div>
            <h2>Welcome back</h2>
            <p className="auth-sub">
              Sign in to access your developer learning dashboard
            </p>
            <AuthPanel />
          </div>
        </section>
      </main>
    </div>
  );
}
