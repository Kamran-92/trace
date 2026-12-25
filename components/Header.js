"use client";
import Link from "next/link"; import { usePathname } from "next/navigation";
export default function Header(){
  const path=usePathname();
  const cls=(p)=> path===p || (p==="/explore" && path.startsWith("/repo")) || (p==="/repo/react" && path.startsWith("/lesson")) ? "navlink active" : "navlink";
  return <header className="header"><div className="wrap header-in">
    <Link href="/" className="logo"><span className="logo-mark">⑂</span> trace</Link>
    <nav><Link className={cls("/explore")} href="/explore">Explore</Link><Link className={cls("/repo/react")} href="/repo/react">Roadmaps</Link><Link className={cls("/my-learning")} href="/my-learning">My learning</Link></nav>
    <Link href="/explore" className="btn btn-black">Get started →</Link>
  </div></header>;
}
