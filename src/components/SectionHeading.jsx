// Numbered section heading: "02 / Automation Lab" + serif title.
export default function SectionHeading({ number, label, title, intro, id }) {
  return (
    <header className="mb-10 grid gap-3 md:grid-cols-[8rem_1fr] md:gap-8">
      <p className="font-mono text-xs uppercase tracking-widest text-muted md:pt-3">
        <span className="text-accent">{number}</span> / {label}
      </p>
      <div>
        <h2 id={id} className="font-display text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
      </div>
    </header>
  )
}
