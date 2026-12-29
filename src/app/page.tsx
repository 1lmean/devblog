import fs from "node:fs";
import Link from "next/link";
import { BlogFrame } from "./BlogFrame";
import { formatDotDate } from "@/lib/format-date";
import { getAllPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import styles from "./home.module.css";

export default async function Home() {
  const posts = await getAllPosts();
  const recent = posts.slice(0, 5);
  const featured = recent.find((post) => post.featured) ?? recent[0];
  const counts = new Map<string, number>();
  for (const { category } of posts) {
    if (category) counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  const project = projects[0];
  const bio = fs.readFileSync("content/bio.txt", "utf8").trim();

  return (
    <BlogFrame>
      <main className={styles.grid}>
        <h1>
          dig in the <em>hard way.</em>
        </h1>
        <Link href="/about" className={styles.bio}>
          <small>(About) @1lmean</small>
          <p>{bio}</p>
        </Link>
        {recent.map((post, index) => (
          <Link
            key={post.slug}
            href={`/posts/${post.slug}`}
            className={styles.post}
            data-slot={index}
          >
            <small>
              {formatDotDate(post.date)} · {post.category}
            </small>
            <h2
              data-short={post.title.length <= 5}
              className={post === featured ? styles.featured : undefined}
            >
              {post.title}
            </h2>
            {post.description && <p>{post.description}</p>}
          </Link>
        ))}
        <aside className={styles.note}>
          <small>(Note)</small>
          <p>Using AI as a tool — never as the point.</p>
        </aside>
        <Link href="/posts" className={styles.archive}>
          <small>(Category)</small>
          {[...counts]
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([name, count]) => (
              <span key={name}>
                {name} {count}
              </span>
            ))}
          <u>View all posts ({posts.length})</u>
        </Link>
        {project && (
          <Link href={`/projects/${project.slug}`} className={styles.project}>
            <small>(Project) {project.tech.join(" · ")}</small>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
          </Link>
        )}
      </main>
    </BlogFrame>
  );
}
