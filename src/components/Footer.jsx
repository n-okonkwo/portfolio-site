import { site } from '../data/content.js'

const fmt = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-8">
        <p>
          © {site.lastUpdated.slice(0, 4)} {site.name} · {site.location}
        </p>
        <p>
          Last updated <time dateTime={site.lastUpdated}>{fmt(site.lastUpdated)}</time>
        </p>
      </div>
    </footer>
  )
}
