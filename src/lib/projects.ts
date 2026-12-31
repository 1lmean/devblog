import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const directory = path.join(process.cwd(), "content/projects");

export type ProjectSummary = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
};

export type Project = ProjectSummary & {
  order: number;
  period: string;
  heading?: string;
  content: string;
  thumbnail: string;
  tech: string[];
  images: { src: string; comment: string }[];
  url?: string;
  github?: string;
};

function readProject(slug: string): Project {
  const { data, content } = matter(
    fs.readFileSync(path.join(directory, slug + ".md"), "utf8"),
  );
  const {
    title,
    description,
    period,
    tags = [],
    order = 100,
    images = [],
    thumbnail = "",
    heading,
    url,
    github,
  } = data;
  if (
    ![title, description, period].every(
      (v) => typeof v === "string" && v.trim(),
    ) ||
    !Array.isArray(tags) ||
    !tags.every((v) => typeof v === "string") ||
    !Number.isFinite(order) ||
    !Array.isArray(images) ||
    !images.every(
      (v) => typeof v?.src === "string" && typeof v.comment === "string",
    ) ||
    !content.trim()
  )
    throw new Error("Invalid project metadata or content: " + slug);
  return {
    slug,
    title,
    description,
    period,
    tags,
    tech: tags,
    order,
    images,
    thumbnail,
    heading,
    url,
    github,
    content,
  };
}
function slugs() {
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.slice(0, -3));
}
export function getProjectSummaries(): ProjectSummary[] {
  return slugs()
    .map(readProject)
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug))
    .map(({ slug, title, description, tags }) => ({
      slug,
      title,
      description,
      tags,
    }));
}
export function getProjectBySlug(slug: string) {
  return slugs().includes(slug) ? readProject(slug) : undefined;
}
