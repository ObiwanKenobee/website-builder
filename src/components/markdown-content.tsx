import { useMemo } from "react";

type MarkdownBlock =
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string }
  | { type: "unordered-list"; items: string[] }
  | { type: "ordered-list"; items: string[] }
  | { type: "table"; rows: string[][] };

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInline(value: string) {
  const codeCharacter = String.fromCharCode(96);
  const withCode = escapeHtml(value).split(codeCharacter).map((part, index) =>
    index % 2 === 1 ? "<code>" + part + "</code>" : part,
  ).join("");
  return withCode
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function isTableRow(line: string) {
  return /^\|.*\|$/.test(line.trim());
}

function isTableDivider(line: string) {
  return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
}

function tableCells(line: string) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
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

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line) {
      flushAll();
      continue;
    }
    if (isTableRow(line) && index + 1 < lines.length && isTableDivider(lines[index + 1])) {
      flushAll();
      const rows: string[][] = [tableCells(line)];
      index += 2;
      while (index < lines.length && isTableRow(lines[index].trim())) {
        rows.push(tableCells(lines[index]));
        index += 1;
      }
      index -= 1;
      blocks.push({ type: "table", rows });
      continue;
    }
    if (/^# /.test(line)) {
      flushAll();
      continue;
    }
    const heading = /^(#{2,4})\s+(.+)$/.exec(line);
    if (heading) {
      flushAll();
      blocks.push({
        type: "heading",
        level: Math.min(4, heading[1].length) as 2 | 3 | 4,
        text: heading[2],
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
  const html = useMemo(() => parseMarkdown(content).map((block) => {
    if (block.type === "heading") {
      const tag = "h" + block.level;
      return "<" + tag + ">" + renderInline(block.text) + "</" + tag + ">";
    }
    if (block.type === "quote") {
      return "<blockquote><p>" + renderInline(block.text) + "</p></blockquote>";
    }
    if (block.type === "unordered-list") {
      return "<ul>" + block.items.map((item) => "<li>" + renderInline(item) + "</li>").join("") + "</ul>";
    }
    if (block.type === "ordered-list") {
      return "<ol>" + block.items.map((item) => "<li>" + renderInline(item) + "</li>").join("") + "</ol>";
    }
    if (block.type === "table") {
      const header = block.rows[0] ?? [];
      const rows = block.rows.slice(1);
      return '<div class="paper-table-wrap"><table><thead><tr>' +
        header.map((cell) => "<th>" + renderInline(cell) + "</th>").join("") +
        "</tr></thead><tbody>" +
        rows.map((row) => "<tr>" + row.map((cell) => "<td>" + renderInline(cell) + "</td>").join("") + "</tr>").join("") +
        "</tbody></table></div>";
    }
    return "<p>" + renderInline(block.text) + "</p>";
  }).join(""), [content]);

  return <div className="paper-prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
