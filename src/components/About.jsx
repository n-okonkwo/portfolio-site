import { about, site } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'
import { isTodo, Todo, Val } from './Todo.jsx'
import Reveal from './Reveal.jsx'

function ContactRow({ label, value, href }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] items-baseline gap-4 border-t border-line py-4">
      <dt className="font-mono text-[0.72rem] uppercase tracking-widest text-muted">{label}</dt>
      <dd className="min-w-0 break-words">
        {isTodo(value) ? (
          <Todo label={value.todo} />
        ) : (
          <a
            href={href(value)}
            {...(href(value).startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="font-medium text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            {value.replace(/^https?:\/\/(www\.)?/, '')}
          </a>
        )}
      </dd>
    </div>
  )
}

export default function About() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading id="contact-title" number="06" label="About & Contact" title="Let's talk about what you're building." />
      <Reveal className="grid gap-12 md:ml-[10rem] lg:grid-cols-2">
        <div>
          <p className="font-display text-xl font-medium leading-relaxed">
            <Val v={about.bio} />
          </p>
          <p className="mt-4 text-sm text-muted">Based in {site.location}.</p>
          <div className="mt-8">
            {isTodo(about.cv) ? (
              <span className="inline-flex flex-wrap items-center gap-2 text-sm text-muted">
                CV download: <Todo label={about.cv.todo} />
              </span>
            ) : (
              <a
                href={about.cv}
                download
                className="btn-primary"
              >
                Download CV <span aria-hidden="true">↓</span>
                <span className="sr-only">(PDF)</span>
              </a>
            )}
          </div>
        </div>
        <dl className="border-b border-line">
          <ContactRow label="Email" value={about.email} href={(v) => `mailto:${v}`} />
          <ContactRow label="GitHub" value={about.github} href={(v) => v} />
          <ContactRow label="LinkedIn" value={about.linkedin} href={(v) => v} />
        </dl>
      </Reveal>
    </section>
  )
}
