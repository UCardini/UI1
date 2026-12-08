// Loads the guide sections from src/content/*.md (in file-name order).
//
// Each file starts with:
//   ---
//   title: A place to stay
//   check: Have a safe place to stay?            (the checklist question)
//   options: Call 211 | Find help near you        (printed under unchecked items, split on |)
//   ---
// and the rest is markdown. Supported: paragraphs, ### headings, - bullet lists,
// 1. numbered lists, > quotes (tip box), **bold**, *italic* and [links](url).

const files = import.meta.glob('../content/*.md', { query: '?raw', import: 'default', eager: true })

export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

// ---- tiny markdown converter (no package needed) ----
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const inline = (s) =>
  escape(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')

export function markdown(text) {
  const blocks = text.trim().split(/\n\s*\n/) // blank lines separate blocks
  return blocks
    .map((block) => {
      const lines = block.split('\n').map((l) => l.trim())
      const heading = lines[0].match(/^(#{1,6})\s+(.*)$/)
      if (heading && lines.length === 1) return `<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`
      if (lines.every((l) => /^[-*]\s/.test(l)))
        return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^[-*]\s+/, ''))}</li>`).join('')}</ul>`
      if (lines.every((l) => /^\d+\.\s/.test(l)))
        return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\.\s+/, ''))}</li>`).join('')}</ol>`
      if (lines.every((l) => l.startsWith('>')))
        return `<blockquote><p>${inline(lines.map((l) => l.replace(/^>\s?/, '')).join(' '))}</p></blockquote>`
      return `<p>${inline(lines.join(' '))}</p>`
    })
    .join('\n')
    .replace(/<\/ul>\n<ul>/g, '') // list items separated by blank lines stay one list
    .replace(/<\/ol>\n<ol>/g, '')
}

function parse(raw) {
  const [, top, body] = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const meta = Object.fromEntries(
    top.split('\n').map((line) => {
      const i = line.indexOf(':')
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()]
    })
  )

  let html = markdown(body)
  // "### Where to get help" + its list becomes the white help box
  html = html.replace(
    /<h3>Where to get help<\/h3>\s*(<ul>[\s\S]*?<\/ul>)/,
    (_, list) =>
      `<div class="help"><p class="label muted">Where to get help</p>${list.replace(/<\/a>:\s*/g, '</a>')}</div>`
  )
  // outside links open in a new tab
  html = html.replace(/<a href="http/g, '<a target="_blank" href="http')

  return {
    id: slug(meta.title),
    title: meta.title,
    check: meta.check,
    options: meta.options.split(/[|]/).map((o) => o.trim()),
    html
  }
}

export const sections = Object.keys(files).sort().map((path) => parse(files[path]))
