import { workflow } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'
import { Val } from './Todo.jsx'
import Reveal from './Reveal.jsx'

export default function HowIWork() {
  return (
    <section id="process" aria-labelledby="process-title" className="mx-auto max-w-6xl border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading id="process-title" number="04" label="How I work" title="Spec, build, ship, hand over" intro={workflow.intro} />
      <Reveal as="ol" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 md:ml-[10rem]">
        {workflow.steps.map((s, i) => (
          <li key={s.title} className="card p-5 sm:p-6">
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{s.title}</h3>
            <p className="mt-2 text-sm text-muted">
              <Val v={s.body} />
            </p>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
