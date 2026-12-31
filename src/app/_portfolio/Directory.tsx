"use client";
import Link from "next/link";
import { X } from "lucide-react";
import { useSearchParams } from "next/navigation";

import type { SearchablePostMeta } from "@/lib/posts";
import {
  filterPostsByQuery,
  shouldShowTaxonomyFilters,
} from "@/lib/post-search";
import { formatDotDate } from "@/lib/format-date";
import type { ProjectSummary } from "@/lib/projects";

type Props = { posts?: SearchablePostMeta[]; projects?: ProjectSummary[] };
export function Directory(props: Props) {
  const params = useSearchParams();
  return <Listing {...props} query={params.toString()} />;
}

export function Listing({
  posts,
  projects = [],
  query = "",
}: Props & { query?: string }) {
  const params = new URLSearchParams(query);
  const search = posts ? (params.get("q") ?? "") : "";

  const tags = params.getAll("tag");
  const entries = posts ?? projects;
  const options = Array.from(new Set(entries.flatMap((p) => [...p.tags]))).sort(
    (a, b) => a.localeCompare(b, "ko"),
  );
  const filtered = filterPostsByQuery<(typeof entries)[number]>(
    entries.filter(
      (p) => !tags.length || tags.some((t) => p.tags.some((tag) => tag === t)),
    ),
    search,
  );
  const size = posts ? 10 : 5;
  const pages = Math.ceil(filtered.length / size);
  const requested = Number(params.get("page"));
  const page =
    Number.isInteger(requested) && requested > 0
      ? Math.min(requested, pages || 1)
      : 1;
  const visible = filtered.slice((page - 1) * size, page * size);
  function pageHref(n: number) {
    const next = new URLSearchParams(params);
    if (n === 1) next.delete("page");
    else next.set("page", String(n));
    const q = next.toString();
    return (posts ? "/posts" : "/projects") + (q ? "?" + q : "") + "#directory";
  }
  function update(value: string) {
    const name = "tag";
    if (params.has(name, value)) params.delete(name, value);
    else params.append(name, value);
    replaceFilters();
  }
  function replaceFilters() {
    params.delete("page");
    const q = params.toString();
    window.history.replaceState(
      null,
      "",
      window.location.pathname + (q ? "?" + q : ""),
    );
  }
  const active = Boolean(tags.length || search);
  return (
    <section className="directory" id="directory">
      <div className="listingTitle">
        <h1>{posts ? "Posts" : "Projects"}</h1>
        <span aria-live="polite">
          {filtered.length}
          {posts ? "편" : "개"}
        </span>
      </div>
      {posts && (
        <div className="searchLine">
          <input
            aria-keyshortcuts="/"
            id="post-search"
            type="search"
            aria-label="글 검색"
            placeholder="글 검색"
            value={search}
            onChange={(e) => {
              if (e.target.value) params.set("q", e.target.value);
              else params.delete("q");
              replaceFilters();
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape" && !e.nativeEvent.isComposing && !search)
                e.currentTarget.blur();
            }}
          />
          {search ? (
            <button
              type="button"
              className="clearSearch"
              aria-label="검색어 지우기"
              onClick={() => {
                params.delete("q");
                replaceFilters();
                document.getElementById("post-search")?.focus();
              }}
            >
              <X size={15} strokeWidth={1.6} aria-hidden="true" />
            </button>
          ) : (
            <kbd aria-hidden="true">/</kbd>
          )}
        </div>
      )}
      {shouldShowTaxonomyFilters(search) && (
        <details className="filters">
          <summary>{posts ? "Tags" : "Stack"}</summary>
          <div>
            {options.map((t) => (
              <button
                key={t}
                aria-pressed={tags.includes(t)}
                onClick={() => update(t)}
              >
                {posts ? "#" : ""}
                {t}
              </button>
            ))}
          </div>
        </details>
      )}
      {active && (
        <div className="activeFilters">
          {tags.join(" · ")}{" "}
          <button
            onClick={() => {
              window.history.replaceState(null, "", window.location.pathname);
            }}
          >
            초기화
          </button>
        </div>
      )}
      {filtered.length === 0 && <p>조건에 맞는 결과가 없습니다.</p>}
      {visible.map((entry) => (
        <Link
          className={posts ? "entry postEntry" : "entry"}
          key={entry.slug}
          href={(posts ? "/posts/" : "/projects/") + entry.slug}
        >
          <strong>{entry.title}</strong>
          <span>{entry.description}</span>
          {"date" in entry && (
            <time dateTime={entry.date}>
              {[formatDotDate(entry.date), entry.category]
                .filter(Boolean)
                .join(" · ")}
            </time>
          )}
        </Link>
      ))}
      {pages > 0 && (
        <nav
          className="pagination"
          aria-label={posts ? "글 페이지" : "프로젝트 페이지"}
        >
          {page > 1 ? (
            <Link href={pageHref(page - 1)} rel="prev">
              이전
            </Link>
          ) : (
            <span aria-disabled="true">이전</span>
          )}
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
            n === page ? (
              <span key={n} aria-current="page">
                {n}
              </span>
            ) : (
              <Link key={n} href={pageHref(n)}>
                {n}
              </Link>
            ),
          )}
          {page < pages ? (
            <Link href={pageHref(page + 1)} rel="next">
              다음
            </Link>
          ) : (
            <span aria-disabled="true">다음</span>
          )}
        </nav>
      )}
    </section>
  );
}
