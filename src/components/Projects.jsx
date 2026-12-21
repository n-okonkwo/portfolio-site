import { projects } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'
import ProjectCard from './ProjectCard.jsx'
import Reveal from './Reveal.jsx'

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading
        id="work-title"
        number="01"
        label="Work"
        title="Featured projects"
        intro="Systems I've built across e-commerce, finance and real-time messaging. Open a card for the problem, what I built, and the outcome."
      />
      <div className="grid grid-cols-1 gap-4 md:pl-[10rem]">
        {projects.map((p, i) => (
          <Reveal key={p.id}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
