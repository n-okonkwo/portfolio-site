// Checks WCAG AA contrast for every text/background pairing used on the site.
// Run: node scripts/check-contrast.js   (reads the variables from src/index.css)
import { readFileSync } from 'node:fs'

const css = readFileSync('src/index.css', 'utf8')
const block = (sel) => {
  const m = css.match(new RegExp(sel.replace('.', '\\.') + '\\s*\\{([^}]*)\\}'))
  return Object.fromEntries([...m[1].matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((x) => [x[1], x[2]]))
}
const lum = (h) => {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }

// [text, background, where it's used]
const pairs = [
  ['ink', 'paper', 'body text, headings'],
  ['ink', 'surface', 'text on surfaces'],
  ['muted', 'paper', 'secondary text'],
  ['muted', 'surface', 'secondary text on surfaces / Prototype badge'],
  ['accent', 'paper', 'links, section numbers, active states'],
  ['accent', 'surface', 'links on surfaces'],
  ['accent', 'accent-soft', 'Live badge'],
  ['on-accent', 'accent', 'primary buttons'],
  ['amber', 'amber-soft', 'TODO chips, Building badge'],
  ['amber', 'paper', 'amber labels'],
  ['amber', 'surface', 'amber labels on surfaces'],
  ['paper', 'ink', 'skip link'],
]
let fail = 0
for (const [mode, sel] of [['light', ':root'], ['dark', '.dark']]) {
  const v = block(sel)
  console.log(`\n${mode}`)
  for (const [t, b, use] of pairs) {
    const r = ratio(v[t], v[b])
    const ok = r >= 4.5
    if (!ok) fail++
    console.log(`  ${ok ? 'PASS' : 'FAIL'} ${r.toFixed(2).padStart(5)}:1  ${t} on ${b}  (${use})`)
  }
}
console.log(fail ? `\n${fail} pairing(s) below 4.5:1` : '\nAll pairings pass WCAG AA (4.5:1).')
process.exit(fail ? 1 : 0)
