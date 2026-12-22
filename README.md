# Nmesoma Okonkwo · Portfolio

Static portfolio site. Vite + React + Tailwind CSS v4. No backend.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the build at http://localhost:4173 (/404.html for the 404 page)
npm run todos      # list every placeholder still waiting for real content
npm run images     # regenerate og-image.png + apple-touch-icon.png
```

## Editing content

**All content is in [`src/data/content.js`](src/data/content.js).** You never need to edit components.

| What | Where in `content.js` |
|---|---|
| Name, location, site URL, "Last updated" date | `site` |
| Hero headline, subline, spec-sheet facts, buttons | `hero` |
| Featured project cards | `projects` |
| Automation Lab cards (always shown as **Building**) | `lab` |
| BASELINE game section | `game` |
| How I work steps | `workflow` |
| Stack groups | `stack` |
| Bio, email, GitHub, LinkedIn, CV | `about` |
| Nav links | `nav` |

### Placeholders: `TODO("...")`

A missing fact is written as `TODO('label')`. On the page it renders as a dashed amber
**TODO: label** chip so it can't be missed. To fill one in, replace the whole `TODO(...)` with the real value:

```js
links: [{ label: 'Live store', href: TODO('GNGR live link') }]
// becomes
links: [{ label: 'Live store', href: 'https://gngr.example.com' }]
```

Run `npm run todos` before sharing the site: it lists every TODO left, plus a missing `public/cv.pdf`.

### Project status

Project `status` is one of `'Live'`, `'Built (demo only)'` or `'Building'`. Only use `'Live'` for things a reviewer can actually open.
A project with `liveUrl: null` shows a **Not deployed** badge and never shows a "View live site" button.

### Adding or removing a project

Copy one object in the `projects` array and edit it. Fields are documented in the comment above the `projects` array:
`id`, `name`, `status`, `summary`, `note`, `built`, `stack`, `outcome`, `liveUrl`, `liveLabel`, `repoUrl`, `videoUrl`, `screenshots`.
Delete the object to remove a project.

### CV

1. Put your CV at `public/cv.pdf`.
2. In `content.js`, set `about.cv` to `'/cv.pdf'`. The **Download CV** button then appears.

### Gameplay video

Set `game.videoUrl` (or a project's `videoUrl`) to an embed URL, e.g. `https://www.youtube-nocookie.com/embed/VIDEO_ID`,
or to a video file you put in `public/`, e.g. `'/videos/skillbridge-demo.mp4'`.

### Screenshots

Put images in `public/screenshots/` and list them on the project:

```js
screenshots: [
  { src: '/screenshots/skillbridge-chat.png', alt: 'Student and employer chatting in SkillBridge' },
],
```

Clicking a thumbnail opens it full size.

### "Last updated"

Change `site.lastUpdated` (format `YYYY-MM-DD`) whenever you update the site.

### Hero headline / social preview image

The Open Graph image (`public/og-image.png`) is generated from `site` and `hero`. If you change the
name or headline, run `npm run images` (uses Segoe UI on Windows; Sora cannot be embedded by the image tool).

## Design

- **Fonts:** Sora (headings), Inter (body), JetBrains Mono (small labels). Self-hosted via Fontsource.
- **Palette:** navy `#0B1220` + electric lime `#D4F23A` (dark); `#F7F8FA` + deep lime `#3F5A00` (light); amber for TODO + Building.
  Check contrast after any change with `node scripts/check-contrast.js`.
  Colours are CSS variables at the top of [`src/index.css`](src/index.css); dark mode swaps them under `.dark`.
- Theme follows the OS by default; the toggle saves the choice in `localStorage`.
- Motion is limited to fades and is disabled when the OS "reduce motion" setting is on.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
   Vercel detects Vite: build command `npm run build`, output directory `dist`. Click **Deploy**.
3. SEO/Open Graph URLs are filled in automatically from Vercel's production URL.
   If you add a custom domain, also set `site.url` in `content.js` (e.g. `'https://yourname.dev'`) and redeploy.
4. Unknown paths show `404.html` automatically. `vercel.json` adds long-term caching for hashed assets.

Alternative without GitHub: `npm i -g vercel`, then `vercel` (preview) and `vercel --prod` in this folder.

## Files

```
index.html, 404.html     page shells (SEO tags filled from content.js by vite.config.js)
src/data/content.js      ALL content
src/components/          one component per section + shared bits (Todo, StatusBadge, Reveal…)
src/pages/NotFound.jsx   404 page
public/                  favicon, og-image, apple-touch-icon, robots.txt, (your cv.pdf)
scripts/                 list-todos.js, make-images.js
```
