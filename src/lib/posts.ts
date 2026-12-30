import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { markdownToSearchText } from "@/lib/post-search";

/** 글 원본: content/posts/<slug>.md — 파일 이름이 곧 URL(/posts/<slug>)이다. */
const POSTS_DIR = path.join(process.cwd(), "content/posts");
/** 초안: git에 올리지 않으며 개발 서버에서만 미리 볼 수 있다. */
const DRAFTS_DIR = path.join(process.cwd(), "content/drafts");

export type PostMeta = {
  title: string;
  date: string;
  description?: string;
  slug: string;
  tags: string[];
  category?: string;
  featured?: boolean;
};

export type SearchablePostMeta = PostMeta & { searchText: string };

export type Post = PostMeta & { content: string };

type PostFile = Post & { published: boolean };

/**
 * 본문 이미지는 GitHub에서도 보이도록 저장소 경로로 적고, 사이트에서는 /images로 바꿔 서빙한다.
 * - ../../public/images/... (새 글)
 * - https://raw.githubusercontent.com/1lmean/devblog/main/public/images/... (기존 글)
 */
function toSiteImagePaths(markdown: string): string {
  return markdown.replace(
    /(!\[[^\]]*\]\()(?:\.\.\/\.\.\/public|https:\/\/raw\.githubusercontent\.com\/1lmean\/devblog\/main\/public)(\/images\/)/g,
    "$1$2",
  );
}

/** YAML이 따옴표 없는 날짜를 Date로 읽어도 YYYY-MM-DD 문자열로 맞춘다. */
function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return value ? String(value) : "";
}

function listPostFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((name) => name.endsWith(".md"));
}

function readPostFile(dir: string, fileName: string): PostFile {
  const { data, content } = matter(fs.readFileSync(path.join(dir, fileName), "utf-8"));
  const date = toDateString(data.date);
  const published = data.published !== false;
  if (published && (!data.title || !date)) {
    throw new Error(`${fileName}: title과 date는 필수입니다.`);
  }

  return {
    slug: fileName.replace(/\.md$/, ""),
    title: String(data.title ?? fileName),
    date,
    description: data.description ? String(data.description) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    category: data.category ? String(data.category) : undefined,
    featured: data.featured === true,
    published,
    content: toSiteImagePaths(content),
  };
}

function toMeta({ slug, title, date, description, tags, category, featured }: PostFile): PostMeta {
  return { slug, title, date, description, tags, category, featured };
}

/** 발행된 글을 최신순으로 읽는다. `published: false`인 초안은 빠진다. */
function readPublishedPosts(): PostFile[] {
  return listPostFiles(POSTS_DIR)
    .map((name) => readPostFile(POSTS_DIR, name))
    .filter((post) => post.published)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export async function getAllPosts(): Promise<PostMeta[]> {
  return readPublishedPosts().map(toMeta);
}

export function openingQuote(content: string) {
  return content.match(/^\s*((?:>[^\n]*(?:\n|$))+)(?=\s*\n|$)/)?.[1];
}

export async function getSearchablePosts(): Promise<SearchablePostMeta[]> {
  return readPublishedPosts().map((post) => ({
    ...toMeta(post),
    description: markdownToSearchText(openingQuote(post.content) ?? ""),
    searchText: markdownToSearchText([post.description, post.content].join("\n")),
  }));
}

/** 초안은 개발 서버에서만 주소로 직접 열어 미리 볼 수 있다. */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const isDev = process.env.NODE_ENV === "development";
  const fileName = `${slug}.md`;
  const dir = (isDev ? [POSTS_DIR, DRAFTS_DIR] : [POSTS_DIR]).find((candidate) =>
    listPostFiles(candidate).includes(fileName),
  );
  if (!dir) return null;

  const post = readPostFile(dir, fileName);
  if (!post.published && !isDev) return null;
  return { ...toMeta(post), content: post.content };
}

export async function getAllTags(): Promise<string[]> {
  const tags = readPublishedPosts().flatMap((post) => post.tags);
  return [...new Set(tags)].sort((a, b) => a.localeCompare(b, "ko"));
}

export async function getAllCategories(): Promise<string[]> {
  const categories = readPublishedPosts().flatMap((post) => (post.category ? [post.category] : []));
  return [...new Set(categories)].sort((a, b) => a.localeCompare(b, "ko"));
}
