import { useId, useState } from 'react'
import StatusBadge from './StatusBadge.jsx'
import { isTodo, Todo, Val } from './Todo.jsx'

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

export function LinkList({ links }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((l, i) => (
        <li key={i}>
          {isTodo(l.href) ? (
            <span className="inline-flex flex-wrap items-center gap-2 text-sm text-muted">
              {l.label}: <Todo label={l.href.todo} />
            </span>
          ) : (
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              {l.label} <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

function Row({ term, children }) {
  return (
    <div className="grid gap-2 border-t border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <dt className="font-mono text-[0.72rem] uppercase tracking-widest text-muted sm:pt-0.5">{term}</dt>
      <dd>{children}</dd>
    </div>
  )
}

export default function ProjectCard({ project: p, index }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <article className="card group">
      <h3 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 rounded-xl p-5 text-left sm:p-6"
        >
          <span className="pt-1.5 font-mono text-xs text-muted">P.{String(index + 1).padStart(2, '0')}</span>
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-display text-2xl font-semibold">{p.name}</span>
              <StatusBadge status={p.status} />
            </span>
            <span className="mt-1.5 block text-muted">{p.tagline}</span>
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

      {/* Collapsed preview: stack */}
      {!open && (
        <div className="-mt-1 px-5 pb-5 sm:pl-[4.25rem] sm:pr-6">
          <StackList items={p.stack} />
        </div>
      )}

      {/* Expandable detail; fades in (no motion if reduced-motion is set) */}
      <div
        id={panelId}
        role="region"
        aria-label={`${p.name} details`}
        hidden={!open}
        className="panel-in px-5 pb-6 sm:pl-[4.25rem] sm:pr-6"
      >
        <dl>
          <Row term="Problem">
            <Val v={p.problem} />
          </Row>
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
          <Row term="Links">
            <LinkList links={p.links} />
          </Row>
        </dl>
      </div>
    </article>
  )
}
