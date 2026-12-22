import { isTodo, Todo } from './Todo.jsx'

// Live = accent, Building = amber, everything else (Built (demo only), Playable prototype) = neutral
const styles = {
  Live: 'text-accent border-accent bg-accent-soft',
  Building: 'text-amber border-amber bg-amber-soft',
  neutral: 'text-muted border-line bg-surface',
}

export default function StatusBadge({ status }) {
  if (isTodo(status)) return <Todo label={status.todo} />
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] uppercase tracking-wider ${
        styles[status] ?? styles.neutral
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full bg-current ${status === 'Building' ? 'animate-pulse motion-reduce:animate-none' : ''}`}
      />
      {status}
    </span>
  )
}

// Shown next to the status when a project has no live deployment.
export function NotDeployedBadge() {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-full border border-dashed border-line px-2.5 py-0.5 font-mono text-[0.7rem] uppercase tracking-wider text-muted">
      Not deployed
    </span>
  )
}
