import * as React from "react";
import type { CodeToken, PostBlock } from "@/data/site";

type Heading = { id: string; text: string };

export function getArticleHeadings(blocks: PostBlock[]) {
  const headings = new Map<number, Heading>();
  const ids = new Set<string>(["main"]);
  blocks.forEach((block, index) => {
    if (block.type !== "h2") return;
    const base = (block.id ?? block.text).toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s-]/gu, "").trim().replace(/\s+/g, "-") || "section";
    let id = base;
    for (let suffix = 2; ids.has(id); suffix++) id = `${base}-${suffix}`;
    ids.add(id);
    headings.set(index, { id, text: block.text });
  });
  return headings;
}

function Token({ token }: { token: CodeToken }) {
  if (!token.kind) return <>{token.text}</>;
  return <span className={`tok-${token.kind}`}>{token.text}</span>;
}

export function CodeBlock({ lines, lang }: { lines: CodeToken[][]; lang: string }) {
  return (
    <figure className="my-7 overflow-hidden rounded-[12px] bg-[#f2f1ec]">
      <figcaption className="flex items-center justify-between border-b border-black/[0.06] px-4 py-2">
        <span className="label-mono">
          {lang}
        </span>
      </figcaption>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[0.9375rem] leading-[1.7] text-[#2a2a28]">
        <code>
          {lines.map((line, i) => (
            <span key={i}>
              {line.map((t, j) => <Token key={j} token={t} />)}
              {i < lines.length - 1 ? "\n" : null}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}

function renderInline(text: string): React.ReactNode {
  // `code` spans only — enough for the short sample paragraphs.
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export function ArticleBlocks({ blocks, headings }: { blocks: PostBlock[]; headings: Map<number, Heading> }) {
  return (
    <div className="article-body min-w-0 max-w-[68ch]">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} id={headings.get(i)?.id} className="scroll-mt-28">
                {block.text}
              </h2>
            );
          case "p":
            return <p key={i}>{renderInline(block.text)}</p>;
          case "quote":
            return <blockquote key={i}>{block.text}</blockquote>;
          case "list":
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ul>
            );
          case "code":
            return <CodeBlock key={i} lines={block.lines} lang={block.lang} />;
          default:
            return null;
        }
      })}
    </div>
  );
}

export function TableOfContents({ headings, label }: { headings: Heading[]; label: string }) {
  return (
    <nav aria-label={label} className="lg:sticky lg:top-28">
      <p className="label-mono">{label}</p>
      <ul className="mt-4 space-y-2.5 border-l border-border pl-4">
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="block py-1 text-base leading-snug text-muted-foreground transition-colors duration-[240ms] ease-out hover:text-primary"
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
