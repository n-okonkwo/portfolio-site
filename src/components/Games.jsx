import { game } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'
import StatusBadge from './StatusBadge.jsx'
import { Actions, StackList } from './ProjectCard.jsx'
import Media from './Media.jsx'
import Reveal from './Reveal.jsx'

export default function Games() {
  return (
    <section id="games" aria-labelledby="games-title" className="mx-auto max-w-6xl border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading id="games-title" number="03" label="Games" title={game.name} intro={game.summary} />

      <div className="grid grid-cols-1 gap-10 md:pl-[10rem]">
        <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <Media url={game.videoUrl} title={`${game.name} gameplay video`} />
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={game.status} />
              <span className="text-sm text-muted">
                {game.kind} · {game.statusNote}
              </span>
            </div>
            <div className="mt-4">
              <StackList items={game.engine} />
            </div>
            <ul className="mt-6 space-y-2 border-t border-line pt-6">
              {game.features.map((f) => (
                <li key={f} className="grid grid-cols-[1rem_1fr] gap-2">
                  <span aria-hidden="true" className="text-accent">–</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Actions liveUrl={game.liveUrl} liveLabel={game.liveLabel} />
            </div>
          </div>
        </Reveal>

        {/* Playtest-driven iteration */}
        <Reveal as="figure" className="card p-6 sm:p-8">
          <figcaption className="font-mono text-xs uppercase tracking-widest text-muted">Playtest-driven iteration</figcaption>
          <div className="mt-5 grid gap-6 md:grid-cols-2 md:gap-10">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-widest text-amber">What testers said</p>
              <p className="mt-2 font-display text-xl font-medium leading-snug">{game.iteration.heard}</p>
            </div>
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-widest text-accent">What I changed</p>
              <p className="mt-2 text-lg leading-relaxed">{game.iteration.changed}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
