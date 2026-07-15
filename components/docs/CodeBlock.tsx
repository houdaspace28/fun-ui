"use client";

import { useState } from "react";

const COLORS = {
  comment: "#66BB6A",
  string: "#E0A45E",
  keyword: "#BA68C8",
  literal: "#F78C6C",
  tag: "#81D4FA",
  type: "#81D4FA",
};

const KEYWORDS = new Set([
  "import", "from", "export", "default", "const", "let", "var", "function",
  "return", "new", "type", "interface", "extends", "implements", "as", "await",
  "async", "if", "else", "for", "while", "of", "in", "switch", "case", "break",
  "continue", "typeof", "instanceof",
]);
const LITERALS = new Set(["true", "false", "null", "undefined"]);

// One token type at a time: comment | string | tag-open | identifier | number.
const TOKEN =
  /(\/\/.*)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)/g;

/** Minimal, dependency-free TSX highlighter — good enough for short samples. */
function highlightLine(line: string, lineKey: number) {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  TOKEN.lastIndex = 0;

  const push = (text: string, color?: string) =>
    nodes.push(
      color ? (
        <span key={`${lineKey}-${i++}`} style={{ color }}>
          {text}
        </span>
      ) : (
        <span key={`${lineKey}-${i++}`}>{text}</span>
      ),
    );

  while ((m = TOKEN.exec(line)) !== null) {
    if (m.index > last) push(line.slice(last, m.index));
    const [tok, comment, str, tag, ident, num] = m;
    if (comment) push(tok, COLORS.comment);
    else if (str) push(tok, COLORS.string);
    else if (tag) push(tok, COLORS.tag);
    else if (ident) {
      if (KEYWORDS.has(ident)) push(tok, COLORS.keyword);
      else if (LITERALS.has(ident)) push(tok, COLORS.literal);
      else if (/^[A-Z]/.test(ident)) push(tok, COLORS.type);
      else push(tok);
    } else if (num) push(tok, COLORS.literal);
    last = m.index + tok.length;
  }
  if (last < line.length) push(line.slice(last));
  return nodes;
}

export type CodeFile = { name: string; code: string };

export default function CodeBlock({ files }: { files: CodeFile[] }) {
  const [activeFile, setActiveFile] = useState(0);
  const [copied, setCopied] = useState(false);
  const file = files[activeFile] ?? files[0];
  const lines = file.code.replace(/\n$/, "").split("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(file.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable — no-op */
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-[#1E1E1E]">
      {/* header: file tabs + copy */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2">
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto">
          {files.map((f, idx) => (
            <button
              key={f.name}
              type="button"
              onClick={() => {
                setActiveFile(idx);
                setCopied(false);
              }}
              className={`shrink-0 rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                idx === activeFile
                  ? "bg-white/10 text-white"
                  : "text-white/45 hover:text-white/80"
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          className="shrink-0 rounded-full border border-white/25 px-3 py-1 text-xs text-white/80 transition-colors hover:border-white/60 hover:text-white"
        >
          {copied ? "copied!" : "copy"}
        </button>
      </div>

      {/* code */}
      <div className="overflow-x-auto">
        <pre className="min-w-max py-3 font-mono text-[12.5px] leading-relaxed">
          <code>
            {lines.map((line, n) => (
              <div key={n} className="flex px-4">
                <span className="mr-4 w-7 shrink-0 select-none text-right text-white/30">
                  {n + 1}
                </span>
                <span className="whitespace-pre text-white/85">
                  {line.length ? highlightLine(line, n) : " "}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
