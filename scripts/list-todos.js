// Lists every TODO("...") placeholder still in src/data/content.js.
// Run: npm run todos
import { readFileSync, existsSync } from 'node:fs'

const file = 'src/data/content.js'
const lines = readFileSync(file, 'utf8').split('\n')
const found = []

lines.forEach((line, i) => {
  if (line.trim().startsWith('//')) return // skip comments
  for (const m of line.matchAll(/TODO\((['"`])(.*?)\1\)/g)) found.push({ line: i + 1, label: m[2] })
})

if (!existsSync('public/cv.pdf')) found.push({ line: '-', label: 'public/cv.pdf file is missing' })

if (!found.length) {
  console.log('No TODOs left. Ready to share.')
} else {
  console.log(`${found.length} TODO(s) left:\n`)
  for (const t of found) console.log(`  ${file}:${t.line}  ${t.label}`)
  console.log('')
}
