import { stack } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'
import { StackList } from './ProjectCard.jsx'
import Reveal from './Reveal.jsx'

export default function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="mx-auto max-w-6xl border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading id="stack-title" number="05" label="Stack" title="Tools I've actually used" />
      <Reveal as="dl" className="md:ml-[10rem]">
        {stack.map((g) => (
          <div key={g.group} className="grid gap-3 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[12rem_1fr] sm:gap-8">
            <dt>
              <span className="font-display text-lg font-semibold">{g.group}</span>
            </dt>
            <dd>
              <p className="mb-3 text-sm text-muted">{g.use}</p>
              <StackList items={g.items} />
            </dd>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
