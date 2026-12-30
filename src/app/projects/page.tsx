import { Suspense } from "react";
import { Shell } from "../_portfolio/Shell";
import { Directory, Listing } from "../_portfolio/Directory";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "프로젝트",
  description: "직접 만든 프로젝트 목록입니다.",
};

export default function Projects() {
  return (
    <Shell>
      <Suspense fallback={<Listing />}>
        <Directory />
      </Suspense>
    </Shell>
  );
}
