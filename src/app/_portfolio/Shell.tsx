import { Interactions } from "./Interactions";
import Link from "next/link";
import { getProjectSummaries } from "@/lib/projects";
import "./portfolio.css";
import "./reading.css";
import "./motion.css";
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="portfolio">
      <header>
        <Link href="/">
          한선민<span>Software Engineer</span>
        </Link>
        <nav aria-label="주 메뉴">
          <Link href="/projects">Projects</Link>
          <Link href="/posts">Posts</Link>
        </nav>
      </header>
      {children}
      <Interactions />
    </main>
  );
}
export function List() {
  const cases = getProjectSummaries();
  return (
    <section>
      <h2>Projects</h2>
      {cases.map((c) => (
        <Link key={c.slug} href={"/projects/" + c.slug} className="entry">
          {c.title}
          <span>{c.description}</span>
        </Link>
      ))}
    </section>
  );
}
