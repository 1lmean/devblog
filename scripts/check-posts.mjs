/** content/posts의 프론트매터와 이미지 경로를 검사한다. `pnpm posts:check` */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const POSTS_DIR = "content/posts";
const CATEGORIES = ["FE", "ML", "Infra/Tools", "Review"];
const LOCAL_IMAGE = /^(?:\.\.\/\.\.\/public|https:\/\/raw\.githubusercontent\.com\/1lmean\/devblog\/main\/public)(\/images\/.+)$/;

const errors = [];
let published = 0;
let drafts = 0;

for (const name of fs.readdirSync(POSTS_DIR).filter((file) => file.endsWith(".md"))) {
  const report = (message) => errors.push(`${name}: ${message}`);

  if (!/^[a-z0-9][a-z0-9_-]*\.md$/.test(name)) report("파일 이름은 영문 소문자, 숫자, -, _ 만 쓸 수 있음");

  let post;
  try {
    post = matter(fs.readFileSync(path.join(POSTS_DIR, name), "utf-8"), {});
  } catch (error) {
    report(`프론트매터를 읽을 수 없음 (${error.message.split("\n")[0]})`);
    continue;
  }

  const { data, content } = post;
  const isDraft = data.published === false;
  if (isDraft) drafts += 1;
  else published += 1;

  if (!data.title) report("title이 없음");
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? "")) report("date는 YYYY-MM-DD 형식이어야 함");
  if (data.published !== undefined && typeof data.published !== "boolean") report("published는 true 또는 false");
  if (!isDraft && !CATEGORIES.includes(data.category)) report(`category는 ${CATEGORIES.join(", ")} 중 하나`);
  if (data.tags !== undefined && !Array.isArray(data.tags)) report("tags는 목록이어야 함");

  const body = content.replace(/^( *)(`{3,})[\s\S]*?^\1\2`*\s*$/gm, "");
  for (const [, src] of body.matchAll(/!\[[^\]]*\]\(([^)\s]*)[^)]*\)/g)) {
    const local = src.match(LOCAL_IMAGE);
    if (local) {
      if (!fs.existsSync(path.join("public", local[1]))) report(`이미지 파일이 없음 (public${local[1]})`);
    } else if (/prod-files-secure|notion\.so/.test(src)) {
      report("Notion 이미지 주소는 만료됨. public/images에 저장할 것");
    } else if (!/^https:\/\//.test(src)) {
      report(`이미지 경로는 ../../public/images/... 로 적을 것 (${src || "빈 주소"})`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.map((error) => `✗ ${error}`).join("\n"));
  process.exit(1);
}
console.log(`✓ 발행 ${published}개, 초안 ${drafts}개`);
