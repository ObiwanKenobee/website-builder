import { useMemo } from "react";

type MarkdownBlock =
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string }
  | { type: "unordered-list"; items: string[] }
  | { type: "ordered-list"; items: string[] };

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInline(value: string) {
  return escapeHtml(value)
    .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function parseMarkdown(source: string): MarkdownBlock[] {
  const lines = source.replace(/\r/g, "").split("\n");
  const blocks: MarkdownBlock[] = [];
  let paragraph: string[] = [];
  let unordered: string[] = [];
  let ordered: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: "paragraph", text: paragraph.join(" ").trim() });
      paragraph = [];
    }
  };
  const flushLists = () => {
    if (unordered.length) {
      blocks.push({ type: "unordered-list", items: unordered });
      unordered = [];
    }
    if (ordered.length) {
      blocks.push({ type: "ordered-list", items: ordered });
      ordered = [];
    }
  };
  const flushAll = () => {
    flushParagraph();
    flushLists();
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushAll();
      continue;
    }
    if (/^# /.test(line)) {
      flushAll();
      continue;
    }
    const heading = /^(#{2,4})\s+(.+)$/.exec(line);
    if (heading) {
      flushAll();
      const headingLevel = heading[1];
      const headingText = heading[2];
      if (!headingLevel || !headingText) continue;
      blocks.push({
        type: "heading",
        level: Math.min(4, headingLevel.length) as 2 | 3 | 4,
        text: headingText,
      });
      continue;
    }
    if (/^---+$/.test(line)) {
      flushAll();
      continue;
    }
    if (/^>\s?/.test(line)) {
      flushAll();
      blocks.push({ type: "quote", text: line.replace(/^>\s?/, "") });
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      flushParagraph();
      if (ordered.length) {
        blocks.push({ type: "ordered-list", items: ordered });
        ordered = [];
      }
      unordered.push(line.replace(/^[-*]\s+/, ""));
      continue;
    }
    if (/^\d+[.)]\s+/.test(line)) {
      flushParagraph();
      if (unordered.length) {
        blocks.push({ type: "unordered-list", items: unordered });
        unordered = [];
      }
      ordered.push(line.replace(/^\d+[.)]\s+/, ""));
      continue;
    }
    flushLists();
    paragraph.push(line);
  }
  flushAll();
  return blocks;
}

export function MarkdownContent({ content }: { content: string }) {
  const html = useMemo(() => {
    return parseMarkdown(content)
      .map((block) => {
        if (block.type === "heading") {
          const tag = `h${block.level}`;
          return `<${tag}>${renderInline(block.text)}</${tag}>`;
        }
        if (block.type === "quote") {
          return `<blockquote><p>${renderInline(block.text)}</p></blockquote>`;
        }
        if (block.type === "unordered-list") {
          return `<ul>${block.items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ul>`;
        }
        if (block.type === "ordered-list") {
          return `<ol>${block.items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ol>`;
        }
        return `<p>${renderInline(block.text)}</p>`;
      })
      .join("");
  }, [content]);

  return <div className="paper-prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
