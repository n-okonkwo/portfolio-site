import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { site, hero } from './src/data/content.js'

// Absolute site URL for canonical + Open Graph tags.
// Priority: site.url in content.js -> Vercel production URL -> empty (relative).
function siteUrl() {
  if (typeof site.url === 'string' && site.url) return site.url.replace(/\/$/, '')
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return ''
}

// Fills %SITE_URL%, %SITE_TITLE%, %SITE_DESCRIPTION% in the HTML files from content.js
function seoFromContent() {
  return {
    name: 'seo-from-content',
    transformIndexHtml(html) {
      const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
      // Without a known absolute URL, drop canonical/og:url rather than emit invalid ones
      if (!siteUrl()) html = html.replace(/^.*(rel="canonical"|property="og:url").*\n/gm, '')
      return html
        .replaceAll('%SITE_URL%', siteUrl())
        .replaceAll('%SITE_TITLE%', esc(`${site.name} · ${site.role}`))
        .replaceAll('%SITE_NAME%', esc(site.name))
        .replaceAll('%SITE_DESCRIPTION%', esc(hero.subline))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFromContent()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        notfound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
})
