// Regenerates public/og-image.png (1200x630) and public/apple-touch-icon.png
// from SVG. Run: npm run images   (only needed if you change name/headline)
import { Resvg } from '@resvg/resvg-js'
import { readFileSync, writeFileSync } from 'node:fs'
import { site, hero } from '../src/data/content.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

// Wrap headline into lines of ~28 chars
function wrap(text, max = 28) {
  const lines = []
  let line = ''
  for (const w of text.split(' ')) {
    if ((line + ' ' + w).trim().length > max) {
      lines.push(line.trim())
      line = w
    } else line += ' ' + w
  }
  if (line.trim()) lines.push(line.trim())
  return lines
}

const lines = wrap(hero.headline, 42)
const sans = "'Segoe UI', Arial, Helvetica, sans-serif"

// Palette matches the dark theme in src/index.css
const C = { bg: '#0B1220', ink: '#E8ECF4', muted: '#8B95A7', line: '#1E2A3F', accent: '#D4F23A' }

// Faint tennis-court lines on the right (same motif as the hero)
const court = `<g transform="translate(640 70) scale(0.34)" fill="none" stroke="${C.accent}" stroke-opacity="0.16" stroke-width="5">
    <rect x="0" y="0" width="2377" height="1097"/>
    <line x1="0" y1="137" x2="2377" y2="137"/><line x1="0" y1="960" x2="2377" y2="960"/>
    <line x1="548" y1="137" x2="548" y2="960"/><line x1="1829" y1="137" x2="1829" y2="960"/>
    <line x1="548" y1="548" x2="1829" y2="548"/>
    <line x1="1188" y1="-40" x2="1188" y2="1137" stroke-dasharray="18 18"/>
  </g>`

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.bg}"/>
  ${court}
  <circle cx="96" cy="102" r="6" fill="${C.accent}"/>
  <text x="114" y="110" font-family="${sans}" font-size="22" letter-spacing="4" fill="${C.muted}">${esc(hero.eyebrow.toUpperCase())}</text>
  <text x="88" y="230" font-family="${sans}" font-size="92" font-weight="700" letter-spacing="-3" fill="${C.ink}">${esc(site.name)}</text>
  ${lines
    .map((l, i) => `<text x="92" y="${312 + i * 54}" font-family="${sans}" font-size="42" font-weight="600" fill="${C.ink}" fill-opacity="0.92">${esc(l)}</text>`)
    .join('\n  ')}
  <line x1="92" y1="520" x2="1108" y2="520" stroke="${C.line}" stroke-width="2"/>
  <text x="92" y="568" font-family="${sans}" font-size="26" fill="${C.accent}">Django · React · PostgreSQL · LLM automations</text>
</svg>`

const fontFiles = ['C:/Windows/Fonts/segoeui.ttf', 'C:/Windows/Fonts/segoeuisb.ttf', 'C:/Windows/Fonts/segoeuib.ttf'].filter((f) => {
  try { readFileSync(f); return true } catch { return false }
})
const opts = { font: { loadSystemFonts: true, fontFiles, defaultFontFamily: 'Segoe UI' } }

writeFileSync('public/og-image.png', new Resvg(og, opts).render().asPng())

const favicon = readFileSync('public/favicon.svg', 'utf8')
writeFileSync('public/apple-touch-icon.png', new Resvg(favicon, { ...opts, fitTo: { mode: 'width', value: 180 } }).render().asPng())

console.log('Wrote public/og-image.png and public/apple-touch-icon.png')
