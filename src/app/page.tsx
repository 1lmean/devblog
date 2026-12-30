import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { formatDotDate } from "@/lib/format-date";
import { Shell, List } from "./_portfolio/Shell";
export const metadata = {
  title: { absolute: "한선민 · Software Engineer | 1lmean" },
  description:
    "영상 분석, 관제 웹앱과 공공조달 AI를 개발한 한선민의 프로젝트와 기술 글입니다.",
};
export default async function Home() {
  const posts = await getAllPosts();
  const recent = posts.slice(0, 5);
  const featured = recent.find((p) => p.featured) ?? recent[0];
  return (
    <Shell>
      <section>
        <h2>Now</h2>
        <p>
          CCTV 영상 분석 모델과 실시간 관제 웹앱을 개발했습니다. 지금은 세모에서
          공공조달 견적 AI의 성능을 검증하고 물품 데이터를 정리합니다.
        </p>
      </section>
      <List />
      <section>
        <h2>Posts</h2>
        {recent.map((post) => (
          <Link className="entry" key={post.slug} href={"/posts/" + post.slug}>
            {post.title}
            <span>
              {post === featured ? "추천 · " : ""}
              {formatDotDate(post.date)} · {post.category}
            </span>
          </Link>
        ))}
        <Link className="more" aria-label="전체 글 보기" href="/posts">
          All{" "}
          <i aria-hidden="true" className="go not-italic">
            →
          </i>
        </Link>
      </section>
      <section>
        <h2>Experience</h2>
        <p>
          엔씨하이 · AI 성능 평가 <span>2026.08 – 현재</span>
        </p>
        <p>
          넥스리얼 · 컴퓨터 비전, 프론트엔드 <span>2020.04 – 2025.09</span>
        </p>
      </section>
      <section className="moreLinks">
        <h2>More</h2>
        <nav aria-label="More">
          <a href="https://github.com/1lmean">GitHub</a>
          <a href="mailto:seonmin0215@icloud.com">Email</a>
          <a href="/rss.xml">RSS</a>
        </nav>
      </section>
    </Shell>
  );
}
