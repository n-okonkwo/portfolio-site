import { game } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'
import StatusBadge from './StatusBadge.jsx'
import { LinkList, StackList } from './ProjectCard.jsx'
import { isTodo, Todo } from './Todo.jsx'
import Reveal from './Reveal.jsx'

function Video() {
  if (isTodo(game.videoEmbed)) {
    return (
      <div className="grid aspect-video place-items-center rounded-xl border border-dashed border-line bg-surface p-6 text-center">
        <div className="grid justify-items-center gap-3">
          <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full border border-line text-muted">▶</span>
          <Todo label={game.videoEmbed.todo} />
        </div>
      </div>
    )
  }
  return (
    <div className="aspect-video overflow-hidden rounded-xl border border-line bg-surface">
      <iframe
        src={game.videoEmbed}
        title={`${game.name} gameplay video`}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  )
}

export default function Games() {
  return (
    <section id="games" aria-labelledby="games-title" className="mx-auto max-w-6xl border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading id="games-title" number="03" label="Games" title={game.name} intro={game.kind + '.'} />

      <div className="grid grid-cols-1 gap-10 md:pl-[10rem]">
        <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <Video />
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={game.status} />
              <span className="text-sm text-muted">{game.statusNote}</span>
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
              <LinkList links={game.links} />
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
