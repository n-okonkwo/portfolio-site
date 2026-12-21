// Renders a missing fact as a visible amber chip. See TODO() in content.js.
export const isTodo = (v) => v !== null && typeof v === 'object' && 'todo' in v

export function Todo({ label }) {
  return (
    <span className="inline-flex items-center gap-1 rounded border border-dashed border-amber bg-amber-soft px-1.5 py-0.5 font-mono text-[0.75rem] leading-snug text-amber">
      <span aria-hidden="true">◇</span>
      <span>TODO: {label}</span>
    </span>
  )
}

// Show a value, or its TODO chip if it is missing.
export function Val({ v }) {
  return isTodo(v) ? <Todo label={v.todo} /> : v
}
