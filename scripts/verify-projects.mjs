import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

import matter from "gray-matter";
import { readdirSync } from "node:fs";

const projects = readdirSync("content/projects").filter((file) =>
  file.endsWith(".md"),
);
for (const slug of ["kolas", "item", "airport", "hmcpt", "gcs"])
  assert.ok(projects.includes(slug + ".md"));
for (const file of projects) {
  const { data, content } = matter(
    readFileSync("content/projects/" + file, "utf8"),
  );
  assert.ok(
    data.title && data.description && data.period && content.trim(),
    file,
  );
  const ids = Array.from(content.matchAll(/^## .*?\(#[^)]+\)/gm), (m) =>
    m[0].split("(#").pop(),
  );
  assert.equal(new Set(ids).size, ids.length, file);
  for (const { src, comment } of data.images ?? [])
    assert.ok(comment && existsSync("public" + src), src);
}
const { data } = matter(readFileSync("content/projects/hmcpt.md", "utf8"));
assert.equal(data.images.length, 4);
assert.ok(data.tags.includes("Next.js") && data.tags.includes("TypeScript"));
const filterSource = readFileSync("src/components/ProjectsFilter.tsx", "utf8");
assert.equal(existsSync("src/components/ProjectCard.tsx"), true);
assert.equal(existsSync("src/app/projects/[slug]/page.tsx"), true);

const cardSource = readFileSync("src/components/ProjectCard.tsx", "utf8");
assert.match(cardSource, /next\/link/);
assert.match(cardSource, /next\/image/);
assert.match(cardSource, /href=\{`\/projects\/\$\{project\.slug\}`\}/);
assert.match(cardSource, /project\.thumbnail/);
assert.match(cardSource, /project\.url/);
assert.match(cardSource, /project\.description/);
assert.match(cardSource, /project\.tech\.map/);
assert.doesNotMatch(cardSource, /<time|dateTime|formatPostDate/);

assert.match(filterSource, /import \{ ProjectCard \}/);
assert.match(filterSource, /<ProjectCard[\s\S]*project=\{project\}/);

const detailSource = readFileSync("src/app/projects/[slug]/page.tsx", "utf8");
assert.match(detailSource, /generateStaticParams/);
assert.match(detailSource, /getProjectBySlug/);
assert.match(detailSource, /post\.slug\.startsWith\(`\$\{project\.slug\}-`\)/);
assert.doesNotMatch(detailSource, /<Image[\s\S]*project\.thumbnail/);
assert.match(detailSource, /project\.images\.map/);
assert.match(detailSource, /image\.comment/);
assert.match(detailSource, /title="Related posts"/);
assert.match(detailSource, /<PostRow[^>]*post=\{post\}/);
const rowSource = readFileSync("src/components/PostRow.tsx", "utf8");
assert.ok(rowSource.includes(`/posts/\${post.slug}`));
