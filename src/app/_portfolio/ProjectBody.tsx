import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import Image from "next/image";
import { Children, isValidElement } from "react";
import type { Project } from "@/lib/projects";
import Curves from "./Curves";
import { ProjectDemo } from "./Demo";
import training from "./training.png";

export default function ProjectBody({ project }: { project: Project }) {
  return (
    <article className="pj" id={project.slug}>
      <div className="pjhead">
        <div className="tag">{project.period}</div>
        <h1>{project.heading ?? project.title}</h1>
      </div>
      <Markdown
        remarkPlugins={[[remarkGfm, { singleTilde: false }]]}
        rehypePlugins={[rehypeRaw]}
        components={{
          h2({ node, children }) {
            const link = node?.children.find(
              (child) => child.type === "element" && child.tagName === "a",
            );
            const href = link?.type === "element" ? link.properties.href : null;
            const id =
              typeof href === "string" && href.startsWith("#")
                ? href.slice(1)
                : undefined;
            return (
              <h2 className="row lab" id={id}>
                {children}
              </h2>
            );
          },
          div({ node, ...props }) {
            const bar = node?.properties.dataBar;
            if (typeof bar === "string") {
              const parts = Children.toArray(props.children);
              const isTick = (part: React.ReactNode) =>
                isValidElement(part) && part.type === "u";
              return (
                <div className="bar">
                  <div className="l">
                    {parts.filter((part) => !isTick(part))}
                  </div>
                  <div className="track">
                    <i
                      className={
                        node?.properties.dataHighlight === "true"
                          ? "pick"
                          : undefined
                      }
                      style={{ width: bar }}
                    />
                    {parts.filter(isTick)}
                  </div>
                  <div className="val">
                    {String(node?.properties.dataValue)}
                  </div>
                </div>
              );
            }
            switch (node?.properties.dataProject) {
              case "demo":
                return <ProjectDemo slug={project.slug} />;
              case "curves":
                return <Curves />;
              default:
                return <div {...props} />;
            }
          },
          blockquote({ children }) {
            return <blockquote className="note">{children}</blockquote>;
          },
          img({ src, alt, style }) {
            if (src === "/images/projects/training.png")
              return <Image src={training} alt={alt ?? ""} style={style} />;
            return <img src={src} alt={alt ?? ""} style={style} />;
          },
        }}
      >
        {project.content}
      </Markdown>
    </article>
  );
}
