import { hero, site } from '../data/content.js'
import StatusBadge from './StatusBadge.jsx'
import CourtMotif from './CourtMotif.jsx'

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <CourtMotif className="-z-10" />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:pb-28 lg:pt-32">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          <span aria-hidden="true" className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-accent" />
          {hero.eyebrow}
        </p>

        <h1
          id="hero-title"
          className="mt-6 font-display text-[3.25rem] font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[6.5rem]"
        >
          {site.name}
        </h1>

        <p className="mt-6 max-w-3xl font-display text-2xl font-medium leading-snug tracking-[-0.015em] text-balance sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]">
          {hero.headline}
        </p>

        <p className="mt-6 max-w-xl text-lg text-muted text-pretty">{hero.subline}</p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href={hero.primaryCta.href} className="btn-primary">
            {hero.primaryCta.label} <span aria-hidden="true">↓</span>
          </a>
          <a href={hero.secondaryCta.href} className="btn-ghost">
            {hero.secondaryCta.label}
          </a>
        </div>

        {/* Factual "spec sheet", now a row beneath the intro */}
        <div className="mt-14 max-w-4xl border-t border-line pt-5">
          <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted">spec.sheet</p>
          <dl className="mt-3 grid gap-4 font-mono text-sm sm:grid-cols-3 sm:gap-8">
            {hero.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[0.72rem] uppercase tracking-widest text-muted">{f.label}</dt>
                <dd className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span>{f.value}</span>
                  {f.status && <StatusBadge status={f.status} />}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
