import { Suspense } from "react";
import { Shell } from "../_portfolio/Shell";
import { Directory, Listing } from "../_portfolio/Directory";
import type { Metadata } from "next";
import { getSearchablePosts } from "@/lib/posts";
export const metadata: Metadata = {
  title: "글 목록",
  description: "개발하면서 배운 내용을 기록한 글 목록입니다.",
};

export default async function Posts() {
  const posts = await getSearchablePosts();
  return (
    <Shell>
      <Suspense fallback={<Listing posts={posts} />}>
        <Directory posts={posts} />
      </Suspense>
    </Shell>
  );
}
