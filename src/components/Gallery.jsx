import { useRef, useState } from 'react'
import { isTodo, Todo } from './Todo.jsx'

// Screenshot thumbnails; clicking one opens it in a native <dialog>
// (Escape closes it, focus returns to the thumbnail).
export default function Gallery({ shots, name }) {
  const dialog = useRef(null)
  const [current, setCurrent] = useState(null)

  if (isTodo(shots)) {
    return (
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="grid aspect-[4/3] place-items-center rounded-lg border border-dashed border-line bg-surface p-2">
            {i === 0 ? <Todo label={shots.todo} /> : <span aria-hidden="true" className="text-xs text-muted">image</span>}
          </div>
        ))}
      </div>
    )
  }

  const open = (shot) => {
    setCurrent(shot)
    dialog.current?.showModal()
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {shots.map((s) => (
          <li key={s.src}>
            <button
              type="button"
              onClick={() => open(s)}
              className="block w-full overflow-hidden rounded-lg border border-line transition-colors hover:border-accent"
            >
              <img src={s.src} alt={s.alt} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
              <span className="sr-only">(enlarge)</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label={`${name} screenshot`}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto max-h-[90vh] max-w-[min(64rem,92vw)] rounded-xl border border-line bg-paper p-0 text-ink backdrop:bg-black/70"
      >
        {current && (
          <figure className="p-3">
            <img src={current.src} alt={current.alt} className="max-h-[78vh] w-auto rounded-lg" />
            <figcaption className="mt-2 flex items-center justify-between gap-4 px-1 text-sm text-muted">
              <span>{current.alt}</span>
              <button type="button" onClick={() => dialog.current.close()} className="btn-ghost px-3 py-1.5" autoFocus>
                Close
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}
