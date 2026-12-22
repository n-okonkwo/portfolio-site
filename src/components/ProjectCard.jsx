import { useId, useState } from 'react'
import StatusBadge, { NotDeployedBadge } from './StatusBadge.jsx'
import { isTodo, Todo, Val } from './Todo.jsx'
import Media from './Media.jsx'
import Gallery from './Gallery.jsx'

export function Chip({ children }) {
  return <span className="rounded border border-line px-2 py-0.5 font-mono text-[0.72rem] text-muted">{children}</span>
}

export function StackList({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
      {items.map((s, i) => (
        <li key={i}>{isTodo(s) ? <Todo label={s.todo} /> : <Chip>{s}</Chip>}</li>
      ))}
    </ul>
  )
}

const external = { target: '_blank', rel: 'noopener noreferrer' }
const NewTab = () => (
  <>
    <span aria-hidden="true">↗</span>
    <span className="sr-only">(opens in a new tab)</span>
  </>
)

// Live-site button + code link.
// liveUrl: string -> button; null/absent -> no button (never a "View live site" for undeployed work)
// repoUrl: string -> link; TODO -> chip; null -> "Code is private"; absent -> nothing
export function Actions({ liveUrl, liveLabel = 'View live site', repoUrl }) {
  const hasLive = typeof liveUrl === 'string'
  const hasRepo = repoUrl !== undefined
  if (!hasLive && !hasRepo) return null
  return (
    <div className="flex flex-wrap items-center gap-3">
      {hasLive && (
        <a href={liveUrl} {...external} className="btn-primary px-4 py-2">
          {liveLabel} <NewTab />
        </a>
      )}
      {typeof repoUrl === 'string' && (
        <a href={repoUrl} {...external} className="btn-ghost px-4 py-2">
          View code <NewTab />
        </a>
      )}
      {isTodo(repoUrl) && (
        <span className="inline-flex flex-wrap items-center gap-2 text-sm text-muted">
          Code: <Todo label={repoUrl.todo} />
        </span>
      )}
      {repoUrl === null && <span className="text-sm text-muted">Code is private</span>}
    </div>
  )
}

function Row({ term, children }) {
  return (
    <div className="grid gap-2 border-t border-line py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
      <dt className="font-mono text-[0.72rem] uppercase tracking-widest text-muted sm:pt-0.5">{term}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  )
}

export default function ProjectCard({ project: p, index }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const notDeployed = p.liveUrl === null
  const hasDemo = p.videoUrl !== undefined || p.screenshots !== undefined

  return (
    <article className="card group">
      <h3 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 rounded-xl px-5 pt-5 text-left sm:px-6 sm:pt-6"
        >
          <span className="pt-1.5 font-mono text-xs text-muted">P.{String(index + 1).padStart(2, '0')}</span>
          <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-display text-2xl font-semibold">{p.name}</span>
            <StatusBadge status={p.status} />
            {notDeployed && <NotDeployedBadge />}
          </span>
          <span
            aria-hidden="true"
            className={`mt-1 grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-transform duration-300 group-hover:border-accent group-hover:text-accent ${
              open ? 'rotate-45' : ''
            }`}
          >
            +
          </span>
          <span className="sr-only">{open ? 'Hide details' : 'Show details'}</span>
        </button>
      </h3>

      {/* Always visible: summary, note, stack, links */}
      <div className="grid gap-4 px-5 pb-5 pt-3 sm:pl-[4.25rem] sm:pr-6 sm:pb-6">
        <div>
          <p className="max-w-2xl text-pretty">{p.summary}</p>
          {p.note && <p className="mt-1.5 text-sm text-muted">{p.note}</p>}
        </div>
        {!open && <StackList items={p.stack} />}
        <Actions liveUrl={p.liveUrl} liveLabel={p.liveLabel} repoUrl={p.repoUrl} />
      </div>

      {/* Expandable detail; fades in (no motion if reduced-motion is set) */}
      <div
        id={panelId}
        role="region"
        aria-label={`${p.name} details`}
        hidden={!open}
        className="panel-in px-5 pb-6 sm:pl-[4.25rem] sm:pr-6"
      >
        <dl>
          {p.problem !== undefined && (
            <Row term="Problem">
              <Val v={p.problem} />
            </Row>
          )}
          <Row term="What I built">
            <ul className="list-disc space-y-1 pl-4 marker:text-accent">
              {p.built.map((b, i) => (
                <li key={i}>
                  <Val v={b} />
                </li>
              ))}
            </ul>
          </Row>
          <Row term="Stack">
            <StackList items={p.stack} />
          </Row>
          <Row term="Outcome">
            <Val v={p.outcome} />
          </Row>
          {hasDemo && (
            <Row term={notDeployed ? 'Demo' : 'Media'}>
              <div className="grid gap-3">
                {p.videoUrl !== undefined && <Media url={p.videoUrl} title={`${p.name} demo video`} />}
                {p.screenshots !== undefined && <Gallery shots={p.screenshots} name={p.name} />}
              </div>
            </Row>
          )}
        </dl>
      </div>
    </article>
  )
}
