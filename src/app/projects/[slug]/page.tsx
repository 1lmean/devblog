import { PostRow } from "@/components/PostRow";
import { cases } from "../../_portfolio/cases";
import { Shell } from "../../_portfolio/Shell";
import Kolas from "../../_portfolio/kolas";
import Item from "../../_portfolio/item";
import Hmcpt from "../../_portfolio/hmcpt";
import Airport from "../../_portfolio/airport";
import Gcs from "../../_portfolio/gcs";
const studies = {
  kolas: Kolas,
  item: Item,
  hmcpt: Hmcpt,
  airport: Airport,
  gcs: Gcs,
};
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getAllPosts } from "@/lib/posts";
import { getSiteUrl } from "@/lib/site";
import { getProjectBySlug, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Array.from(
    new Set([...cases, ...projects].map((p) => p.slug)),
    (slug) => ({ slug }),
  );
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  const study = cases.find((c) => c.slug === slug);
  if (!project && study)
    return {
      title: study.title,
      description: study.description,
      alternates: { canonical: "/projects/" + slug },
    };
  if (!project) return { title: "프로젝트를 찾을 수 없음" };

  const url = `${getSiteUrl()}/projects/${project.slug}`;
  return {
    title: { absolute: `${project.title} · 프로젝트` },
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      url,
      images: [project.thumbnail],
    },
    twitter: {
      title: project.title,
      description: project.description,
      images: [project.thumbnail],
    },
  };
}

export default async function ProjectDetailPage(props: Props) {
  const { slug } = await props.params;
  const gallery = getProjectBySlug(slug);
  const study = cases.find((c) => c.slug === slug);
  if (!study) notFound();
  const Study = studies[study.slug];
  const next = cases[cases.indexOf(study) + 1];

  const project = gallery ?? { ...study, images: [] };
  const posts = await getAllPosts();
  const relatedPosts = posts.filter((post) =>
    post.slug.startsWith(`${project.slug}-`),
  );

  return (
    <Shell>
      <Study />
      {project.images.length > 0 && (
        <details>
          <summary>서비스 화면 {project.images.length}장</summary>
          {project.images.map((image) => (
            <figure key={image.src}>
              <Image
                src={image.src}
                alt={image.comment}
                width={3360}
                height={1916}
                sizes="(max-width: 692px) 100vw, 644px"
              />
              <figcaption>{image.comment}</figcaption>
            </figure>
          ))}
        </details>
      )}
      {relatedPosts.length > 0 && (
        <section>
          <h2 title="Related posts">관련 글</h2>
          {relatedPosts.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </section>
      )}
      <Link
        className="entry next"
        href={next ? "/projects/" + next.slug : "/projects"}
      >
        <span>{next ? "다음 프로젝트" : "프로젝트"}</span>
        {next?.title ?? "전체 목록"}{" "}
        <i aria-hidden="true" className="go not-italic">
          →
        </i>
      </Link>
    </Shell>
  );
}
