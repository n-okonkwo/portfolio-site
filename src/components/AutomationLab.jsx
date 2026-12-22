import { lab } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'
import StatusBadge from './StatusBadge.jsx'
import { StackList } from './ProjectCard.jsx'
import { Val } from './Todo.jsx'
import Reveal from './Reveal.jsx'

function LabCard({ item, index }) {
  return (
    <article className="card flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-muted">L.{String(index + 1).padStart(2, '0')}</span>
        {/* Lab items are in progress by definition */}
        <StatusBadge status="Building" />
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">{item.name}</h3>
      <dl className="mt-4 grid gap-4 text-sm">
        <div>
          <dt className="font-mono text-[0.72rem] uppercase tracking-widest text-muted">Goal</dt>
          <dd className="mt-1">
            <Val v={item.goal} />
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[0.72rem] uppercase tracking-widest text-muted">Planned stack</dt>
          <dd className="mt-2">
            <StackList items={item.plannedStack} />
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[0.72rem] uppercase tracking-widest text-muted">Status</dt>
          <dd className="mt-1">In progress, not yet shipped.</dd>
        </div>
      </dl>
      <div className="mt-auto pt-6">
        <button
          type="button"
          disabled
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-line px-4 py-2 text-sm font-semibold text-muted"
        >
          Coming soon
        </button>
      </div>
    </article>
  )
}

export default function AutomationLab() {
  return (
    <section id="lab" aria-labelledby="lab-title" className="mx-auto max-w-6xl border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading
        id="lab-title"
        number="02"
        label="Automation Lab"
        title="Automations in progress"
        intro="LLM-powered automations I'm building on top of systems I've already shipped. Nothing here is live yet."
      />
      <div className="grid gap-4 md:grid-cols-2 md:pl-[10rem]">
        {lab.map((item, i) => (
          <Reveal key={item.id}>
            <LabCard item={item} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
