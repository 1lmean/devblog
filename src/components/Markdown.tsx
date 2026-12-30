"use client";

import { ArticleExample } from "./ArticleExample";
import type React from "react";
import { useRef, useState, useEffect } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import { slugify } from "@/lib/toc";

type MarkdownNode = {
  type: string;
  value?: string;
  children?: MarkdownNode[];
};

function getHeadingText(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(getHeadingText).join("");
  if (
    children !== null &&
    typeof children === "object" &&
    "props" in children
  ) {
    return getHeadingText(
      (children.props as { children?: React.ReactNode }).children,
    );
  }
  return "";
}

function recoverStrongFromText(value: string): MarkdownNode[] | null {
  const strongPattern = /\*\*([^*\n]+?)\*\*/g;
  const nodes: MarkdownNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = strongPattern.exec(value)) !== null) {
    if (match.index > lastIndex) {
      nodes.push({ type: "text", value: value.slice(lastIndex, match.index) });
    }

    nodes.push({
      type: "strong",
      children: [{ type: "text", value: match[1] }],
    });
    lastIndex = strongPattern.lastIndex;
  }

  if (nodes.length === 0) return null;
  if (lastIndex < value.length) {
    nodes.push({ type: "text", value: value.slice(lastIndex) });
  }

  return nodes;
}

function remarkRecoverStrongText() {
  return (tree: MarkdownNode) => {
    function visit(node: MarkdownNode) {
      const children = node.children;
      if (!children) return;

      for (let index = 0; index < children.length; index += 1) {
        const child = children[index];

        if (child.type === "text" && child.value) {
          const recoveredNodes = recoverStrongFromText(child.value);
          if (recoveredNodes) {
            children.splice(index, 1, ...recoveredNodes);
            index += recoveredNodes.length - 1;
          }
          continue;
        }

        visit(child);
      }
    }

    visit(tree);
  };
}

function CodeBlock({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    const el = ref.current!;
    try {
      await navigator.clipboard.writeText(el.textContent ?? "");
      setStatus("복사 완료");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setStatus("직접 복사");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 1600);
  }
  return (
    <div className="snippet">
      <pre ref={ref} className="font-mono">
        {children}
      </pre>
      <button
        type="button"
        onClick={copy}
        data-status={status || undefined}
        aria-live="polite"
      >
        {status || "복사"}
      </button>
    </div>
  );
}

function heading(Tag: "h1" | "h2" | "h3") {
  return function Heading({ children }: { children?: React.ReactNode }) {
    const text = getHeadingText(children);
    const id = slugify(text);
    return (
      <Tag id={id}>
        <a className="anchor" href={"#" + id} aria-label={text + " 바로가기"}>
          #
        </a>
        {children}
      </Tag>
    );
  };
}

const components: Components = {
  div: ({ node, ...props }) => {
    const example = node?.properties.dataExample;
    return typeof example === "string" ? (
      <ArticleExample kind={example}>{props.children}</ArticleExample>
    ) : (
      <div {...props} />
    );
  },
  h1: heading("h1"),
  h2: heading("h2"),
  h3: heading("h3"),
  p: (props) => (
    <p className="mt-4 leading-7 text-zinc-700 dark:text-zinc-300" {...props} />
  ),
  a: (props) => (
    <a
      className="font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-400"
      {...props}
    />
  ),
  ul: (props) => (
    <ul
      className="my-4 list-disc space-y-2 pl-6 text-zinc-700 dark:text-zinc-300"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="my-4 list-decimal space-y-2 pl-6 text-zinc-700 dark:text-zinc-300"
      {...props}
    />
  ),
  li: (props) => <li className="leading-7" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-4 border-l-4 border-zinc-300 pl-4 italic text-zinc-600 dark:border-zinc-600 dark:text-zinc-400"
      {...props}
    />
  ),
  code: (props) => {
    const { className, children, ...rest } = props;
    const inline = !className;
    if (inline) {
      return (
        <code
          className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.9em] text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
          {...rest}
        >
          {children}
        </code>
      );
    }
    return (
      <code className={className} {...rest}>
        {children}
      </code>
    );
  },
  pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
  hr: (props) => (
    <hr className="my-10 border-zinc-200 dark:border-zinc-700" {...props} />
  ),
  table: (props) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border border-zinc-200 bg-zinc-100 px-3 py-2 font-semibold dark:border-zinc-700 dark:bg-zinc-800"
      {...props}
    />
  ),
  td: (props) => (
    <td
      className="border border-zinc-200 px-3 py-2 dark:border-zinc-700"
      {...props}
    />
  ),
};

export function Markdown({ content }: { content: string }) {
  return (
    <article className="markdown-content max-w-none overflow-hidden">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks, remarkRecoverStrongText]}
        rehypePlugins={[rehypeRaw, [rehypeHighlight, { detect: false }]]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
