"use client"

import React from "react"

/**
 * Minimal markdown renderer for AI answers.
 * Supports: **bold**, *italic*, `code`, bullet lists, numbered lists, paragraphs.
 * Intentionally small — no headings, no links, no tables.
 */
export function AnswerMarkdown({ text }: { text: string }) {
  if (!text) return null

  const lines = text.split("\n")
  const blocks: React.ReactNode[] = []
  let i = 0
  let key = 0

  while (i < lines.length) {
    const line = lines[i]

    // Skip blank lines
    if (line.trim() === "") {
      i++
      continue
    }

    // Bullet list
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""))
        i++
      }
      blocks.push(
        <ul key={key++} className="ml-4 list-disc space-y-1.5 text-sm text-foreground/90 leading-relaxed">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>,
      )
      continue
    }

    // Numbered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""))
        i++
      }
      blocks.push(
        <ol key={key++} className="ml-4 list-decimal space-y-1.5 text-sm text-foreground/90 leading-relaxed">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>,
      )
      continue
    }

    // Paragraph (collect consecutive non-empty, non-list lines)
    const paragraphLines: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      paragraphLines.push(lines[i])
      i++
    }
    blocks.push(
      <p key={key++} className="text-sm text-foreground/90 leading-relaxed">
        {renderInline(paragraphLines.join(" "))}
      </p>,
    )
  }

  return <div className="space-y-3">{blocks}</div>
}

/**
 * Inline formatting: **bold**, *italic*, `code`.
 * Simple tokenizer that walks the string once.
 */
function renderInline(text: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = []
  let remaining = text
  let key = 0

  while (remaining.length > 0) {
    // Try bold first (double asterisk)
    const boldMatch = /^\*\*([^*]+)\*\*/.exec(remaining)
    if (boldMatch) {
      tokens.push(
        <strong key={key++} className="font-semibold text-foreground">
          {boldMatch[1]}
        </strong>,
      )
      remaining = remaining.slice(boldMatch[0].length)
      continue
    }

    // Inline code
    const codeMatch = /^`([^`]+)`/.exec(remaining)
    if (codeMatch) {
      tokens.push(
        <code
          key={key++}
          className="rounded bg-secondary px-1 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {codeMatch[1]}
        </code>,
      )
      remaining = remaining.slice(codeMatch[0].length)
      continue
    }

    // Italic (single asterisk, not part of bold)
    const italicMatch = /^\*([^*]+)\*/.exec(remaining)
    if (italicMatch) {
      tokens.push(
        <em key={key++} className="italic">
          {italicMatch[1]}
        </em>,
      )
      remaining = remaining.slice(italicMatch[0].length)
      continue
    }

    // Plain text until next special char
    const nextSpecial = remaining.search(/[*`]/)
    if (nextSpecial === -1) {
      tokens.push(<React.Fragment key={key++}>{remaining}</React.Fragment>)
      break
    }
    if (nextSpecial > 0) {
      tokens.push(
        <React.Fragment key={key++}>{remaining.slice(0, nextSpecial)}</React.Fragment>,
      )
      remaining = remaining.slice(nextSpecial)
    } else {
      // Unmatched special char — emit as-is and move on
      tokens.push(<React.Fragment key={key++}>{remaining[0]}</React.Fragment>)
      remaining = remaining.slice(1)
    }
  }

  return tokens
}
