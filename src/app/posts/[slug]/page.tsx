import { Shell } from "../../_portfolio/Shell";
import { Hahmlet } from "next/font/google";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/Markdown";
import Link from "next/link";
import { TableOfContents } from "@/components/TableOfContents";
import { getSiteUrl } from "@/lib/site";
import { extractToc } from "@/lib/toc";
import { getAllPosts, getPostBySlug, openingQuote } from "@/lib/posts";

const headingFont = Hahmlet({ variable: "--post-hahmlet", preload: false, display: "swap" });

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "글을 찾을 수 없음" };
  const url = `${getSiteUrl()}/posts/${slug}`;
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      url,
    },
    twitter: {
      title: post.title,
      description: post.description,
    },
  };
}

function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className={"postTags"}>
      {tags.map((tag) => (
        <li key={tag}>
          <Link href={"/posts?tag=" + encodeURIComponent(tag)}>#{tag}</Link>
        </li>
      ))}
    </ul>
  );
}

export default async function PostPage(props: Props) {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const toc = extractToc(post.content);
  // Show an opening quotation once, in place of the list description.
  const lead = openingQuote(post.content);
  const body = lead
    ? post.content.trimStart().slice(lead.length).trimStart()
    : post.content;

  return (
    <Shell>
      <article className={`reading ${headingFont.variable}`}>
        <h1>{post.title}</h1>
        <div className="tag">
          {post.category && post.category + " · "}
          <time dateTime={post.date}>{post.date.replaceAll("-", ".")}</time>
        </div>
        {lead && (
          <div className="postLead">
            <Markdown content={lead} />
          </div>
        )}
        <div className="postLayout">
          {toc.length > 0 && (
            <>
              <details className="mobileContents group lg:hidden">
                <summary>
                  목차
                  <span
                    aria-hidden="true"
                    className="transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <TableOfContents items={toc} showTitle={false} />
              </details>
              <aside className="sideContents hidden lg:block">
                <div className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto">
                  <TableOfContents items={toc} />
                </div>
              </aside>
            </>
          )}
          <Markdown content={body} />
        </div>
        <TagList tags={post.tags} />
      </article>
      <Link className="entry next" href="/posts">
        All{" "}
        <i aria-hidden="true" className="go not-italic">
          →
        </i>
      </Link>
    </Shell>
  );
}
